import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { failure, success } from '../utils/response.js';

const borrowerSchema = z.object({
  name: z.string().min(2),
  mobileNumber: z.string().min(10),
  address: z.string().min(5),
  idProof: z.string().optional(),
});

export async function createBorrower(req, res, next) {
  try {
    const payload = borrowerSchema.parse(req.body);
    const borrower = await prisma.borrower.create({ data: { ...payload, lenderId: req.user.sub } });
    return success(res, borrower, 201);
  } catch (error) {
    return next(error);
  }
}

export async function getBorrowers(req, res, next) {
  try {
    const borrowers = await prisma.borrower.findMany({
      where: { lenderId: req.user.sub },
      orderBy: { createdAt: 'desc' },
    });
    return success(res, borrowers);
  } catch (error) {
    return next(error);
  }
}

export async function getBorrowerById(req, res, next) {
  try {
    const borrower = await prisma.borrower.findFirst({
      where: { id: req.params.id, lenderId: req.user.sub },
      include: { loans: true },
    });

    if (!borrower) return failure(res, 'Borrower not found', 404);
    return success(res, borrower);
  } catch (error) {
    return next(error);
  }
}
