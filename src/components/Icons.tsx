import React from 'react';

export const AyneLogoMark: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 5.5L8.5 11.5V19.5L3 14.5V5.5Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M21 5.5L15.5 11.5V19.5L21 14.5V5.5Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 11.5L12 15L15.5 11.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const VehicleIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 36,
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 17.5V13.5C4 12.2 4.8 11 6 10.6L10.5 9L14.5 4.5C15.2 3.8 16.1 3.5 17.1 3.5H25.5C26.7 3.5 27.8 4.1 28.4 5.1L31.5 10L35.2 11.2C36.3 11.6 37 12.6 37 13.7V17.5C37 18.6 36.1 19.5 35 19.5H33M7 19.5H5C3.9 19.5 3 18.6 3 17.5M14 19.5H26"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="10.5" cy="19.5" r="3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="29.5" cy="19.5" r="3" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const MachineIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 36,
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M5 30V13L13 18V13L21 18V9H31V30H5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <rect x="24" y="14" width="3" height="3" stroke="currentColor" strokeWidth="1.2" />
    <rect x="24" y="21" width="3" height="3" stroke="currentColor" strokeWidth="1.2" />
    <rect x="17" y="21" width="3" height="3" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const PlaceIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 36,
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M5 13L8 6H28L31 13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M5 13C5 15.2 6.8 17 9 17C11.2 17 13 15.2 13 13C13 15.2 14.8 17 17 17H19C21.2 17 23 15.2 23 13C23 15.2 24.8 17 27 17C29.2 17 31 15.2 31 13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M7 17V30H29V17" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="14" y="21" width="8" height="9" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const LayersIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M10 3L17 7L10 11L3 7L10 3Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M3 10.5L10 14.5L17 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 14L10 18L17 14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M10 3V5M10 15V17M3 10H5M15 10H17M5.2 5.2L6.6 6.6M13.4 13.4L14.8 14.8M14.8 5.2L13.4 6.6M6.6 13.4L5.2 14.8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const EyeIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M2.5 10C4.2 6.6 6.9 5 10 5C13.1 5 15.8 6.6 17.5 10C15.8 13.4 13.1 15 10 15C6.9 15 4.2 13.4 2.5 10Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const GearIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M10 2.5L11.2 4.3L13.3 3.8L13.6 5.9L15.7 6.5L15 8.5L16.7 9.9L15.2 11.4L15.8 13.5L13.7 14L13.3 16.1L11.2 15.6L10 17.5L8.8 15.6L6.7 16.1L6.3 14L4.2 13.5L4.8 11.4L3.3 9.9L5 8.5L4.3 6.5L6.4 5.9L6.7 3.8L8.8 4.3L10 2.5Z"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
  </svg>
);

export const PinIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M10 17.5C10 17.5 15.5 12.6 15.5 8.5C15.5 5.46 13.04 3 10 3C6.96 3 4.5 5.46 4.5 8.5C4.5 12.6 10 17.5 10 17.5Z"
      stroke={color}
      strokeWidth="1.5"
    />
    <circle cx="10" cy="8.5" r="2" stroke={color} strokeWidth="1.5" />
  </svg>
);

export const GaugeIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M4.5 14.5A7 7 0 1 1 15.5 14.5"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path d="M10 10.5L13 7.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="10" cy="11" r="1.2" fill={color} />
  </svg>
);

export const BatteryIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="3" y="6" width="12.5" height="8" rx="1.5" stroke={color} strokeWidth="1.5" />
    <path d="M16.5 8.5V11.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6.5 8.5V11.5M9.5 8.5V11.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const AlertTriangleIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M10 3.5L17.2 16H2.8L10 3.5Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M10 8.5V11.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="10" cy="13.8" r="0.8" fill={color} />
  </svg>
);

export const WrenchIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M12.5 4.2A4 4 0 0 0 8.5 9.8L4.2 14.1A1.4 1.4 0 1 0 6.2 16.1L10.5 11.8A4 4 0 0 0 16.1 7.8L13.8 10.1L11.9 8.2L14.2 5.9"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PulseIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M2.5 10H5.5L7.5 5.5L10.5 14.5L12.8 8.5L14.5 10H17.5"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DocumentIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M5.5 3.5H12L15.5 7V16.5H5.5V3.5Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M8 10H13M8 13H11.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
