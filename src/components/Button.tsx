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
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`btn ${className || ''}`}
      style={style}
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
