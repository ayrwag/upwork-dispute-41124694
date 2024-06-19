import React, { useState } from 'react';
import { SocialIcon } from 'react-social-icons';
import styles from './styles/ShareComponent.module.css';

interface ShareComponentProps {
  targetUrl: string;
}

const ShareComponent: React.FC<ShareComponentProps> = ({ targetUrl }) => {
  const encodedUrl = encodeURIComponent(targetUrl);
  const shareText = 'Check out my reading on Atmospheric Arcana!';
  const encodedShareText = encodeURIComponent(shareText);

  const socials = [
    {
      outlet: 'LinkedIn',
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedShareText}`,
      background: '#0a66c2',
      color: 'white',
      label: 'Share on LinkedIn',
      icon: <SocialIcon network="linkedin" />
    },
    {
      outlet: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      background: '#3b5898',
      color: 'white',
      label: 'Share on Facebook',
      icon: <SocialIcon network="facebook" />
    },
    {
      outlet: 'Twitter',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedShareText}`,
      background: '#00aced',
      color: 'white',
      label: 'Share on Twitter',
      icon: <SocialIcon network="twitter" />
    },
    {
      outlet: 'Telegram',
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedShareText}`,
      background: '#0088cc',
      color: 'white',
      label: 'Share on Telegram',
      icon: <SocialIcon network="telegram" />
    },
    {
      outlet: 'Pinterest',
      href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedShareText}`,
      background: '#bd081c',
      color: 'white',
      label: 'Share on Pinterest',
      icon: <SocialIcon network="pinterest" />
    },
    {
      outlet: 'Email',
      href: `mailto:?subject=${encodedShareText}&body=${encodedUrl}`,
      background: '#dd4b39',
      color: 'white',
      label: 'Share via Email',
      icon: <SocialIcon network="email" />
    },
    {
      outlet: 'SMS',
      href: `sms:?body=${encodedUrl}`,
      background: '#7bcb20',
      color: 'white',
      label: 'Share via SMS',
      icon: <SocialIcon network="sms" />
    }
  ];

  const [menuActive, setMenuActive] = useState(false);

  const handleToggleMenu = () => {
    setMenuActive(!menuActive);
  };

  return (
    <div className={styles.container}>
      <div className={styles.shareContainer}>
        <button
          className={`${styles.shareButton} ${menuActive ? styles.active : ''}`}
          aria-label="Share Button"
          aria-expanded={menuActive}
          onClick={handleToggleMenu}
        >
          <SocialIcon url="#" />
        </button>
        {menuActive && (
          <div className={styles.socialLinks}>
            {socials.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className={styles.socialLink}
                style={{ backgroundColor: social.background, color: social.color }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShareComponent;
