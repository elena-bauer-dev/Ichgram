import styles from './Button.module.scss';

type ButtonProps = {
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
};

const Button = ({
  children,
  type = 'button',
  className,
  disabled = false,
}: ButtonProps) => {
  return (
    <button
      className={`${styles.btn} ${className ?? ''}`}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
