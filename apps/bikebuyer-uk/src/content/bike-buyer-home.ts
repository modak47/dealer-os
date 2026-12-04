import registry from '../../data/bike-buyer/site-page-registry.json';
import { resolveBrandLink } from './brand-links';

export const bikeBuyer = {
  id: 'bike-buyer-uk', name: 'Bike Buyer UK', legalName: 'Sell Your Motorbike Ltd',
  sourceDate: '2026-10-14',
  navigation: [
    { label: 'How it works', id: '/faqs/selling-process/' },
    { label: 'Manufacturers', id: '/sell-your-motorcycle/' },
    { label: 'Areas', id: '/about-us/areas-we-serve/' },
    { label: 'Guides', id: '/blog/' },
    { label: 'FAQs', id: '/faqs/' },
    { label: 'About us', id: '/about-us/' },
  ],
};
export const publicLink = (id: string) => resolveBrandLink(registry, bikeBuyer.id, id);
export const manufacturers = [
  { name: 'BMW', image: 'bmw', id: '/sell-your-bmw-motorcycle/' },
  { name: 'Ducati', image: 'ducati', id: '/sell-your-ducati-motorcycle/' },
  { name: 'Harley-Davidson', image: 'harley', id: '/sell-your-harley-davidson-motorcycle/' },
  { name: 'Honda', image: 'honda', id: '/sell-your-honda-motorcycle/' },
  { name: 'Kawasaki', image: 'kawasaki', id: '/sell-your-kawasaki-motorcycle/' },
  { name: 'Suzuki', image: 'suzuki', id: '/sell-your-suzuki-motorcycle/' },
  { name: 'Triumph', image: 'triumph', id: '/sell-your-triumph-motorcycle/' },
  { name: 'Yamaha', image: 'yamaha', id: '/sell-your-yamaha-motorcycle/' },
];
// Retain the source's exact paths; no purchase dates or factual review are invented.
export const archiveBikes = [
  { id: 'honda-guildford', title: 'Honda CB1000R', image: 'honda-bike', make: 'Honda', makeId: '/sell-your-honda-motorcycle/', place: 'Guildford', placeId: null, pageId: '/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/' },
  { id: 'yamaha-petersfield', title: 'Yamaha MT-09', image: 'yamaha-bike', make: 'Yamaha', makeId: '/sell-your-yamaha-motorcycle/', place: 'Petersfield', placeId: null, pageId: '/bike/yamaha-mt-09-motorcycle-purchased-in-petersfield-hampshire/' },
  { id: 'bmw-brighton', title: 'BMW R1200GS', image: 'bmw-bike', make: 'BMW', makeId: '/sell-your-bmw-motorcycle/', place: 'Brighton', placeId: '/sell-my-bike-in-brighton/', pageId: '/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/' },
];
export const areas = [
  { name: 'East Sussex', places: 'Brighton · Eastbourne · Hastings', id: '/sell-my-bike-in-east-sussex/', mark: '01' },
  { name: 'West Sussex', places: 'Worthing · Chichester · Horsham', id: '/sell-my-bike-in-west-sussex/', mark: '02' },
  { name: 'Surrey', places: 'Explore our collection information', id: '/sell-my-bike-in-surrey/', mark: '03' },
  { name: 'Kent', places: 'Explore our collection information', id: '/sell-my-bike-in-kent/', mark: '04' },
  { name: 'Hampshire', places: 'Explore our collection information', id: '/sell-my-bike-in-hampshire/', mark: '05' },
  { name: 'London', places: 'Explore our collection information', id: '/sell-my-bike-in-london/', mark: '06' },
];
export const faqs = [
  { question: 'When will I receive payment?', answer: 'Payment is by bank transfer before loading. Confirm the agreed funds have arrived in your account before your motorcycle is loaded.', id: '/faqs/payment-and-collection/', label: 'More about payment' },
  { question: 'How quickly can you collect?', answer: 'Collection is arranged personally. Tell us where your bike is and about any access requirements so the team can discuss availability with you.', id: '/faqs/payment-and-collection/', label: 'Collection information' },
  { question: 'Can I sell a bike with outstanding finance?', answer: 'Tell the team about any outstanding finance when you enquire. The settlement requirements need to be confirmed before proceeding.', id: '/faqs/fees-and-costs/', label: 'Read the current guidance' },
  { question: 'What documents will I need?', answer: 'Check the document guidance and tell the team if anything is missing before arranging collection.', id: '/faqs/dvla-and-paperwork/', label: 'V5C and paperwork guidance' },
  { question: 'Do you buy non-running bikes?', answer: 'Describe your motorcycle’s condition and any known faults. Acceptance and collection arrangements need to be confirmed by the team.', id: '/faqs/problem-bikes/', label: 'Guidance for problem bikes' },
];
export const footerGroups = [
  { title: 'Buying', links: [{ label: 'How it works', id: '/faqs/selling-process/' }, { label: 'Manufacturers', id: '/sell-your-motorcycle/' }, { label: "Motorcycles we've bought", id: '/bike/' }] },
  { title: 'Locations', links: [{ label: 'Brighton', id: '/sell-my-bike-in-brighton/' }, { label: 'East Sussex', id: '/sell-my-bike-in-east-sussex/' }, { label: 'Surrey', id: '/sell-my-bike-in-surrey/' }, { label: 'All areas', id: '/about-us/areas-we-serve/' }] },
  { title: 'Guides & FAQs', links: [{ label: 'All selling FAQs', id: '/faqs/' }, { label: 'Valuation', id: '/faqs/valuations-and-pricing/' }, { label: 'Collection & payment', id: '/faqs/payment-and-collection/' }, { label: 'Paperwork', id: '/faqs/dvla-and-paperwork/' }] },
  { title: 'Company', links: [{ label: 'About us', id: '/about-us/' }, { label: 'Company information', id: '/about-us/company-information/' }, { label: 'Contact', id: '/about-us/contact-us/' }, { label: 'Privacy', id: '/privacy-policy/' }, { label: 'Terms', id: '/terms-and-conditions/' }] },
];
