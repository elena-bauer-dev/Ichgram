import styles from './ProfileInfo.module.scss';

type ProfileInfoProps = {
  bio: string[];
  website?: string;
};

export default function ProfileInfo({ bio, website }: ProfileInfoProps) {
  const getWebsiteLabel = (url: string) => {
    if (url.includes('linkedin.com')) {
      return 'LinkedIn';
    }

    try {
      return new URL(url).hostname.replace('www.', '');
    } catch {
      return url;
    }
  };

  return (
    <div className={styles.profileInfo}>
      <div className={styles.bio}>
        {bio.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </div>

      {website && (
        <a
          className={styles.website}
          href={website}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            className={styles.linkIcon}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72" />
            <path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 12 21.07l1.72-1.72" />
          </svg>

          {getWebsiteLabel(website)}
        </a>
      )}
    </div>
  );
}
