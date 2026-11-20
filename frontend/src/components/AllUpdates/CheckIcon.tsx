import styles from './CheckIcon.module.scss';

type CheckIconProps = {
  className?: string;
};

export default function CheckIcon({ className }: CheckIconProps) {
  return (
    <svg
      className={`${styles.checkIcon} ${className ?? ''}`}
      viewBox="0 0 82 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="checkGradient"
          x1="0"
          y1="0"
          x2="82"
          y2="82"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0%"
            stopColor="#FCAF45"
          />
          <stop
            offset="50%"
            stopColor="#FD1D8D"
          />
          <stop
            offset="100%"
            stopColor="#833AB4"
          />
        </linearGradient>
      </defs>

      {/* Circle */}
      <circle
        className={styles.circle}
        cx="41"
        cy="41"
        r="39"
        pathLength="100"
        stroke="url(#checkGradient)"
        strokeWidth="2"
        fill="none"
      />

      {/* Checkmark */}
      <path
        className={styles.checkmark}
        d="M19 41 L32 54 L62 24"
        pathLength="100"
        stroke="url(#checkGradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
