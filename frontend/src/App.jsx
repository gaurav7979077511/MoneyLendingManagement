import Dashboard from './pages/Dashboard';
import { AccessibilityProvider } from './context/AccessibilityContext';

export default function App() {
  return (
    <AccessibilityProvider>
      <Dashboard />
    </AccessibilityProvider>
  );
}
