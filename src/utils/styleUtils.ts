
import { TypographySettings } from '../types';

export const getTypographyStyle = (settings?: TypographySettings, defaultFont?: string) => {
  if (!settings) return { fontFamily: defaultFont };
  
  return {
    fontFamily: settings.fontFamily || defaultFont,
    fontWeight: settings.fontWeight,
    fontSize: settings.fontSize ? `${settings.fontSize}px` : undefined,
    lineHeight: settings.lineHeight,
    letterSpacing: settings.letterSpacing ? `${settings.letterSpacing}em` : undefined,
    color: settings.color,
    textTransform: settings.textTransform,
  };
};
