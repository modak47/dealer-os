import { bikeBuyerContact } from '@/content/bike-buyer-contact';
import styles from './contact-details.module.css';

export function ContactDetails() {
  return <address className={styles.details}>
    <a href={bikeBuyerContact.callUrl}>Call {bikeBuyerContact.phone}</a>
    <a href={bikeBuyerContact.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp {bikeBuyerContact.phone}</a>
    <a href={bikeBuyerContact.emailUrl}>{bikeBuyerContact.email}</a>
    <p>{bikeBuyerContact.hours}</p>
  </address>;
}
