import { useState } from 'react';

export default function Button({
  children = 'Button',
  variant = 'primary',
  size = 'large',
  disabled = false,
  onClick,
  className = '',
  ...props
}) {
  const [isHovered, setIsHovered] = useState(false);

  const colors = {
    primary: { bg: '#095D44', bgHover: '#063D2E', text: '#ffffff' },
    secondary: { bg: '#f0f0f0', bgHover: '#e0e0e0', text: '#181819', border: '#e3e3e3' },
    outline: { bg: 'transparent', bgHover: '#f0f0f0', text: '#181819', border: '#e3e3e3' },
    tonal: { bg: '#f0f0f0', bgHover: '#e0e0e0', text: '#181819' },
  };

  const sizes = {
    small: { padding: '8px 16px', fontSize: '14px', lineHeight: '20px', fontWeight: 700 },
    medium: { padding: '12px 24px', fontSize: '16px', lineHeight: '20px', fontWeight: 700 },
    large: { padding: '16px 24px', fontSize: '16px', lineHeight: '20px', width: '100%', fontWeight: 700 },
  };

  const colorConfig = colors[variant];
  const sizeConfig = sizes[size];
  const bgColor = disabled ? '#cccccc' : (isHovered ? colorConfig.bgHover : colorConfig.bg);

  const buttonStyle = {
    fontFamily: 'Manrope, sans-serif',
    borderRadius: '8px',
    transition: 'background-color 0.2s',
    cursor: disabled ? 'not-allowed' : 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: bgColor,
    color: disabled ? '#999999' : colorConfig.text,
    border: variant === 'outline' ? `1px solid ${colorConfig.border}` : 'none',
    ...sizeConfig,
  };

  return (
    <button
      className={className}
      style={buttonStyle}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </button>
  );
}
