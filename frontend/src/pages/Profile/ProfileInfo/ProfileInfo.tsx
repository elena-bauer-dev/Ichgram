import styles from './ProfileInfo.module.scss';
import { useState } from 'react';

type ProfileInfoProps = {
  fullName: string;
  bio: string[];
  website: string;
};

export default function ProfileInfo({
  fullName,
  bio,
  website,
}: ProfileInfoProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleBio = isExpanded ? bio : bio.slice(0, 2);
  return (
    <div className={styles.profileInfo}>
      {fullName && <p className={styles.fullName}>{fullName}</p>}

      <div className={styles.bio}>
        {visibleBio.map((line, index) => (
          <p key={index}>
            {line}
            {index === 1 && bio.length > 2 && (
              <>
                {' '}
                <button
                  type="button"
                  className={styles.moreButton}
                  onClick={() => setIsExpanded((prev) => !prev)}
                >
                  {isExpanded ? 'less' : '... more'}
                </button>
              </>
            )}
          </p>
        ))}
      </div>

      {website && (
        <a
          className={styles.website}
          href={website.startsWith('http') ? website : `https://${website}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
        </a>
      )}
    </div>
  );
}
