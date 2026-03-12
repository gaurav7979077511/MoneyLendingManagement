import { createContext, useContext, useMemo, useState } from 'react';

const AccessibilityContext = createContext(null);

export function AccessibilityProvider({ children }) {
  const [immersiveMode, setImmersiveMode] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [lineSpacing, setLineSpacing] = useState(1.6);
  const [highContrast, setHighContrast] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [dyslexiaFont, setDyslexiaFont] = useState(false);

  const value = useMemo(
    () => ({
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
    }),
    [immersiveMode, fontSize, lineSpacing, highContrast, focusMode, dyslexiaFont],
  );

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility() {
  return useContext(AccessibilityContext);
}
