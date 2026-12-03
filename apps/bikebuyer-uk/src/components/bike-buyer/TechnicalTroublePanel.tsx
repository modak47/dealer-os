'use client';

import {useEffect,useRef} from 'react';
import {ContactDetails} from './ContactDetails';
import {publicTroubleReference,technicalTroubleContent,type TechnicalTroubleContext} from '@/content/technical-trouble';
import styles from './technical-trouble.module.css';

export type TechnicalTroublePanelProps = {
  context: TechnicalTroubleContext;
  /** Public BBUK reference only. Never pass a receipt, photo or draft token. */
  reference?: string;
  /** Enable only after an explicit failed action, never for passive saving/delivery status. */
  focusOnMount?: boolean;
  /** Opt in only when the calling UI does not already announce the same failure. */
  announce?: boolean;
};

/** Optional contact actions never submit data or change the customer's retry state. */
export function TechnicalTroublePanel({context,reference,focusOnMount=false,announce=false}: TechnicalTroublePanelProps) {
  const content=technicalTroubleContent(context),publicReference=publicTroubleReference(reference);
  const heading=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{if(focusOnMount)heading.current?.focus();},[focusOnMount]);
  return <aside className={styles.panel} role={announce?'status':undefined} aria-live={announce?'polite':undefined} aria-atomic={announce?true:undefined} aria-label={content.heading}>
    <h3 ref={heading} tabIndex={-1} className={styles.heading}>{content.heading}</h3>
    <p className={styles.message}>{content.message}</p>
    {publicReference&&<p className={styles.reference}>Your enquiry reference: <strong>{publicReference}</strong></p>}
    <ContactDetails/>
  </aside>;
}
