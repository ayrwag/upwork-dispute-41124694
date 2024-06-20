import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import cardImg from '../../public/icons/two_cards.png';

interface LandingLinksProps {
    isEmailVerified: boolean;
}

const LandingLinks: React.FC<LandingLinksProps> = ({ isEmailVerified }) => {
    const links = [
        {
          title: 'Tarot Reading Market',
          styles: { left: '22%', top: '16%' },
          href: '/newreading',
          className: 'market-link'
        },
        {
          title: 'Fun! Quizzes!',
          styles: { left: '70%', top: '16%' },
          href: '/fun',
          className: 'fun-link'
        },
        {
          title: 'Explore Tarot',
          styles: { left: '15%', top: '45%' },
          href: '/exploretarot',
          className: 'explore-link'
        },
        {
          title: 'The Collective Forecast Center',
          styles: { left: '75%', top: '45%' },
          href: '/community',
          className: 'community-link'
        },
        {
          title: 'My Tarot Journey',
          styles: { left: '22%', top: '70%' },
          href: '/myjourney',
          className: 'journey-link'
        },
    ];

    if (isEmailVerified) {
        links.push({
          title: 'Verify Email',
          styles: { left: '70%', top: '70%' },
          href: '/validate',
          className: 'validate-link'
        });
    }

    return (
        <div>
        {links.map((link, i) => {
          return (
            <Link
              key={link.title}
              href={link.href}
              style={link.styles}
              className={`absolute z-100 w-12-percent text-primary ${link.className}`}
            >
              <div style={{width: '93%'}}>
                <Image
                  src={cardImg}
                  alt={link.title}
                  style={{ width: '100%' }}
                />

                <span className="absolute card-text text-center">
                  {link.title}
                </span>
              </div>
            </Link>
          );
        })}
        </div>
    );
};

export default LandingLinks;
