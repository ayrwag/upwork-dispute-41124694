import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import styles from './FaqAccordion.module.css';

const faqs = [
  { question: "What is Atmospheric Arcana?", answer: "Atmospheric Arcana is a unique tarot service that integrates weather phenomena into each reading." },
  { question: "How do I get a daily reading?", answer: "Sign up for a membership to receive a daily free 3-card forecast." },
  { question: "What is the Tarot Marketplace?", answer: "The Tarot Marketplace offers a variety of traditional and dynamic Tarot spreads for specific readings on relationships, the future, the past, and the present." },
  { question: "How can I access my Tarot Journey?", answer: "Your Tarot Journey archives your readings for enhanced introspection. You can access it through your account page." },
  { question: "How does the Collective Forecast work?", answer: "The Collective Forecast reveals the daily 'collective' card to foster deeper connections within the community." },
  { question: "What are Cloud Coins?", answer: "Cloud Coins are a virtual currency used within Atmospheric Arcana for purchasing additional readings and features." },
  { question: "How do I reset my password?", answer: "To reset your password, go to the login page and click on 'Forgot Password'. Follow the instructions sent to your email." },
  { question: "How do I contact support?", answer: "You can contact support through the 'Contact Us' page or by emailing support@atmostarot.com." },
];

const FaqAccordion = () => {
  return (
    <Accordion type="single" collapsible className={styles.faqAccordion}>
      {faqs.map((faq, index) => (
        <AccordionItem key={`item-${index}`} value={`${index}`}>
          <AccordionTrigger className={styles.faqquestion}>{faq.question}</AccordionTrigger>
          <AccordionContent className={styles.faqanswer}>
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default FaqAccordion;
