import styles from './ProfileInfo.module.scss';
import { useState } from 'react';

type ProfileInfoProps = {
  bio: string[];
  website: string;
};

export default function ProfileInfo({ bio, website }: ProfileInfoProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleBio = isExpanded ? bio : bio.slice(0, 2);
  return (
    <div className={styles.profileInfo}>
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

      <a
        className={styles.website}
        href={website}
        target="_blank"
        rel="noopener noreferrer"
      >
        itcareerhub.de/about-us
      </a>
    </div>
  );
}
