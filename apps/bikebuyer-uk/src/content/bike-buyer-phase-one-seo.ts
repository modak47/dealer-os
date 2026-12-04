import type {PreviewSnapshot,PreviewModule} from './cms-page-renderer';
import {preservedArticleBlocks,type ArticleBlock} from './bike-buyer-preservation.ts';

/** Owner-approved phase-one corrections,4December2026. Original source JSON,
 * purchase identities, images, relationships and unreviewed case wording stay intact. */
type DescriptionCorrection={path:string;previous:string;replacement:string;reason:string};
type HeadingCorrection={path:string;previous:string;replacement:string};
type EditorialCorrection={original:string;replacement:string;reason:string;replacementLinks?:ArticleBlock['links']};
export const PHASE_ONE_METADATA_CORRECTIONS:readonly DescriptionCorrection[]=[
  {
    "path": "/about-us/areas-we-serve/",
    "previous": "We are based in Brighton, but we buy scooters and motorcycles nationwide.",
    "replacement": "Based near Brighton, we buy motorcycles and scooters across mainland England, Scotland and Wales, with free collection by arrangement.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/about-us/contact-us/",
    "previous": "Contact Bike Buyer UK to sell your motorcycle or scooter. We Buy Any Bike with free UK collection, same-day bank transfer, and fast responses via form, phone, or WhatsApp.",
    "replacement": "Contact Bike Buyer UK for a personal motorcycle or scooter offer. Ask about free mainland collection by arrangement and bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-dartford-kent/",
    "previous": "Our motorcycle buying team bought this BMW R1200RT motorcycle in Dartford with professional collection, realistic trade pricing and secure same-day payment.",
    "replacement": "Our motorcycle buying team bought this BMW R1200RT motorcycle in Dartford with professional collection, realistic trade pricing and secure payment.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-walthamstow-london/",
    "previous": "Our motorcycle buying team bought this Honda CB125F motorcycle in Walthamstow with professional collection, realistic trade pricing and secure same-day payment.",
    "replacement": "Our motorcycle buying team bought this Honda CB125F motorcycle in Walthamstow with professional collection, realistic trade pricing and secure payment.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-feltham-london/",
    "previous": "Our experienced motorcycle buying team purchased this used Honda CB125R in London with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Honda CB125R in London with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/",
    "previous": "Our motorcycle buying team bought this Honda CB125R motorcycle in Havant with professional collection, realistic trade pricing and secure same-day payment.",
    "replacement": "Our motorcycle buying team bought this Honda CB125R motorcycle in Havant with professional collection, realistic trade pricing and secure payment.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-rustington-sussex/",
    "previous": "Our experienced motorcycle buying team purchased this used Honda CB500F in Sussex with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Honda CB500F in Sussex with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/honda-cbf-125-motorcycle-purchased-in-woking-surrey/",
    "previous": "Our experienced motorcycle buying team purchased this used Honda CBF 125 in Surrey with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Honda CBF 125 in Surrey with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/honda-glr-125-motorcycle-purchased-in-tonbridge-kent/",
    "previous": "Our experienced motorcycle buying team purchased this used Honda GLR 125 in Kent with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Honda GLR 125 in Kent with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/kawasaki-klx-250-motorcycle-purchased-in-ilford-london/",
    "previous": "Our experienced motorcycle buying team purchased this used Kawasaki KLX 250 in London with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Kawasaki KLX 250 in London with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/kawasaki-w800-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "Our experienced motorcycle buying team purchased this used Kawasaki W800 in Kent with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Kawasaki W800 in Kent with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/kawasaki-z1000sx-motorcycle-purchased-in-richmond-london/",
    "previous": "Our experienced motorcycle buying team purchased this used Kawasaki Z1000SX in London with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Kawasaki Z1000SX in London with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/royal-enfield-interceptor-650-motorcycle-purchased-in-petworth-sussex/",
    "previous": "Our motorcycle buying team bought this Royal Enfield Interceptor 650 motorcycle in Petworth with professional collection, realistic trade pricing and secure same-day payment.",
    "replacement": "Our motorcycle buying team bought this Royal Enfield Interceptor 650 motorcycle in Petworth with professional collection, realistic trade pricing and secure payment.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/suzuki-gsxs-125-motorcycle-purchased-in-kings-hill-kent/",
    "previous": "Our motorcycle buying team bought this Suzuki GSX-S125 motorcycle in Kings Hill with professional collection, realistic trade pricing and secure same-day payment.",
    "replacement": "Our motorcycle buying team bought this Suzuki GSX-S125 motorcycle in Kings Hill with professional collection, realistic trade pricing and secure payment.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-haywards-heath-sussex/",
    "previous": "Our experienced motorcycle buying team purchased this used Yamaha NMAX 125 in Sussex with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Yamaha NMAX 125 in Sussex with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-brighton-sussex/",
    "previous": "Our motorcycle buying team bought this Yamaha Tricity 125 scooter in Brighton with professional collection, realistic trade pricing and secure same-day payment.",
    "replacement": "Our motorcycle buying team bought this Yamaha Tricity 125 scooter in Brighton with professional collection, realistic trade pricing and secure payment.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/bike/yamaha-ybr-125-custom-motorcycle-purchased-in-walton-on-thames-surrey/",
    "previous": "Our experienced motorcycle buying team purchased this used Yamaha YBR 125 Custom in Surrey with secure payment, realistic pricing and free nationwide collection.",
    "replacement": "Our experienced motorcycle buying team purchased this used Yamaha YBR 125 Custom in Surrey with secure payment, realistic pricing and free mainland collection.",
    "reason": "Keep the historical purchase, model and place intact; omit unverified transfer timing or unqualified collection coverage."
  },
  {
    "path": "/faqs/payment-and-collection/",
    "previous": "Learn how payment and free collection works when selling your motorcycle or scooter. Same-day bank transfer, free UK collection and secure process explained.",
    "replacement": "Learn how collection by arrangement and bank transfer before loading work. Free collection covers mainland England, Scotland and Wales.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/faqs/same-day-sales/",
    "previous": "Need to sell your motorcycle or scooter fast? Same-day payment and fast UK collection available. Learn how to sell your bike quickly with Bike Buyer UK.",
    "replacement": "Need to sell your motorcycle urgently? Ask for a personal offer. Collection timing is agreed with the team, with payment confirmed before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/motorbike-valuation/",
    "previous": "Looking for the easiest way to sell your motorcycle? With us, can get a great price and sell your motorcycle quickly. We specialise in making the selling pro",
    "replacement": "Learn what details help us value your motorcycle. Request a personal offer, with free mainland collection by arrangement and bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-aprilia-motorcycle/",
    "previous": "Sell your Aprilia motorcycle fast. We buy RS 125, Tuono 125, RS 457, RS 660 and RSV4 models. Free valuation, free UK collection and same-day payment.",
    "replacement": "Request a personal offer for your Aprilia motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-aprilia-scooter/",
    "previous": "Sell your Aprilia scooter fast. We buy any bike including SR, SR GT and Sportcity models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Aprilia scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-bmw-motorcycle/",
    "previous": "Sell your BMW motorcycle fast. We buy any bike including R1200 GS, R1200 RT, GS, S 1000 and K 1600 models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your BMW motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-bmw-scooter/",
    "previous": "Sell your BMW scooter fast. We buy any bike including C 400, C 650 and CE 04 models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your BMW scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-bsa-motorcycle/",
    "previous": "Sell your BSA motorcycle fast. We buy any bike including BSA Gold Star 650, Scrambler 650 and Bantam 350. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your BSA motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-ducati-motorcycle/",
    "previous": "Sell your Ducati motorcycle fast. We buy any bike including Monster, Scrambler, Panigale, Multistrada and Diavel models. Free valuation, free UK collection and same-day payment",
    "replacement": "Request a personal offer for your Ducati motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-harley-davidson-motorcycle/",
    "previous": "Sell your Harley-Davidson motorcycle fast. We buy any bike including FLHX Street Glide, FLTRX Road Glide, Sportster, Softail and Pan America models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Harley-Davidson motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-honda-motorcycle/",
    "previous": "Sell your Honda motorcycle fast. We buy any bike including CB, CBR, Africa Twin and Rebel models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Honda motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-honda-scooter/",
    "previous": "Sell your Honda scooter fast. We buy any bike including PCX, Forza, SH350i and X-ADV models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Honda scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-husqvarna-motorcycle/",
    "previous": "Sell your Husqvarna motorcycle fast. We buy any bike including Svartpilen, Vitpilen, Norden 901 and 701 Supermoto models. Free valuation, free UK collection and same-day payment.",
    "replacement": "Request a personal offer for your Husqvarna motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-indian-motorcycle/",
    "previous": "Sell your Indian motorcycle fast. We buy any bike including Scout, FTR, Chief, Chieftain and Roadmaster models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Indian motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-kawasaki-motorcycle/",
    "previous": "Sell your Kawasaki motorcycle fast. We buy any bike including Ninja, Z, Versys and ZX models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Kawasaki motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-kawasaki-scooter/",
    "previous": "Sell your Kawasaki scooter fast. We buy any bike including J125 and J300 models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Kawasaki scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-ktm-motorcycle/",
    "previous": "Sell your KTM motorcycle fast. We buy any road bike including 125 Duke, 125 Enduro R, 125 SMC R, Duke, Super Duke and Adventure models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your KTM motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-lambretta-scooter/",
    "previous": "Sell your Lambretta scooter fast. We buy any bike including V-Special, G-Special and classic Lambretta models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Lambretta scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-moto-guzzi-motorcycle/",
    "previous": "Sell your Moto Guzzi motorcycle fast. We buy any bike including V7, V9, V85 TT, V100 Mandello and California models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Moto Guzzi motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-motorcycle/",
    "previous": "Sell your motorcycle fast. We buy all motorcycle brands including Honda, Yamaha, BMW, Triumph, Ducati, KTM and Harley-Davidson. Free valuation, free UK collection and same-day payment.",
    "replacement": "Request a personal offer for your motorcycle. We buy all brands, ages and conditions, with free mainland collection by arrangement and payment before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-mutt-motorcycle/",
    "previous": "Sell your Mutt motorcycle fast. We buy any Mutt 125 including Mongrel, Mastiff, Hilts and DRK-01 models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Mutt motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-peugeot-motorcycle/",
    "previous": "Sell your Peugeot motorcycle fast. We buy any bike including Peugeot PM-01 125 and PM-01 300 models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Peugeot motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-peugeot-scooter/",
    "previous": "Sell your Peugeot scooter fast. We buy any bike including Speedfight 50, Django, Tweet, Pulsion 125, XP400 and Metropolis models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Peugeot scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-piaggio-mp3/",
    "previous": "Sell your Piaggio MP3 fast. We buy any bike including MP3 310, MP3 300, MP3 400 and MP3 500 models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Piaggio MP3. Free mainland collection is by arrangement, with bank transfer payment confirmed before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-piaggio-scooter/",
    "previous": "Sell your Piaggio scooter fast. We buy any bike including Liberty, Medley and Beverly models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Piaggio scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-royal-enfield-motorcycle/",
    "previous": "Sell your Royal Enfield motorcycle fast. We buy any bike including Classic 350, Interceptor 650, Continental GT, Himalayan and Super Meteor models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Royal Enfield motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-scooter/",
    "previous": "Sell your scooter fast. We buy any scooter including 50cc, 125cc, maxi and three-wheel models. Free valuation, free UK collection and fast payment.",
    "replacement": "Request a personal offer for your scooter. Free collection covers mainland England, Scotland and Wales by arrangement, with bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-suzuki-motorcycle/",
    "previous": "Sell your Suzuki motorcycle fast. We buy any bike including GSX-R, SV650, V-Strom and RV125 VanVan models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Suzuki motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-suzuki-scooter/",
    "previous": "Sell your Suzuki scooter fast. We buy any bike including Burgman 650, Burgman 400, Address and Avenis models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Suzuki scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-triumph-motorcycle/",
    "previous": "Sell your Triumph motorcycle fast. We buy any bike including Street Triple, Tiger, Bonneville, Speedmaster and Rocket 3 models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Triumph motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-vespa-scooter/",
    "previous": "Sell your Vespa scooter fast. We buy any bike including PX, LX, GTS 310, GTV and Vespa Elettrica models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Vespa scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-yamaha-motorcycle/",
    "previous": "Sell your Yamaha motorcycle fast. We buy any bike including MT-07, MT-09, R125 and Tenere 700 models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Yamaha motorcycle. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/sell-your-yamaha-scooter/",
    "previous": "Sell your Yamaha scooter fast. We buy any bike including TMAX, XMAX, NMAX and Tricity models. Free valuation, free UK collection and same-day bank transfer.",
    "replacement": "Request a personal offer for your Yamaha scooter. Free collection across mainland England, Scotland and Wales by arrangement; bank transfer before loading.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  },
  {
    "path": "/terms-and-conditions/",
    "previous": "Assumptions we have made:",
    "replacement": "Read the terms for requesting a personal motorcycle offer, agreeing a sale, collection and bank transfer payment with Bike Buyer UK.",
    "reason": "Use the approved personal-review, mainland-collection and payment-before-loading service without a guaranteed same-day deadline."
  }
];

export const PHASE_ONE_TITLE_CORRECTIONS=[
  {
    "path": "/instant-free-motorbike-valuation-value-my-motorbike-free/",
    "previous": "Get Your Value My Motorbike Free - Instant Online Valuation Today!",
    "replacement": "Free motorbike valuation | Bike Buyer UK"
  }
] as const;

export const PHASE_ONE_HEADING_CORRECTIONS:readonly HeadingCorrection[]=[
  {
    "path": "/sell-my-bike-in-horsham/",
    "previous": "We Buy Any Bike Eastbourne",
    "replacement": "We Buy Any Bike Horsham"
  },
  {
    "path": "/sell-my-bike-in-hampshire/",
    "previous": "We Buy Any Bike London",
    "replacement": "We Buy Any Bike Hampshire"
  },
  {
    "path": "/sell-my-bike-in-oxfordshire/",
    "previous": "We Buy Any Bike London",
    "replacement": "We Buy Any Bike Oxfordshire"
  }
];

/** Exact, reviewed headings; newly populated sections must never be removed. */
export const PHASE_ONE_EMPTY_HEADINGS:readonly {path:string;text:string}[]=[
  {
    "path": "/sell-my-bike-in-bognor-regis/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-my-bike-in-brighton/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-my-bike-in-chichester/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-my-bike-in-crawley/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-my-bike-in-eastbourne/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-my-bike-in-hastings/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-my-bike-in-haywards-heath/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-my-bike-in-horsham/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-my-bike-in-worthing/",
    "text": "Motorcycles We Have Recently Purchased In This Area"
  },
  {
    "path": "/sell-your-aprilia-motorcycle/",
    "text": "Aprilia Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-aprilia-scooter/",
    "text": "Aprilia Scooters We Have Recently Purchased"
  },
  {
    "path": "/sell-your-bmw-motorcycle/",
    "text": "BMW Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-bmw-scooter/",
    "text": "BMW Scooters We Have Recently Purchased"
  },
  {
    "path": "/sell-your-bsa-motorcycle/",
    "text": "BSA Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-honda-scooter/",
    "text": "Honda Scooters We Have Recently Purchased"
  },
  {
    "path": "/sell-your-husqvarna-motorcycle/",
    "text": "Husqvarna Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-ktm-motorcycle/",
    "text": "KTM Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-moto-guzzi-motorcycle/",
    "text": "Moto Guzzi Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-motorcycle/",
    "text": "Some of the Motorcycle Makes We Buy"
  },
  {
    "path": "/sell-your-mutt-motorcycle/",
    "text": "Mutt Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-peugeot-motorcycle/",
    "text": "Peugeot Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-peugeot-scooter/",
    "text": "Peugeot Scooters We Have Recently Purchased"
  },
  {
    "path": "/sell-your-piaggio-scooter/",
    "text": "Piaggio Scooters We Have Recently Purchased"
  },
  {
    "path": "/sell-your-royal-enfield-motorcycle/",
    "text": "Royal Enfield Motorcycles We Have Recently Purchased"
  },
  {
    "path": "/sell-your-scooter/",
    "text": "Scooter Brands We Buy"
  },
  {
    "path": "/sell-your-scooter/",
    "text": "Some of the Scooter Makes We Buy"
  },
  {
    "path": "/sell-your-suzuki-scooter/",
    "text": "Suzuki Scooters We Have Recently Purchased"
  },
  {
    "path": "/sell-your-vespa-scooter/",
    "text": "Vespa Scooters We Have Recently Purchased"
  },
  {
    "path": "/sell-your-yamaha-scooter/",
    "text": "Yamaha Scooters We Have Recently Purchased"
  }
];

const regionalDuplicatePaths=[
 '/sell-my-bike-in-berkshire/','/sell-my-bike-in-bexhill/','/sell-my-bike-in-bognor-regis/','/sell-my-bike-in-brighton/',
 '/sell-my-bike-in-buckinghamshire/','/sell-my-bike-in-chichester/','/sell-my-bike-in-crawley/','/sell-my-bike-in-east-sussex/',
 '/sell-my-bike-in-eastbourne/','/sell-my-bike-in-hampshire/','/sell-my-bike-in-hastings/','/sell-my-bike-in-haywards-heath/',
 '/sell-my-bike-in-horsham/','/sell-my-bike-in-isle-of-wight/','/sell-my-bike-in-kent/','/sell-my-bike-in-london/',
 '/sell-my-bike-in-oxfordshire/','/sell-my-bike-in-surrey/','/sell-my-bike-in-west-sussex/','/sell-my-bike-in-worthing/',
] as const;
const redundantRegionalCopy=[
 {heading:'NO OBLIGATION VALUATION',paragraph:'We explain the terms of your personal offer before you decide. Requesting a motorbike valuation does not commit you to selling.'},
 {heading:'We Buy All Makes Including\u200b',paragraph:'We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.'},
] as const;
/** Forty exact H3+p sections duplicate earlier retained paragraphs. This is not
 * a general deduplicator: the Bexhill article's independently useful FAQ stays. */
export const PHASE_ONE_REDUNDANT_SECTIONS:readonly {path:string;heading:string;paragraph:string}[]=regionalDuplicatePaths.flatMap(path=>redundantRegionalCopy.map(copy=>({path,...copy})));

const isHeading=(block:ArticleBlock)=>/^h[2-4]$/.test(block.tag);
const escapePattern=(value:string)=>value.replace(/[-/\\^$*+?.()|[\]{}]/g,'\\$&');
function reviewedValue(current:string|undefined,previous:string,replacement:string,label:string):string{
 if(current===replacement)return current;
 if(current!==previous)throw new Error('Review phase-one SEO source drift: '+label);
 return replacement;
}
function detachedHeadings(page:PreviewSnapshot):Set<string>{
 const rules=PHASE_ONE_EMPTY_HEADINGS.filter(rule=>rule.path===page.path),removed=new Set<string>();
 if(!rules.length)return removed;
 const visible=preservedArticleBlocks(page);
 for(const rule of rules){
  const matches=visible.flatMap((block,index)=>isHeading(block)&&block.text===rule.text?[index]:[]);
  if(!matches.length)continue; // Reapplication must not remove another heading.
  if(matches.length!==1)throw new Error('Review ambiguous phase-one heading: '+page.path);
  const index=matches[0],heading=visible[index];let end=index+1;
  while(end<visible.length&&(!isHeading(visible[end])||Number(visible[end].tag[1])>Number(heading.tag[1])))end++;
  if(heading.links.length||visible.slice(index+1,end).some(block=>!isHeading(block)&&(block.text.trim()||block.links.length)))throw new Error('Review newly populated phase-one section: '+page.path);
  removed.add(rule.text);
 }
 return removed;
}
function redundantSectionIndexes(page:PreviewSnapshot):Set<number>{
 const rules=PHASE_ONE_REDUNDANT_SECTIONS.filter(rule=>rule.path===page.path),removed=new Set<number>();
 if(!rules.length)return removed;
 const articles=page.modules.filter(module=>module.type==='bb-article');
 if(page.type!=='location'||page.sourceArchive||articles.length!==1)throw new Error('Review phase-one duplicate section scope: '+page.path);
 const raw=(articles[0].fields.blocks??[]) as ArticleBlock[],visible=preservedArticleBlocks(page);
 if(raw.length!==visible.length)throw new Error('Review phase-one duplicate block mapping: '+page.path);
 const earlierCopies:number[][]=[];
 for(const rule of rules){
  const matches=visible.flatMap((block,index)=>isHeading(block)&&block.text===rule.heading?[index]:[]);
  if(!matches.length)continue; // The exact section was already removed on reapplication.
  if(matches.length!==1)throw new Error('Review ambiguous phase-one duplicate heading: '+page.path);
  const index=matches[0],heading=visible[index],paragraph=visible[index+1];let end=index+1;
  while(end<visible.length&&(!isHeading(visible[end])||Number(visible[end].tag[1])>Number(heading.tag[1])))end++;
  if(heading.tag!=='h3'||end!==index+2||paragraph?.tag!=='p'||paragraph.text!==rule.paragraph||heading.links.length||paragraph.links.length||raw[index].links.length||raw[index+1].links.length)throw new Error('Review changed phase-one duplicate section: '+page.path);
  const earlier=visible.flatMap((block,at)=>at<index&&block.tag==='p'&&block.text===rule.paragraph?[at]:[]);
  if(!earlier.length)throw new Error('Review missing earlier phase-one paragraph: '+page.path);
  earlierCopies.push(earlier);removed.add(index);removed.add(index+1);
 }
 if(earlierCopies.some(copies=>!copies.some(index=>!removed.has(index))))throw new Error('Review removed earlier phase-one paragraph: '+page.path);
 return removed;
}
/** Only an exact recorded model followed by its identical trailing cc number is
 * eligible. Other numbers, mileages, years, models and free text are untouched. */
function deduplicateModelToken(page:PreviewSnapshot,text:string):string{
 if(page.type!=='purchase')return text;
 const model=page.h1.match(/^(.+?) (?:motorcycle|scooter) purchased in /i)?.[1],cc=model?.match(/\b(\d{2,4})$/)?.[1];
 if(!model||!cc||Number(cc)<50||Number(cc)>1800)return text;
 return text.replace(new RegExp(escapePattern(model)+' '+cc+'\\b','g'),model);
}
function correctedArticle(page:PreviewSnapshot,module:PreviewModule,removed:Set<string>,redundant:Set<number>):PreviewModule{
 if(module.type!=='bb-article')return module;
 const blocks=(module.fields.blocks??[]) as ArticleBlock[],existing=(module.fields.corrections??[]) as EditorialCorrection[];
 const corrections=[...existing];let changed=false;
 const kept=removed.size||redundant.size?blocks.filter((block,index)=>{
  if(redundant.has(index)){changed=true;return false;}
  const effective=existing.find(edit=>edit.original===block.text)?.replacement??block.text;
  if(isHeading(block)&&removed.has(effective)){changed=true;return false;}return true;
 }):blocks;
 for(const block of kept){
  const at=corrections.findIndex(edit=>edit.original===block.text),prior=at<0?undefined:corrections[at];
  const current=prior?.replacement??block.text;
  let replacement=current;
  for(const rule of PHASE_ONE_HEADING_CORRECTIONS.filter(rule=>rule.path===page.path)){
   if(isHeading(block)&&(current===rule.previous||current===rule.replacement))replacement=reviewedValue(current,rule.previous,rule.replacement,page.path+' heading');
  }
  replacement=deduplicateModelToken(page,replacement);
  if(replacement===current)continue;
  const edit:EditorialCorrection={original:block.text,replacement,reason:(prior?.reason?prior.reason+' ':'')+(page.type==='purchase'?'Remove only the duplicated trailing numeric model token; retain the recorded model, mileage, condition, location and links.':'Correct the copied place heading to this page\'s stated service area.'),...(prior?.replacementLinks?{replacementLinks:prior.replacementLinks}:{})};
  if(at<0)corrections.push(edit);else corrections[at]=edit;changed=true;
 }
 if(!changed)return module;
 return {...module,fields:{...module.fields,blocks:kept,corrections:corrections.filter(edit=>kept.some(block=>block.text===edit.original))}};
}
export function applyPhaseOneSeoCorrections(pages:readonly PreviewSnapshot[]):PreviewSnapshot[]{
 return pages.map(page=>{
  const rule=PHASE_ONE_METADATA_CORRECTIONS.find(rule=>rule.path===page.path),titleRule=PHASE_ONE_TITLE_CORRECTIONS.find(rule=>rule.path===page.path);
  const title=titleRule?reviewedValue(page.title,titleRule.previous,titleRule.replacement,page.path+' title'):page.title;
  const description=rule?reviewedValue(page.seo?.description,rule.previous,rule.replacement,page.path+' description'):page.seo?.description;
  const seo=rule&&description!==page.seo?.description?{...page.seo,description}:page.seo;
  const removed=detachedHeadings(page),redundant=redundantSectionIndexes(page),modules=page.modules.map(module=>correctedArticle(page,module,removed,redundant));
  if(title===page.title&&seo===page.seo&&modules.every((module,index)=>module===page.modules[index]))return page;
  return {...page,title,seo,modules};
 });
}
