'user client';

import { useState } from 'react';
import TwoCards from '../../public/icons/two_cards_sm.svg';
import ArrowDownIcon from '@/public/icons/arrow_down.svg';
import ChevronLeftIcon from '@/public/icons/chevron_left.svg';

import Image from 'next/image';
import styles from './ReadingLayout.module.css';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import page from '../analytics/page';
import { Skeleton } from '@radix-ui/themes';
import './styles/accordion.css';

const ReadingSubMenu = (props: any) => {
  const pathname = usePathname();
  console.log('pathname', pathname);
  const pageName = pathname.replace('-', ' ');
  const [open, setOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [interpretation, setInterpretation] = useState<string>('');
  const toggleAccordion = () => {
    setIsLoading(true);
    setOpen(!open);
    // fetch(url ...).then((res) => { setIsLoading(false), setInterpretation(res.text)})
  };
  return (
    <div className={`flex justify-center ${styles.submenu}`}>
      <div className={`flex justify-between w-full ${styles.submenuSpacing}`}>
        <div className="flex items-center">
          <Link href="/" className={`${styles.breadcramp} text-primary`}>
            Back to Home
          </Link>
          <Image
            src={ChevronLeftIcon}
            alt="arrow"
            className={`${styles.mxSm}`}
          />
          <div className={`text-primary ${styles.pageName}`}>
            {pageName.slice(1)}
          </div>
        </div>
        <div className="flex">
          <div className={`${styles.actionButton} ${styles.addTwoCard}`}>
            <Image
              src={TwoCards}
              alt="two cards"
              className={styles.startIcon}
            />
            Add Two Cards
          </div>
          <div className="">
            <div
              onClick={toggleAccordion}
              className={`${styles.actionButton} primary-color flex ${styles.getReading}`}
            >
              End Reading and Interpret
              <Image
                src={ArrowDownIcon}
                alt="click this to get reading and interpretations"
                className={styles.endIcon}
                style={{ transform: open ? 'rotate(0)' : 'rotate(180deg)' }}
              />
            </div>
            <div
              className="acc-panel "
              style={{
                height: open ? '65vh' : 0,
                border: open ? '1px solid rgba(255, 255, 255, 0.5)' : 'none',
                padding: open ? '1.2vw 0.5vw 1.2vw 1.2vw' : 0,
              }}
            >
              <div className="acc-panel-content">
                {open && (
                  <>
                    <div className="interpretation-header text-primary">
                      Interpretation
                    </div>
                    <p className="interpretation-text text-primary">
                      {isLoading ? (
                        <Skeleton> {mockText}</Skeleton>
                      ) : (
                        interpretation
                      )}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingSubMenu;

const mockText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec at malesuada urna, eu posuere elit. Donec sit amet pellentesque sem. Aenean ac ligula elit. Aenean consequat felis at augue bibendum lacinia. Curabitur lacinia tortor consectetur mi eleifend ornare. Aliquam facilisis varius enim ut consectetur. Donec vel odio et nulla volutpat porttitor. Nullam posuere diam leo, sit amet tristique enim maximus quis. Sed vitae cursus lectus. Ut suscipit magna et eros malesuada maximus. Maecenas aliquet dui non augue egestas auctor. Integer sed lectus metus. Nunc bibendum nunc id ante dignissim mattis.

Duis vel dolor nisl. Nunc fringilla consectetur porta. Ut dictum dui ac placerat egestas. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ac mi eleifend, tristique orci et, pharetra nunc. Duis fermentum eu est non feugiat. Fusce et urna eget est dictum pharetra vel vel felis. Praesent ut varius mi. Vivamus ut massa at ipsum varius lobortis. Nam rutrum, massa sed rutrum porta, libero orci lacinia nibh, vel aliquet lacus sapien ac leo. Duis nibh lacus, eleifend a elementum nec, pretium a nisl. Fusce commodo dui ac condimentum suscipit. Sed at tincidunt velit, a tincidunt ex. Duis pellentesque euismod commodo.`;
