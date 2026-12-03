import type {PreviewSnapshot} from './cms-page-renderer';
import {bikeBuyerContact} from './bike-buyer-contact';
import type {ArticleBlock} from './bike-buyer-preservation';

/** Verified against Companies House on 3 December 2026, including the
 * incorporation certificate's England and Wales jurisdiction. The inherited
 * source snapshot remains unchanged and available for comparison. */
export const bikeBuyerCompany = {
  name: 'Sell Your Motorbike Ltd',
  number: '15370058',
  jurisdiction: 'England and Wales',
  registeredOffice: '72 Brentwood Road, Brighton, England, BN1 7ES',
  registerUrl: 'https://find-and-update.company-information.service.gov.uk/company/15370058',
} as const;

const block=(tag:string,text:string,links:ArticleBlock['links']=[]):ArticleBlock=>({tag,text,links});
const p=(text:string,links:ArticleBlock['links']=[])=>block('p',text,links);
const h=(text:string)=>block('h2',text);
const contacts=[
  p(`Email: ${bikeBuyerContact.email}`,[{href:bikeBuyerContact.emailUrl,text:bikeBuyerContact.email}]),
  p(`Telephone: ${bikeBuyerContact.phone}`,[{href:bikeBuyerContact.callUrl,text:bikeBuyerContact.phone}]),
  p(`WhatsApp: ${bikeBuyerContact.phone}`,[{href:bikeBuyerContact.whatsappUrl,text:bikeBuyerContact.phone}]),
];
const companyBlocks:ArticleBlock[]=[
  p(`Bike Buyer UK is a trading name of ${bikeBuyerCompany.name}, a private limited company registered in ${bikeBuyerCompany.jurisdiction}.`),
  p(`Company number: ${bikeBuyerCompany.number}.`),
  p(`Registered office: ${bikeBuyerCompany.registeredOffice}.`),
  p('View the company record at Companies House.',[{href:bikeBuyerCompany.registerUrl,text:'Companies House'}]),
  h('Contact Bike Buyer UK'),
  ...contacts,
  p(bikeBuyerContact.hours),
  h('Our motorcycle buying service'),
  p('Tell us about your motorcycle or scooter for a personal offer. Our team reviews enquiries; the website does not issue an instant automated valuation.'),
  p('Free collection covers mainland England, Scotland and Wales, by arrangement. Payment is by bank transfer: confirm the agreed funds have arrived in your account before your motorcycle is loaded.'),
  p('Read our terms and conditions and privacy notice for information about enquiries and personal information.',[
    {href:'/terms-and-conditions/',text:'terms and conditions'},
    {href:'/privacy-policy/',text:'privacy notice'},
  ]),
];

const privacyBlocks:ArticleBlock[]=[
  p('Last updated: 3 December 2026.'),
  h('Who is responsible for your information?'),
  p(`Bike Buyer UK is a trading name of ${bikeBuyerCompany.name}, registered in ${bikeBuyerCompany.jurisdiction} (company number ${bikeBuyerCompany.number}). We are the controller of personal information collected through this Bike Buyer UK website and our motorcycle buying enquiries.`),
  p(`Registered office: ${bikeBuyerCompany.registeredOffice}.`),
  p('Contact us about your information or this notice using the details below.'),
  ...contacts,
  h('Information we collect'),
  p('When you ask for an offer, we collect the details you provide about your motorcycle or scooter, including registration, make, model, mileage, condition, ownership, history, outstanding finance and asking price. We also collect your name, contact details, collection postcode, preferred contact method and any message you send.'),
  p('Photographs are optional. Please avoid including people, identification documents, bank details or other private information. Uploaded photographs are resized and re-encoded, and embedded location metadata is removed.'),
  p('We record your acknowledgement of the terms and privacy notice and your separate marketing choice. When you contact us by phone, email or WhatsApp, we use the information in that conversation to respond to you.'),
  p('Our hosting and security services process technical information such as IP addresses, request times, browser or device information and error records to deliver the website, prevent abuse and investigate faults.'),
  h('Why we use your information'),
  p('We use enquiry information to consider your motorcycle, contact you, discuss an offer and, if you decide to sell, arrange payment, collection and paperwork. Our lawful basis is taking steps at your request before entering a contract and performing a contract when a sale is agreed. Required form fields are needed to assess and respond to your enquiry; you can contact us directly if you need help providing them.'),
  p('We use information about website security, failed delivery and suspected misuse under our legitimate interests in keeping the service secure, preventing fraud and reliably handling enquiries. Where somebody supplies contact details on behalf of a seller, our legitimate interest is responding to that motorcycle enquiry.'),
  p('We retain records where needed to meet legal obligations. We may also use relevant records under our legitimate interests in handling complaints, resolving disputes and establishing or defending legal claims.'),
  p('Marketing updates are optional and rely on your separate consent. Leaving the marketing box unticked does not affect your enquiry. You can withdraw marketing consent at any time by contacting us; withdrawal does not affect earlier processing.'),
  p('A person reviews your enquiry and any proposed offer. Submitting the form does not commit you to selling, and this website does not make an automated pricing decision about you.'),
  h('Drafts and storage on your device'),
  p('To help you finish the form, this browser saves unfinished answers, photo references and a random access token in local storage. When connected, the form also saves a private online draft. Drafts expire seven days after the last edit. Scheduled cleanup removes expired online drafts; an expired browser copy is cleared when the form next reads it, or you can clear it yourself.'),
  p('Use the same browser to return to a draft. Offline edits stay on your device until it reconnects. Start again clears the browser draft and requests deletion of the online draft; if you are offline, the online copy remains until it expires. Clearing a draft does not cancel an enquiry you have already submitted. Avoid using a shared device for private information.'),
  p('This version of the website uses browser storage for form progress and enquiry recovery. It does not load advertising trackers or optional analytics cookies.'),
  h('Who receives your information'),
  p('Your enquiry is available to the buying team in our internal DealerOS system. We use Vercel to host the website and Supabase for private enquiry, draft and photograph storage. Service providers process information needed to operate these services. If you use registration lookup, your registration is sent to the vehicle lookup service so that vehicle details can be returned.'),
  p('If you choose a WhatsApp, email or other external link, that service also handles information under its own privacy notice. Opening a contact link does not automatically send your form or photographs to that service.'),
  p('We may share relevant information with professional advisers or public authorities where necessary for legal obligations, fraud prevention or resolving a claim.'),
  h('Where information is processed'),
  p('The enquiry database and photograph storage are configured in London. Our hosting and storage providers operate internationally, so their infrastructure, support and associated processing may involve countries outside the UK. This does not mean that every copy or service log stays in the UK.'),
  p('The providers publish privacy resources and data processing terms. Contact us for information about the countries and transfer safeguards relevant to your enquiry.',[
    {href:'https://vercel.com/legal/privacy-notice',text:'privacy resources'},
    {href:'https://supabase.com/legal/customer-resources/data-processing-addendum',text:'data processing terms'},
  ]),
  h('How long we keep information'),
  p('Unattached photograph uploads become eligible for scheduled deletion after 24 hours. Photographs attached to unfinished drafts expire with the seven-day draft. After successful enquiry delivery, website upload copies and the photographs transferred to DealerOS become eligible for scheduled deletion after 30 days. Undelivered enquiries and photographs are retained while delivery needs to be resolved. These are scheduled cleanup periods, rather than a promise of deletion at an exact minute.'),
  p('The website’s duplicate enquiry payload also becomes eligible for scheduled redaction 30 days after successful delivery. Minimal receipt and retry-protection records remain so that a retry does not create a second enquiry.'),
  p('The enquiry record in DealerOS has a different purpose from the temporary website copy. We keep enquiry and purchase records for as long as reasonably needed to respond, complete an agreed purchase, meet legal and accounting obligations and handle complaints or claims. The period depends on whether a sale proceeds, the obligations applying to the transaction and whether a dispute is unresolved. Deleting a draft or an expired photograph does not automatically delete that enquiry record.'),
  p('Technical records and backups have separate operational retention cycles. If you request deletion, we assess which information can be removed and explain any information we need to retain.'),
  h('Your rights and choices'),
  p('Depending on the circumstances, you can ask for access to your personal information, correction, deletion, restriction of processing or a portable copy. You can object to processing based on legitimate interests. These rights are subject to the applicable legal conditions, including records we must retain.'),
  p('You have an absolute right to object to direct marketing at any time. Contact us and we will stop using your information for that purpose. You can also withdraw marketing consent at any time.'),
  p(`Send requests to ${bikeBuyerContact.email} or use our contact details above. We may need enough information to confirm your identity before releasing or changing personal information.`,[{href:bikeBuyerContact.emailUrl,text:bikeBuyerContact.email}]),
  p('You can also complain to the Information Commissioner’s Office (ICO), the UK data protection regulator.',[{href:'https://ico.org.uk/make-a-complaint/',text:'Information Commissioner’s Office (ICO)'}]),
  h('Changes to this notice'),
  p('We update this notice when the website or our use of information changes. The date above shows the latest revision.'),
];

/** These two replacements are deliberately scoped to the company's current
 * buying service. Do not import CMS readers or rewrite the archived source. */
export function applyLegalPageContent(page:PreviewSnapshot):PreviewSnapshot{
  const company=page.path==='/about-us/company-information/';
  if(!company&&page.path!=='/privacy-policy/')return page;
  return {...page,type:'legal',title:company?'Company information | Bike Buyer UK':'Privacy policy | Bike Buyer UK',
    seo:{...page.seo,description:company?'Registered company details and contact information for Bike Buyer UK, a trading name of Sell Your Motorbike Ltd.':'How Bike Buyer UK uses enquiry details, optional photographs and saved drafts, and how to contact us about your privacy rights.'},
    modules:[{id:'current-legal-content',type:'bb-article',visible:true,fields:{heading:page.h1,blocks:company?companyBlocks:privacyBlocks}},
      {id:'current-legal-links',type:'links',visible:true,fields:{heading:'Useful information',items:[
        {pageId:'/about-us/company-information/',label:'Company information'},
        {pageId:'/about-us/contact-us/',label:'Contact Bike Buyer UK'},
        {pageId:'/privacy-policy/',label:'Privacy notice'},
        {pageId:'/terms-and-conditions/',label:'Terms and conditions'},
      ].filter(link=>link.pageId!==page.path)}}]};
}
