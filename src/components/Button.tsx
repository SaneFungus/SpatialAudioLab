import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  isLoading,
  leftIcon,
  disabled,
  style,
  ...props
}) => {
  return (
    <button
      disabled={disabled || isLoading}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        padding: '0.5rem 1rem',
        borderRadius: '0.375rem',
        border: '1px solid transparent',
        backgroundColor: disabled || isLoading ? '#93c5fd' : '#2563eb',
        color: 'white',
        fontWeight: 500,
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
        ...style,
      }}
      {...props}
    >
      {isLoading && (
        <span className="spinner" aria-hidden="true">
          🌀
        </span>
      )}
      {!isLoading && leftIcon && <span aria-hidden="true">{leftIcon}</span>}
      {children}
    </button>
  );
};
