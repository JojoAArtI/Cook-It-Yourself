export const colors = {
  canvas: '#FFF8EF',
  surface: '#FFFFFF',
  surfaceMuted: '#F7EBDD',
  text: '#261A13',
  textMuted: '#715F54',
  primary: '#D94F23',
  primaryPressed: '#B83E19',
  primarySoft: '#FCE3D5',
  green: '#247A4A',
  greenSoft: '#E0F1E6',
  border: '#E7D8CA',
  warning: '#9A5B08',
  warningSoft: '#FFF0CE',
  danger: '#A62C2C',
  tabInactive: '#8A776B',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const shadow = {
  shadowColor: '#3D2519',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 3,
} as const;
