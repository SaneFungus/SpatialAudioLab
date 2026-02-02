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
  className,
  style,
  ...props
}) => {
  return (
    <button
      className={`btn ${className || ''}`}
      disabled={disabled || isLoading}
      style={{
        backgroundColor: disabled || isLoading ? '#93c5fd' : '#2563eb',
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
