import React, { InputHTMLAttributes } from 'react';
import styles from './Button.module.scss';

interface ButtonProps extends InputHTMLAttributes<HTMLButtonElement> {
  variant?: 'text' | 'contained' | 'outlined';
  color?: 'primary' | 'secondary' | 'tertiary';
  // size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  width?: number;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = (props) => {
  let {
    variant,
    color,
    fullWidth,
    className,
    children,
    type,
    disabled,
    ...buttonProps
  } = props;

  let variantClass: string;
  switch (variant) {
    case 'contained':
      variantClass = '';
      break;
    case 'outlined':
      variantClass = '-outline';
      break;
    default:
      variantClass = '';
      break;
  }
  return (
    // @ts-ignore
    <button
      type="button"
      // @ts-ignore
      className={`${styles[`btn${variantClass}-${color}`]} ${
        fullWidth ? styles.fullWidth : ''
      } ${disabled ? styles.disabled : ''} ${className ? className : ''}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
};

Button.defaultProps = {
  variant: 'contained',
  color: 'primary',
  className: '',
};

export default Button;

export const ButtonGroup = ({ children }: { children: React.ReactNode }) => (
  <div className={styles['btn-group']}>{children}</div>
);

export const ButtonTabs = ({ children }: { children: React.ReactNode }) => (
  <div className={styles['btn-tabs']}>{children}</div>
);
