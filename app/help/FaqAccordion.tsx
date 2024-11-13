// app/help/FaqAccordion.tsx
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import styles from './FaqAccordion.module.css';
import { useDeviceType } from '../hooks/useDeviceType';

const faqs = [
  { question: "What is Atmospheric Arcana?", answer: "Atmospheric Arcana is a unique tarot service that integrates weather phenomena into each reading, providing innovative and insightful tarot experiences." },
  { question: "How do I get a daily reading?", answer: "Sign up for a membership to receive a daily free single-card reading. You can expand and customize your reading throughout the day." },
  { question: "What is the Tarot Marketplace?", answer: "The Tarot Marketplace offers a variety of tarot spreads for different aspects of life. You can purchase spreads using Cloud Coins and receive LLM-written interpretations for each reading." },
  { question: "How can I access my Tarot Journey?", answer: "Your Tarot Journey archives your readings for enhanced introspection. You can access it through the 'My Tarot Journey' section on your account page." },
  { question: "How does the Collective Forecast work?", answer: "The Collective Forecast provides a shared tarot reading for the entire community, reflecting the collective energy and themes for the day. No login is required to access this feature." },
  { question: "What are Cloud Coins?", answer: "Cloud Coins are a virtual currency used within Atmospheric Arcana to purchase additional readings and features. You can buy them from the 'Purchase Cloud Coins' section." },
  { question: "How do I reset my password?", answer: "To reset your password, go to the login page and click on 'Forgot Password.' Follow the instructions sent to your email." },
  { question: "How do I contact support?", answer: "For assistance beyond self-service options, email support@atmostarot.com with detailed information about your issue." },
];

const FaqAccordion = () => {
  const deviceType = useDeviceType();
  const isMobile = deviceType === 'mobile';

  return (
    <Accordion type="single" collapsible className={styles.faqAccordion}>
      {faqs.map((faq, index) => (
        <AccordionItem key={`item-${index}`} value={`${index}`} className={`${styles.accordionItem} ${isMobile ? styles.accordionItemMobile : ''}`}>
          <AccordionTrigger className={`${styles.faqquestion} ${isMobile ? styles.faqquestionMobile : ''}`}>{faq.question}</AccordionTrigger>
          <AccordionContent className={`${styles.faqanswer} ${isMobile ? styles.faqanswerMobile : ''}`}>
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default FaqAccordion;
