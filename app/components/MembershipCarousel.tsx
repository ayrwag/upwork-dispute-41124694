import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import membershipOptions from './MembershipOptions';
import styles from './MembershipCarousel.module.css'; // Importing the CSS module
import { useRouter } from 'next/navigation'; // Importing useRouter from next/navigation

const MembershipCarousel: React.FC = () => {
  const router = useRouter();

  const handleJoinNow = (title: string) => {
    router.push(`/signup?membership=${encodeURIComponent(title)}`);
  };

  return (
    <div className={styles.carouselContainer}>
      <Carousel>
        <CarouselPrevious className={styles.carouselPrevious}>Previous</CarouselPrevious>
        <CarouselContent className={styles.carouselContent}>
          {membershipOptions.map((option, index) => (
            <CarouselItem key={index} className={styles.carouselItem}>
              <div className={styles.membershipOption}>
                <div className={styles.duration}>{option.duration}</div>
                <h2>{option.title}</h2>
                <h3>{option.price}</h3>
                <ul>
                  {option.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                  {option.additionalFeatures && option.additionalFeatures.map((feature, idx) => (
                    <li key={idx} className={styles.additionalFeature}>{feature}</li>
                  ))}
                </ul>
                <button onClick={() => handleJoinNow(option.title)}>{option.buttonLabel}</button>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext className={styles.carouselNext}>Next</CarouselNext>
      </Carousel>
    </div>
  );
};

export default MembershipCarousel;
