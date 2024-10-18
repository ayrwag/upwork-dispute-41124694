// app/components/ShareComponent.tsx
'use client';
import React, { useState } from 'react';
import { SocialIcon } from 'react-social-icons';
import { HiChat, HiSaveAs } from 'react-icons/hi';
import styles from './styles/ShareComponent.module.css';

interface ShareComponentProps {
  targetUrl: string;
  firstCardImage: string;
}

const ShareComponent: React.FC<ShareComponentProps> = ({ targetUrl, firstCardImage }) => {
  const encodedUrl = encodeURIComponent(targetUrl);
  const shareText = 'Check out my reading on Atmospheric Arcana!';
  const encodedShareText = encodeURIComponent(shareText);

  const socials = [
    {
      outlet: 'LinkedIn',
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedShareText}`,
      background: '#0a66c2',
      color: '#e4dfdf',
      label: 'Share on LinkedIn',
      icon: <SocialIcon network="linkedin" />
    },
    {
      outlet: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      background: '#3b5898',
      color: '#e4dfdf',
      label: 'Share on Facebook',
      icon: <SocialIcon network="facebook" />
    },
    {
      outlet: 'Twitter',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedShareText}`,
      background: '#00aced',
      color: '#e4dfdf',
      label: 'Share on Twitter',
      icon: <SocialIcon network="twitter" />
    },
    {
      outlet: 'Telegram',
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedShareText}`,
      background: '#0088cc',
      color: '#e4dfdf',
      label: 'Share on Telegram',
      icon: <SocialIcon network="telegram" />
    },
    {
      outlet: 'Pinterest',
      href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedShareText}&image_url=${firstCardImage}`,
      background: '#bd081c',
      color: '#e4dfdf',
      label: 'Share on Pinterest',
      icon: <SocialIcon network="pinterest" />
    },
    {
      outlet: 'Email',
      href: `mailto:?subject=${encodedShareText}&body=${encodedUrl}`,
      background: '#dd4b39',
      color: '#e4dfdf',
      label: 'Share via Email',
      icon: <SocialIcon network="email" />
    },
    {
      outlet: 'SMS',
      href: `sms:?body=${encodedUrl}`,
      background: '#7bcb20',
      color: 'green',
      label: 'Share via SMS',
      icon: <HiChat />
    },
    {
      outlet: 'Open Image',
      href: firstCardImage,
      background: '#E1306C',
      color: 'blue',
      label: 'Open image in new window',
      icon: <HiSaveAs />,
      openImage: true
    }
  ];

  const [menuActive, setMenuActive] = useState(false);

  const handleToggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleOpenImageAndCopy = async (imageUrl: string) => {
    window.open(imageUrl, '_blank');
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const item = new ClipboardItem({ 'image/png': blob });
      await navigator.clipboard.write([item]);
      alert('Image copied to clipboard!');
    } catch (error) {
      console.error('Error copying image to clipboard:', error);
    }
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
          <SocialIcon url="#" style={{ borderRadius: '50%' }} />
        </button>
        {menuActive && (
          <div className={styles.socialLinks}>
            {socials.map((social, index) => (
              <a
                key={index}
                href={social.openImage ? undefined : social.href}
                target={social.openImage ? undefined : "_blank"}
                rel={social.openImage ? undefined : "noreferrer"}
                aria-label={social.label}
                className={styles.socialLink}
                style={{ backgroundColor: social.background, color: social.color }}
                onClick={social.openImage ? () => handleOpenImageAndCopy(firstCardImage) : undefined}
              >
                <div className={styles.socialIconContainer}>
                  {social.icon}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShareComponent;
