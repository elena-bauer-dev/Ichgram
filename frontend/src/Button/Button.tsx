import styles from './Button.module.scss';

type ButtonProps = {
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
};

const Button = ({ children, type = 'button', className }: ButtonProps) => {
  return (
    <button
      className={`${styles.btn} ${className ?? ''}`}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;
