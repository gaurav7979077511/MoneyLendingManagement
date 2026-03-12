import { useAccessibility } from '../context/AccessibilityContext';

export default function AccessibilityToolbar() {
  const {
    immersiveMode,
    setImmersiveMode,
    fontSize,
    setFontSize,
    lineSpacing,
    setLineSpacing,
    highContrast,
    setHighContrast,
    focusMode,
    setFocusMode,
    dyslexiaFont,
    setDyslexiaFont,
  } = useAccessibility();

  return (
    <section className="glass-card p-4" aria-label="Immersive reader controls">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <button className="rounded-lg bg-brand px-3 py-2 text-white" onClick={() => setImmersiveMode(!immersiveMode)}>
          {immersiveMode ? 'Disable' : 'Enable'} immersive mode
        </button>
        <label className="flex items-center gap-2">
          Font
          <input type="range" min="14" max="22" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
        </label>
        <label className="flex items-center gap-2">
          Line spacing
          <input
            type="range"
            min="1.2"
            max="2"
            step="0.1"
            value={lineSpacing}
            onChange={(e) => setLineSpacing(Number(e.target.value))}
          />
        </label>
        <button className="rounded-lg border px-3 py-2" onClick={() => setHighContrast(!highContrast)}>
          High contrast
        </button>
        <button className="rounded-lg border px-3 py-2" onClick={() => setFocusMode(!focusMode)}>
          Focus mode
        </button>
        <button className="rounded-lg border px-3 py-2" onClick={() => setDyslexiaFont(!dyslexiaFont)}>
          Dyslexia font
        </button>
      </div>
    </section>
  );
}
