import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  variant?: 'primary' | 'danger';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  isLoading,
  leftIcon,
  disabled,
  variant = 'primary',
  className,
  ...props
}) => {
  return (
    <button
      disabled={disabled || isLoading}
      className={`btn ${className || ''}`}
      data-variant={variant}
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
