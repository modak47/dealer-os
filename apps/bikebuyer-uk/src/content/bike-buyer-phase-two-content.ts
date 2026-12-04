import type {PreviewSnapshot} from './cms-page-renderer';
import {preservedArticleBlocks,type ArticleBlock} from './bike-buyer-preservation.ts';
import {sourceArchivePurchases} from './bike-buyer-source-archive.ts';

/** Approved Phase 2 factual overlays, 4 December 2026. Original source JSON,
 * established purchase URLs, photo associations and private integration data stay intact.
 * Exact effective-text guards stop later independent source changes being overwritten. */
type BodyCorrection={path:string;previous:string;replacement:string;occurrences:number;categories:string[];replacementLinks:ArticleBlock['links']};
type FieldCorrection={path:string;field:string;previous:string;replacement:string};
type IntroCorrection={path:string;previous:ArticleBlock[];replacement:ArticleBlock[];expectedPurchases?:string[]};
type Relation={pageId:string;label:string;relationship?:string};

export const PHASE_TWO_FACTUAL_SOURCES:readonly string[]=[
  "https://www.gov.uk/sold-bought-vehicle",
  "https://www.gov.uk/responsibilities-selling-vehicle",
  "https://www.gov.uk/vehicle-log-book",
  "https://www.gov.uk/personalised-vehicle-registration-numbers/take-private-number-off",
  "https://www.bmw-motorrad.co.uk/en/models/urban/c400gt.html",
  "https://peugeot-motocycles.co.uk/tweet-125-cbs/",
  "https://www.yamaha-motor.eu/gb/en/motorcycles/sport-heritage/pdp/xsr125-legacy-2026/"
];
export const PHASE_TWO_BODY_CORRECTIONS:readonly BodyCorrection[]=[
  {
    "path": "/about-us/",
    "previous": "We complete the DVLA ownership transfer for you",
    "replacement": "We complete the DVLA sale notification for you",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/about-us/",
    "previous": "Once a price is agreed, you simply choose a collection time that suits you. We collect the bike directly from your home or workplace free of charge, complete the DVLA transfer on your behalf, and send your payment by secure bank transfer on the same day.",
    "replacement": "Once a price is agreed, you simply choose a collection time that suits you. We collect the bike directly from your home or workplace free of charge, complete the DVLA sale notification on your behalf, and send your payment by secure bank transfer on the same day.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/about-us/our-unique-approach/",
    "previous": "How Most Online Valuations Work",
    "replacement": "Comparing motorcycle valuation figures",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/about-us/our-unique-approach/",
    "previous": "In high-demand markets or where stock is limited, some platforms will display inflated initial valuations to encourage customers to continue with the process. An inspector is then sent out to carry out a very detailed assessment of the bike, with the aim of reducing the agreed price.",
    "replacement": "An advertised asking price, an estimated valuation and a buying offer can represent different things. Check the information each figure assumes about the motorcycle before comparing them.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/about-us/our-unique-approach/",
    "previous": "For example, a motorcycle initially valued at £5,000 may ultimately be reduced to £4,000 after inspection. In many cases, inspectors are incentivised or paid commission based on the deductions they identify.",
    "replacement": "Ask the buyer to explain the offer and any proposed adjustment before deciding whether to sell. An illustrative price change is not evidence of what any particular buyer will offer.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/about-us/our-unique-approach/",
    "previous": "We don’t use inflated headline figures to win enquiries, followed by last-minute reductions. Instead, we focus on realistic valuations that reflect true market conditions and what sellers are actually willing to accept.",
    "replacement": "Our team reviews the motorcycle’s details, condition and history to explain a personal offer before you decide.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/best-ways-to-sell-my-motorbike-in-kent-quick-and-easy-tips/",
    "previous": "Have your V5 document ready to confirm the new owner’s identity and facilitate a smooth transfer of ownership. If you don’t have the original V5 document, apply for a duplicate through the DVLA. This ensures that all paperwork is in order, making the process hassle-free.",
    "replacement": "Check the V5C details before selling and follow the applicable DVLA sale-notification route. A replacement logbook can be requested through GOV.UK where appropriate. If a vehicle is sold without a logbook, the sale must be reported to DVLA by post.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/best-website-to-sell-motorcycle-for-cash-online/",
    "previous": "Perhaps the most enticing reason to choose Bike Buyer UK is the transparency in their pricing. Unlike other platforms that may surprise you with hidden fees, Bike Buyer UK ensures you receive the full agreed price with no unexpected deductions. You can rest easy knowing that the amount quoted is the amount you’ll get, making the entire process as smooth as a well-oiled engine.",
    "replacement": "Bike Buyer UK explains the personal offer before you decide. Give accurate details of the motorcycle’s condition, history and any faults, and ask the team to explain any proposed adjustment before agreeing to sell.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/",
    "previous": "This AJS Cadwell 125 came to us recently from Pagham, West Sussex showing higher mileage and a genuine overall condition. Like many people looking to sell a motorcycle locally, the owner wanted a professional buyer who could move quickly and handle everything properly. We agreed a fair trade price, arranged free collection and transferred payment before the bike was loaded for transport.",
    "replacement": "This AJS Cadwell 125 came to us from Pagham, West Sussex showing higher mileage and a genuine overall condition. Like many people looking to sell a motorcycle locally, the owner wanted a professional buyer who could move quickly and handle everything properly. We agreed a fair trade price, arranged free collection and transferred payment before the bike was loaded for transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/",
    "previous": "Free Nationwide AJS Motorcycle Collection",
    "replacement": "Free Mainland AJS Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/aprilia-sr-125-gt-scooter-purchased-in-barnet-london/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes across London, including this Aprilia SR 125 GT 125 collected recently from Barnet. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With average mileage and a tidy example overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes across London, including this Aprilia SR 125 GT collected from Barnet. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With average mileage and a tidy example overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-aprilia-scooter/",
        "text": "Aprilia"
      }
    ]
  },
  {
    "path": "/bike/aprilia-sr-125-gt-scooter-purchased-in-barnet-london/",
    "previous": "Free Nationwide Aprilia Scooter Collection",
    "replacement": "Free Mainland Aprilia Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/aprilia-sr-50-scooter-purchased-in-croydon-london/",
    "previous": "This clean example Aprilia SR 50 scooter was recently purchased from a seller in Croydon, London after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This clean example Aprilia SR 50 scooter was purchased from a seller in Croydon, London after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-aprilia-scooter/",
        "text": "Aprilia"
      }
    ]
  },
  {
    "path": "/bike/aprilia-sr-50-scooter-purchased-in-croydon-london/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/aprilia-sr-50-scooter-purchased-in-croydon-london/",
    "previous": "Free Nationwide Aprilia Scooter Collection",
    "replacement": "Free Mainland Aprilia Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/aprilia-sx-125-motorcycle-purchased-in-folkestone-kent/",
    "previous": "Another motorcycle purchased recently in Kent, this clean example Aprilia SX 125 motorcycle was collected from Folkestone following a straightforward valuation request online. The seller wanted to avoid dealing with timewasters and private enquiries, choosing Bike Buyer UK for a professional service, realistic trade valuation and free collection once agreed.",
    "replacement": "Another motorcycle purchased in Kent, this clean example Aprilia SX 125 motorcycle was collected from Folkestone following a straightforward valuation request online. The seller wanted to avoid dealing with timewasters and private enquiries, choosing Bike Buyer UK for a professional service, realistic trade valuation and free collection once agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-aprilia-motorcycle/",
        "text": "Aprilia"
      }
    ]
  },
  {
    "path": "/bike/aprilia-sx-125-motorcycle-purchased-in-folkestone-kent/",
    "previous": "Bike Buyer UK regularly purchases used Aprilia motorcycles across Kent, with many recent collections taking place in and around Folkestone. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Aprilia motorcycles across Kent, with many collections taking place in and around Folkestone. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-aprilia-motorcycle/",
        "text": "Aprilia"
      }
    ]
  },
  {
    "path": "/bike/aprilia-sx-125-motorcycle-purchased-in-folkestone-kent/",
    "previous": "Free Nationwide Aprilia Motorcycle Collection",
    "replacement": "Free Mainland Aprilia Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/aprilia-sx-125-motorcycle-purchased-in-richmond-london/",
    "previous": "We purchased this Aprilia SX 125 motorcycle recently in Richmond, London from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in well-used but looked after overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Aprilia SX 125 motorcycle in Richmond, London from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in well-used but looked after overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-aprilia-motorcycle/",
        "text": "Aprilia"
      }
    ]
  },
  {
    "path": "/bike/aprilia-sx-125-motorcycle-purchased-in-richmond-london/",
    "previous": "We regularly buy motorcycles and scooters across London, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across London, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/aprilia-sx-125-motorcycle-purchased-in-richmond-london/",
    "previous": "Free Nationwide Aprilia Motorcycle Collection",
    "replacement": "Free Mainland Aprilia Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/benelli-bn125-motorcycle-purchased-in-herne-bay-kent/",
    "previous": "This Benelli BN 125 motorcycle came to us recently from Herne Bay, Kent after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Benelli BN 125 motorcycle came to us from Herne Bay, Kent after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/benelli-bn125-motorcycle-purchased-in-herne-bay-kent/",
    "previous": "Bike Buyer UK regularly purchases used Benelli motorcycles across Kent, with many recent collections taking place in and around Herne Bay. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Benelli motorcycles across Kent, with many collections taking place in and around Herne Bay. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/benelli-bn125-motorcycle-purchased-in-herne-bay-kent/",
    "previous": "Free Nationwide Benelli Motorcycle Collection",
    "replacement": "Free Mainland Benelli Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400-gt-scooter-purchased-in-worthing-sussex/",
    "previous": "We Recently Purchased This BMW C 400 GT",
    "replacement": "We Purchased This BMW C 400 GT",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-scooter/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400-gt-scooter-purchased-in-worthing-sussex/",
    "previous": "This BMW C 400 GT 400 scooter was recently bought from a seller in Worthing, Sussex who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed average mileage and was presented in honest, tidy example condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "replacement": "This BMW C 400 GT scooter was bought from a seller in Worthing, Sussex who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed average mileage and was presented in honest, tidy example condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-scooter/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400-gt-scooter-purchased-in-worthing-sussex/",
    "previous": "Recently Purchased from a Seller in Worthing, Sussex",
    "replacement": "Purchased from a Seller in Worthing, Sussex",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400-gt-scooter-purchased-in-worthing-sussex/",
    "previous": "Free Nationwide BMW Scooter Collection",
    "replacement": "Free Mainland BMW Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Another Motorcycle Purchased in Farnham, Surrey",
    "replacement": "Another Scooter Purchased in Farnham, Surrey",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "This BMW C 400 GT 400 motorcycle came to us from Farnham, Surrey after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With average mileage and a clean example overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online during handover.",
    "replacement": "This BMW C 400 GT scooter came to us from Farnham, Surrey after the owner contacted Bike Buyer UK looking to sell their scooter quickly and securely. With average mileage and a clean example overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "purchase presentation",
      "DVLA facts",
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-scooter/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "The BMW C 400 GT has developed a loyal following thanks to its reputation for reliability, usability and practical and comfortable character on the road. As a maxi scooter motorcycle suited to commuting and longer urban rides, clean examples with sensible mileage continue to attract strong demand among both riders and motorcycle buyers alike.",
    "replacement": "The BMW C 400 GT has developed a loyal following thanks to its reputation for reliability, usability and practical and comfortable character on the road. As a maxi scooter scooter suited to commuting and longer urban rides, clean examples with sensible mileage continue to attract strong demand among both riders and scooter buyers alike.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-scooter/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "If you are looking to sell a BMW motorcycle in Farnham, Bike Buyer UK regularly buys used bikes and scooters throughout the wider Surrey area. We understand that many local sellers want a quick and professional alternative to private advertising, which is why we aim to keep the process simple from first valuation through to final collection and payment.",
    "replacement": "If you are looking to sell a BMW scooter in Farnham, Bike Buyer UK regularly buys used bikes and scooters throughout the wider Surrey area. We understand that many local sellers want a quick and professional alternative to private advertising, which is why we aim to keep the process simple from first valuation through to final collection and payment.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-scooter/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Selling Your motorcycle Made Simple",
    "replacement": "Selling Your scooter Made Simple",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Our experienced motorcycle buying team regularly purchases used bikes and scooters across Surrey, helping sellers complete straightforward sales without unnecessary hassle or delays. Every valuation is assessed individually using current market conditions, bike specification and overall condition. Once a price has been agreed for the motorcycle, we arrange free collection directly with the seller and complete payment before transport takes place.",
    "replacement": "Our experienced scooter buying team regularly purchases used bikes and scooters across Surrey, helping sellers complete straightforward sales without unnecessary hassle or delays. Every valuation is assessed individually using current market conditions, bike specification and overall condition. Once a price has been agreed for the scooter, we arrange free collection directly with the seller and complete payment before transport takes place.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "A Trusted Motorcycle Buying Service for Riders Across Surrey",
    "replacement": "A Trusted Scooter Buying Service for Riders Across Surrey",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Many motorcycle owners across Surrey contact Bike Buyer UK because they want a professional motorcycle buyer with genuine experience within the trade. As part of the Sell Your Motorbike Ltd buying group, we regularly purchase bikes across mainland England, Scotland and Wales, ranging from learner motorcycles and commuter scooters through to touring bikes and larger adventure models. Our aim is always to offer realistic market-based valuations, prompt collections and a straightforward process from start to finish.",
    "replacement": "Many scooter owners across Surrey contact Bike Buyer UK because they want a professional scooter buyer with genuine experience within the trade. As part of the Sell Your Motorbike Ltd buying group, we regularly purchase bikes across mainland England, Scotland and Wales, ranging from learner scooters and commuter scooters through to touring bikes and larger adventure models. Our aim is always to offer realistic market-based valuations, prompt collections and a straightforward process from start to finish.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Get a Realistic Motorcycle Trade Valuation",
    "replacement": "Get a Realistic Scooter Trade Valuation",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. If you are thinking about selling your motorcycle, request a free valuation today and speak with our experienced buying team.",
    "replacement": "Our team provides personal scooter valuations, free mainland collection and payment before loading. If you are thinking about selling your scooter, request a free valuation today and speak with our experienced buying team.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Selling Your BMW Motorcycle With Bike Buyer UK",
    "replacement": "Selling Your BMW Scooter With Bike Buyer UK",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Five easy steps to sell your BMW motorcycle",
    "replacement": "Five easy steps to sell your BMW scooter",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/selling-process/",
        "text": "Five easy steps to sell your BMW scooter"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "We buy BMW motorcycles in any condition",
    "replacement": "We buy BMW scooters in any condition",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/problem-bikes/",
        "text": "We buy BMW scooters in any condition"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "How do you pay for BMW motorcycles?",
    "replacement": "How do you pay for BMW scooters?",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/payment-and-collection/#howdoyoupay",
        "text": "How do you pay for BMW scooters?"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Free Nationwide BMW Motorcycle Collection",
    "replacement": "Free Mainland BMW Scooter Collection",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "We provide free mainland BMW motorcycle collection across mainland England, Scotland and Wales.",
    "replacement": "We provide free mainland BMW scooter collection across mainland England, Scotland and Wales.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/nationwide-motorcycle-scooter-collection/",
        "text": "free nationwide BMW scooter"
      }
    ]
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Whether your motorcycle is located at home, work, storage or another address, we’ll arrange collection at a time that suits you. There are no collection charges and no hidden fees.",
    "replacement": "Whether your scooter is located at home, work, storage or another address, we’ll arrange collection at a time that suits you. There are no collection charges and no hidden fees.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Sell Your BMW Motorcycle Today",
    "replacement": "Sell Your BMW Scooter Today",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "If you’re ready to sell your BMW motorcycle without delays or hassle:",
    "replacement": "If you’re ready to sell your BMW scooter without delays or hassle:",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Get your free BMW motorcycle valuation today.",
    "replacement": "Get your free BMW scooter valuation today.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/get-a-valuation/",
        "text": "free BMW scooter valuation"
      }
    ]
  },
  {
    "path": "/bike/bmw-g310r-motorcycle-purchased-in-sittingbourne-kent/",
    "previous": "This BMW G 310 R 310 motorcycle was another recent purchase completed in Sittingbourne, Kent, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in tidy example condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This BMW G 310 R motorcycle was another purchase completed in Sittingbourne, Kent, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in tidy example condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-motorcycle/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-g310r-motorcycle-purchased-in-sittingbourne-kent/",
    "previous": "Free Nationwide BMW Motorcycle Collection",
    "replacement": "Free Mainland BMW Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/",
    "previous": "We purchased this tidy low-mileage bike BMW R1200GS 1200 recently from Brighton as part of our ongoing motorcycle buying across Sussex. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this tidy low-mileage bike BMW R1200GS from Brighton as part of our ongoing motorcycle buying across Sussex. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-motorcycle/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/",
    "previous": "Free Nationwide BMW Motorcycle Collection",
    "replacement": "Free Mainland BMW Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-dartford-kent/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes throughout Kent, including this properly used and maintained BMW R1200RT 1200 collected recently from Dartford. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA transfer online during handover.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes throughout Kent, including this properly used and maintained BMW R1200RT collected from Dartford. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA sale notification online during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-motorcycle/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-dartford-kent/",
    "previous": "Bike Buyer UK regularly purchases used BMW motorcycles throughout Kent, including bikes collected recently from sellers based in Dartford. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "replacement": "Bike Buyer UK regularly purchases used BMW motorcycles throughout Kent, including bikes collected from sellers based in Dartford. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-motorcycle/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-dartford-kent/",
    "previous": "Free Nationwide BMW Motorcycle Collection",
    "replacement": "Free Mainland BMW Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-horley-surrey/",
    "previous": "We purchased this solid used example BMW R1200RT 1200 from a seller in Horley, Surrey who wanted a quick and straightforward alternative to a private sale. The bike showed higher mileage and was exactly the sort of example we regularly buy across the area. Once a valuation had been agreed, we arranged free collection directly with the owner, transferred payment by bank transfer before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "We purchased this solid used example BMW R1200RT from a seller in Horley, Surrey who wanted a quick and straightforward alternative to a private sale. The bike showed higher mileage and was exactly the sort of example we regularly buy across the area. Once a valuation had been agreed, we arranged free collection directly with the owner, transferred payment by bank transfer before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-motorcycle/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-horley-surrey/",
    "previous": "Free Nationwide BMW Motorcycle Collection",
    "replacement": "Free Mainland BMW Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-petersfield-hampshire/",
    "previous": "This BMW R1200RT 1200 motorcycle was another recent purchase completed in Petersfield, Hampshire, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in properly used and maintained condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This BMW R1200RT motorcycle was another purchase completed in Petersfield, Hampshire, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in properly used and maintained condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-motorcycle/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-petersfield-hampshire/",
    "previous": "We regularly buy motorcycles and scooters across Hampshire, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Hampshire, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-r1200rt-motorcycle-purchased-in-petersfield-hampshire/",
    "previous": "Free Nationwide BMW Motorcycle Collection",
    "replacement": "Free Mainland BMW Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/bmw-s1000r-motorcycle-purchased-in-virginia-water-surrey/",
    "previous": "This clean example BMW S1000R 1000 motorcycle was recently purchased from a seller in Virginia Water, Surrey after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This clean example BMW S1000R motorcycle was purchased from a seller in Virginia Water, Surrey after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bmw-motorcycle/",
        "text": "BMW"
      }
    ]
  },
  {
    "path": "/bike/bmw-s1000r-motorcycle-purchased-in-virginia-water-surrey/",
    "previous": "Free Nationwide BMW Motorcycle Collection",
    "replacement": "Free Mainland BMW Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/bsa-goldstar-650-motorcycle-purchased-in-tonbridge-kent/",
    "previous": "This tidy example BSA Gold Star 650 motorcycle was recently purchased from a seller in Tonbridge, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This tidy example BSA Gold Star 650 motorcycle was purchased from a seller in Tonbridge, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-bsa-motorcycle/",
        "text": "BSA"
      }
    ]
  },
  {
    "path": "/bike/bsa-goldstar-650-motorcycle-purchased-in-tonbridge-kent/",
    "previous": "Free Nationwide BSA Motorcycle Collection",
    "replacement": "Free Mainland BSA Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ccm-r30-motorcycle-purchased-in-camden-london/",
    "previous": "This CCM R30 650 motorcycle was recently purchased from a seller in Camden, London after they requested a fast online valuation. Bikes showing higher mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "replacement": "This CCM R30 650 motorcycle was purchased from a seller in Camden, London after they requested a fast online valuation. Bikes showing higher mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ccm-r30-motorcycle-purchased-in-camden-london/",
    "previous": "We regularly buy motorcycles and scooters across London, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across London, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ccm-r30-motorcycle-purchased-in-camden-london/",
    "previous": "Free Nationwide CCM Motorcycle Collection",
    "replacement": "Free Mainland CCM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ducati-monster-s2r-1000-motorcycle-purchased-in-brighton-sussex/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ducati-monster-s2r-1000-motorcycle-purchased-in-brighton-sussex/",
    "previous": "Free Nationwide Ducati Motorcycle Collection",
    "replacement": "Free Mainland Ducati Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ducati-scrambler-800-icon-motorcycle-purchased-in-waterlooville-hampshire/",
    "previous": "This clean example Ducati Scrambler 800 Icon 800 motorcycle was recently purchased from a seller in Waterlooville, Hampshire after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This clean example Ducati Scrambler 800 Icon motorcycle was purchased from a seller in Waterlooville, Hampshire after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ducati-motorcycle/",
        "text": "Ducati"
      }
    ]
  },
  {
    "path": "/bike/ducati-scrambler-800-icon-motorcycle-purchased-in-waterlooville-hampshire/",
    "previous": "Free Nationwide Ducati Motorcycle Collection",
    "replacement": "Free Mainland Ducati Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ducati-scrambler-800-motorcycle-purchased-in-whiteley-hampshire/",
    "previous": "Another recent purchase completed in Hampshire, this well-kept example Ducati Scrambler 800 motorcycle was collected from Whiteley after the seller contacted us looking to sell their bike quickly and professionally. Bikes like this are exactly the sort of motorcycles we buy every week across the South East. Once the valuation had been agreed, we arranged collection at a suitable time, transferred payment before loading and completed the DVLA V5 transfer online.",
    "replacement": "Another purchase completed in Hampshire, this well-kept example Ducati Scrambler 800 motorcycle was collected from Whiteley after the seller contacted us looking to sell their bike quickly and professionally. Bikes like this are exactly the sort of motorcycles we buy every week across the South East. Once the valuation had been agreed, we arranged collection at a suitable time, transferred payment before loading and completed the DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ducati-motorcycle/",
        "text": "Ducati"
      }
    ]
  },
  {
    "path": "/bike/ducati-scrambler-800-motorcycle-purchased-in-whiteley-hampshire/",
    "previous": "Free Nationwide Ducati Motorcycle Collection",
    "replacement": "Free Mainland Ducati Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ducati-supersport-950-motorcycle-purchased-in-hastings-sussex/",
    "previous": "This Ducati Supersport 950 motorcycle came to us recently from Hastings, Sussex after the owner requested a fast motorcycle valuation online. The bike had higher mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Ducati Supersport 950 motorcycle came to us from Hastings, Sussex after the owner requested a fast motorcycle valuation online. The bike had higher mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ducati-motorcycle/",
        "text": "Ducati"
      }
    ]
  },
  {
    "path": "/bike/ducati-supersport-950-motorcycle-purchased-in-hastings-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the DVLA paperwork online during handover.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the applicable DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ducati-supersport-950-motorcycle-purchased-in-hastings-sussex/",
    "previous": "Free Nationwide Ducati Motorcycle Collection",
    "replacement": "Free Mainland Ducati Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/fantic-caballero-scrambler-125-motorcycle-purchased-in-maidstone-kent/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this good usable condition Fantic Caballero Scrambler 125 was collected from Maidstone after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this good usable condition Fantic Caballero Scrambler 125 was collected from Maidstone after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/fantic-caballero-scrambler-125-motorcycle-purchased-in-maidstone-kent/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/fantic-caballero-scrambler-125-motorcycle-purchased-in-maidstone-kent/",
    "previous": "Free Nationwide Fantic Motorcycle Collection",
    "replacement": "Free Mainland Fantic Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/harley-davidson-883-sportster-iron-motorcycle-purchased-in-harrow-london/",
    "previous": "We recently collected this clean example Harley-Davidson 883 Sportster Iron 883 motorcycle from a seller in Harrow who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "replacement": "We collected this clean example Harley-Davidson 883 Sportster Iron motorcycle from a seller in Harrow who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-harley-davidson-motorcycle/",
        "text": "Harley-Davidson"
      }
    ]
  },
  {
    "path": "/bike/harley-davidson-883-sportster-iron-motorcycle-purchased-in-harrow-london/",
    "previous": "Free Nationwide Harley-Davidson Motorcycle Collection",
    "replacement": "Free Mainland Harley-Davidson Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/harley-davidson-dyna-fat-bob-motorcycle-purchased-in-gosport-hampshire/",
    "previous": "This Harley-Davidson Dyna Fat Bob 1745 motorcycle came to us from Gosport, Hampshire after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With higher mileage and a properly used and maintained overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Harley-Davidson Dyna Fat Bob 1745 motorcycle came to us from Gosport, Hampshire after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With higher mileage and a properly used and maintained overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-harley-davidson-motorcycle/",
        "text": "Harley-Davidson"
      }
    ]
  },
  {
    "path": "/bike/harley-davidson-dyna-fat-bob-motorcycle-purchased-in-gosport-hampshire/",
    "previous": "Free Nationwide Harley-Davidson Motorcycle Collection",
    "replacement": "Free Mainland Harley-Davidson Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/harley-davidson-street-750-motorcycle-purchased-in-crawley-sussex/",
    "previous": "This Harley-Davidson Street 750 motorcycle was recently bought from a seller in Crawley, Sussex who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed higher mileage and was presented in properly used and maintained condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "replacement": "This Harley-Davidson Street 750 motorcycle was bought from a seller in Crawley, Sussex who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed higher mileage and was presented in properly used and maintained condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-harley-davidson-motorcycle/",
        "text": "Harley-Davidson"
      }
    ]
  },
  {
    "path": "/bike/harley-davidson-street-750-motorcycle-purchased-in-crawley-sussex/",
    "previous": "Free Nationwide Harley-Davidson Motorcycle Collection",
    "replacement": "Free Mainland Harley-Davidson Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-adv-350-scooter-purchased-in-fleet-hampshire/",
    "previous": "This Honda ADV 350 scooter was another recent purchase completed in Fleet, Hampshire, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in properly used touring bike condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Honda ADV 350 scooter was another purchase completed in Fleet, Hampshire, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in properly used touring bike condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-adv-350-scooter-purchased-in-fleet-hampshire/",
    "previous": "Bike Buyer UK regularly purchases used Honda motorcycles throughout Hampshire, including bikes collected recently from sellers based in Fleet. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "replacement": "Bike Buyer UK regularly purchases used Honda motorcycles throughout Hampshire, including bikes collected from sellers based in Fleet. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-adv-350-scooter-purchased-in-fleet-hampshire/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/",
    "previous": "We purchased this honest used example Honda CB1000R 1000 recently from Guildford as part of our ongoing motorcycle buying across Surrey. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this honest used example Honda CB1000R from Guildford as part of our ongoing motorcycle buying across Surrey. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/",
    "previous": "Bike Buyer UK regularly purchases used Honda motorcycles throughout Surrey, including bikes collected recently from sellers based in Guildford. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "replacement": "Bike Buyer UK regularly purchases used Honda motorcycles throughout Surrey, including bikes collected from sellers based in Guildford. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-egham-surrey/",
    "previous": "This Honda CB125F 125 motorcycle was recently purchased from a seller in Egham, Surrey after they requested a fast online valuation. Bikes showing higher mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "replacement": "This Honda CB125F motorcycle was purchased from a seller in Egham, Surrey after they requested a fast online valuation. Bikes showing higher mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-egham-surrey/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-egham-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-romford-london/",
    "previous": "We purchased this honest, tidy example Honda CB125F 125 recently from Romford as part of our ongoing motorcycle buying across London. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this honest, tidy example Honda CB125F from Romford as part of our ongoing motorcycle buying across London. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-romford-london/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-romford-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-totton-hampshire/",
    "previous": "The owner of this well-used but looked after Honda CB125F 125 in Totton wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed higher mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online during collection.",
    "replacement": "The owner of this well-used but looked after Honda CB125F in Totton wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed higher mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA sale notification during collection.",
    "occurrences": 1,
    "categories": [
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-walthamstow-london/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes across London, including this Honda CB125F 125 collected recently from Walthamstow. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With average mileage and a well-kept bike overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes across London, including this Honda CB125F collected from Walthamstow. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With average mileage and a well-kept bike overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-walthamstow-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-feltham-london/",
    "previous": "This Honda CB125R 125 motorcycle was recently purchased in Feltham, London from a local seller looking for a reliable motorcycle buyer they could trust. The bike had average mileage for its type and was presented in good usable condition condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Honda CB125R motorcycle was purchased in Feltham, London from a local seller looking for a reliable motorcycle buyer they could trust. The bike had average mileage for its type and was presented in good usable condition condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-feltham-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/",
    "previous": "We purchased this tidy for the mileage Honda CB125R 125 recently from Havant as part of our ongoing motorcycle buying across Hampshire. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this tidy for the mileage Honda CB125R from Havant as part of our ongoing motorcycle buying across Hampshire. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/",
    "previous": "We regularly buy motorcycles and scooters across Hampshire, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Hampshire, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-lee-on-the-solent-hampshire/",
    "previous": "The owner of this well-used but looked after Honda CB125R 125 in Lee-on-the-Solent wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed higher mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online during collection.",
    "replacement": "The owner of this well-used but looked after Honda CB125R in Lee-on-the-Solent wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed higher mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA sale notification during collection.",
    "occurrences": 1,
    "categories": [
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-lee-on-the-solent-hampshire/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-lee-on-the-solent-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-woking-surrey/",
    "previous": "This Honda CB125R 125 motorcycle was recently bought from a seller in Woking, Surrey who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed higher mileage and was presented in well-used but looked after condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "replacement": "This Honda CB125R motorcycle was bought from a seller in Woking, Surrey who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed higher mileage and was presented in well-used but looked after condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-woking-surrey/",
    "previous": "We regularly purchase used Honda motorcycles throughout Surrey, including bikes collected recently from sellers based in Woking. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "replacement": "We regularly purchase used Honda motorcycles throughout Surrey, including bikes collected from sellers based in Woking. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb125r-motorcycle-purchased-in-woking-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-andover-hampshire/",
    "previous": "We purchased this clean example Honda CB500F 500 recently from Andover as part of our ongoing motorcycle buying across Hampshire. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this clean example Honda CB500F from Andover as part of our ongoing motorcycle buying across Hampshire. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-andover-hampshire/",
    "previous": "This Honda CB500F 500 motorcycle had covered 9354 miles at the time we purchased it and remained in clean example condition overall. As a naked model with a reputation for being usable and responsive, it continues to attract riders looking for something suitable for everyday riding and weekend use without sacrificing everyday usability.",
    "replacement": "This Honda CB500F motorcycle had covered 9354 miles at the time we purchased it and remained in clean example condition overall. As a naked model with a reputation for being usable and responsive, it continues to attract riders looking for something suitable for everyday riding and weekend use without sacrificing everyday usability.",
    "occurrences": 1,
    "categories": [
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-andover-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-cobham-surrey/",
    "previous": "Another clean example purchased recently in Surrey, this good usable condition Honda CB500F 500 motorcycle was collected from Cobham after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "replacement": "Another clean example purchased in Surrey, this good usable condition Honda CB500F motorcycle was collected from Cobham after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-cobham-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-rustington-sussex/",
    "previous": "This Honda CB500F 500 motorcycle came to us recently from Rustington after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With higher mileage and a tidy for the mileage overall condition, it was a strong example of a model we regularly purchase across Sussex. Sellers looking to sell their motorcycle in Rustington often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Honda CB500F motorcycle came to us from Rustington after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With higher mileage and a tidy for the mileage overall condition, it was a strong example of a model we regularly purchase across Sussex. Sellers looking to sell their motorcycle in Rustington often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-rustington-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the DVLA paperwork online during handover.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the applicable DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-rustington-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-ealing-london/",
    "previous": "We purchased this good usable bike Honda CB500X 500 recently from Ealing as part of our ongoing motorcycle buying across London. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this good usable bike Honda CB500X from Ealing as part of our ongoing motorcycle buying across London. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-ealing-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-eastleigh-hampshire/",
    "previous": "This Honda CB500X 500 motorcycle was recently purchased from a seller in Eastleigh, Hampshire showing higher mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "replacement": "This Honda CB500X motorcycle was purchased from a seller in Eastleigh, Hampshire showing higher mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-eastleigh-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-folkestone-kent/",
    "previous": "We recently bought this higher-mileage but well-kept Honda CB500X 500 from a seller in Folkestone who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this higher-mileage but well-kept Honda CB500X from a seller in Folkestone who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-folkestone-kent/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-harrow-london/",
    "previous": "We recently collected this honest higher-mileage example Honda CB500X 500 motorcycle from a seller in Harrow who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "replacement": "We collected this honest higher-mileage example Honda CB500X motorcycle from a seller in Harrow who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-harrow-london/",
    "previous": "Bike Buyer UK regularly purchases used Honda motorcycles across London, with many recent collections taking place in and around Harrow. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Honda motorcycles across London, with many collections taking place in and around Harrow. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-harrow-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-herne-bay-kent/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this properly used touring bike Honda CB500X 500 was collected from Herne Bay after the owner requested a motorcycle valuation online. The bike showed higher mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this properly used touring bike Honda CB500X was collected from Herne Bay after the owner requested a motorcycle valuation online. The bike showed higher mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-herne-bay-kent/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-uckfield-sussex/",
    "previous": "We recently bought this good usable bike Honda CB500X 500 from a seller in Uckfield who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Sussex. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this good usable bike Honda CB500X from a seller in Uckfield who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Sussex. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-uckfield-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the DVLA paperwork online during handover.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the applicable DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-uckfield-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb600-motorcycle-purchased-in-reigate-surrey/",
    "previous": "This honest, tidy example Honda CB600 600 motorcycle was recently purchased from a seller in Reigate, Surrey, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This honest, tidy example Honda CB600 motorcycle was purchased from a seller in Reigate, Surrey, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb600-motorcycle-purchased-in-reigate-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb650r-motorcycle-purchased-in-bognor-regis-sussex/",
    "previous": "This Honda CB650R 650 came to us recently from Bognor Regis, Sussex after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "replacement": "This Honda CB650R came to us from Bognor Regis, Sussex after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb650r-motorcycle-purchased-in-bognor-regis-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb750-hornet-motorcycle-purchased-in-lymington-hampshire/",
    "previous": "We purchased this well-kept bike Honda CB750 Hornet 750 from a seller in Lymington, Hampshire who wanted a quick and straightforward alternative to a private sale. The bike showed average mileage and was exactly the sort of example we regularly buy across the area. Once a valuation had been agreed, we arranged free collection directly with the owner, transferred payment by bank transfer before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "We purchased this well-kept bike Honda CB750 Hornet from a seller in Lymington, Hampshire who wanted a quick and straightforward alternative to a private sale. The bike showed average mileage and was exactly the sort of example we regularly buy across the area. Once a valuation had been agreed, we arranged free collection directly with the owner, transferred payment by bank transfer before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cb750-hornet-motorcycle-purchased-in-lymington-hampshire/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cb750-hornet-motorcycle-purchased-in-lymington-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbf-125-motorcycle-purchased-in-canterbury-kent/",
    "previous": "This tidy for the mileage Honda CBF 125 motorcycle was recently purchased from a seller in Canterbury, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed higher mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This tidy for the mileage Honda CBF 125 motorcycle was purchased from a seller in Canterbury, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed higher mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbf-125-motorcycle-purchased-in-canterbury-kent/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbf-125-motorcycle-purchased-in-woking-surrey/",
    "previous": "This Honda CBF 125 came to us recently from Woking, Surrey after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "replacement": "This Honda CBF 125 came to us from Woking, Surrey after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbf-125-motorcycle-purchased-in-woking-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbf125-motorcycle-purchased-in-bognor-regis-sussex/",
    "previous": "This Honda CBF 125 came to us recently from Bognor Regis, Sussex after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "replacement": "This Honda CBF 125 came to us from Bognor Regis, Sussex after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbf125-motorcycle-purchased-in-bognor-regis-sussex/",
    "previous": "We regularly buy motorcycles and scooters across Sussex, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Sussex, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbf125-motorcycle-purchased-in-bognor-regis-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr-125-motorcycle-purchased-in-ringwood-hampshire/",
    "previous": "Recently Purchased Honda CBR 125",
    "replacement": "Purchased Honda CBR 125",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr-125-motorcycle-purchased-in-ringwood-hampshire/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes throughout Hampshire, including this tidy example Honda CBR 125 collected recently from Ringwood. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA transfer online during handover.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes throughout Hampshire, including this tidy example Honda CBR 125 collected from Ringwood. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA sale notification online during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr-125-motorcycle-purchased-in-ringwood-hampshire/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the DVLA paperwork online during handover.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the applicable DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr-125-motorcycle-purchased-in-ringwood-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr-125-motorcycle-purchased-in-southampton-hampshire/",
    "previous": "We purchased this Honda CBR 125 motorcycle recently in Southampton, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in tidy example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Honda CBR 125 motorcycle in Southampton, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in tidy example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr-125-motorcycle-purchased-in-southampton-hampshire/",
    "previous": "Another Motorcycle Recently Purchased in Southampton",
    "replacement": "Another Motorcycle Purchased in Southampton",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr-125-motorcycle-purchased-in-southampton-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-folkestone-kent/",
    "previous": "We recently bought this honest used example Honda CBR1000RR 1000 from a seller in Folkestone who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this honest used example Honda CBR1000RR from a seller in Folkestone who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-folkestone-kent/",
    "previous": "Recently Purchased from a Motorcycle Seller in Kent",
    "replacement": "Purchased from a Motorcycle Seller in Kent",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-folkestone-kent/",
    "previous": "Bike Buyer UK regularly purchases motorcycles and scooters from sellers throughout Kent, using fully equipped vans fitted with proper loading ramps, wheel chocks and motorcycle restraints to ensure safe transport. Once a valuation has been agreed for the motorcycle, payment is transferred securely before loading and the DVLA ownership transfer is completed online during collection.",
    "replacement": "Bike Buyer UK regularly purchases motorcycles and scooters from sellers throughout Kent, using fully equipped vans fitted with proper loading ramps, wheel chocks and motorcycle restraints to ensure safe transport. Once a valuation has been agreed for the motorcycle, payment is transferred securely before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-folkestone-kent/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-ilford-london/",
    "previous": "Another recent purchase completed in Ilford, this good usable condition Honda CBR1000RR 1000 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "replacement": "Another purchase completed in Ilford, this good usable condition Honda CBR1000RR was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-ilford-london/",
    "previous": "Recently Purchased from a Motorcycle Seller in London",
    "replacement": "Purchased from a Motorcycle Seller in London",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-ilford-london/",
    "previous": "Bike Buyer UK regularly purchases used Honda motorcycles across London, with many recent collections taking place in and around Ilford. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Honda motorcycles across London, with many collections taking place in and around Ilford. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-ilford-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr1100-blackbird-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "This Honda CBR1100 Blackbird 1100 motorcycle came to us recently from Eastbourne after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With higher mileage and a good usable bike overall condition, it was a strong example of a model we regularly purchase across Sussex. Sellers looking to sell their motorcycle in Eastbourne often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Honda CBR1100 Blackbird motorcycle came to us from Eastbourne after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With higher mileage and a good usable bike overall condition, it was a strong example of a model we regularly purchase across Sussex. Sellers looking to sell their motorcycle in Eastbourne often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr1100-blackbird-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "Another Motorcycle Recently Purchased in Eastbourne",
    "replacement": "Another Motorcycle Purchased in Eastbourne",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr1100-blackbird-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "We regularly purchase used Honda motorcycles throughout Sussex, including bikes collected recently from sellers based in Eastbourne. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "replacement": "We regularly purchase used Honda motorcycles throughout Sussex, including bikes collected from sellers based in Eastbourne. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr1100-blackbird-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "We regularly buy motorcycles and scooters across Sussex, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Sussex, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr1100-blackbird-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-havant-hampshire/",
    "previous": "This Honda CBR600RR 600 motorcycle was another recent purchase completed in Havant, Hampshire, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in good usable bike condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Honda CBR600RR motorcycle was another purchase completed in Havant, Hampshire, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in good usable bike condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-havant-hampshire/",
    "previous": "This Honda CBR600RR 600 motorcycle represented a strong example of a well cared for sportsbike bike, showing 28462 miles when we collected it from the seller. Riders searching for something focused and sporty and suitable for weekend riding and sporty road use continue to keep models like this in healthy demand throughout the used bike market.",
    "replacement": "This Honda CBR600RR motorcycle represented a strong example of a well cared for sportsbike bike, showing 28462 miles when we collected it from the seller. Riders searching for something focused and sporty and suitable for weekend riding and sporty road use continue to keep models like this in healthy demand throughout the used bike market.",
    "occurrences": 1,
    "categories": [
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-havant-hampshire/",
    "previous": "Another Motorcycle Recently Purchased in Havant",
    "replacement": "Another Motorcycle Purchased in Havant",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-havant-hampshire/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-havant-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-islington-london/",
    "previous": "Another motorcycle purchased recently in London, this tidy example Honda CBR600RR 600 motorcycle was collected from Islington following a straightforward valuation request online. The seller wanted to avoid dealing with timewasters and private enquiries, choosing Bike Buyer UK for a professional service, realistic trade valuation and free collection once agreed.",
    "replacement": "Another motorcycle purchased in London, this tidy example Honda CBR600RR motorcycle was collected from Islington following a straightforward valuation request online. The seller wanted to avoid dealing with timewasters and private enquiries, choosing Bike Buyer UK for a professional service, realistic trade valuation and free collection once agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-islington-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-southall-london/",
    "previous": "This honest, tidy example Honda CBR600RR 600 motorcycle was recently purchased from a seller in Southall, London, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This honest, tidy example Honda CBR600RR motorcycle was purchased from a seller in Southall, London, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-southall-london/",
    "previous": "Bike Buyer UK purchases used Honda motorcycles throughout London every week, including bikes collected recently from owners based in Southall. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "replacement": "Bike Buyer UK purchases used Honda motorcycles throughout London every week, including bikes collected from owners based in Southall. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cbr600rr-motorcycle-purchased-in-southall-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cmx-500-rebel-motorcycle-purchased-in-dartford-kent/",
    "previous": "This Honda CMX 500 Rebel 500 motorcycle was another recent purchase completed in Dartford, Kent, where we regularly buy motorcycles and scooters from local sellers. The bike had low mileage for its type and was presented in well-kept example condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Honda CMX 500 Rebel motorcycle was another purchase completed in Dartford, Kent, where we regularly buy motorcycles and scooters from local sellers. The bike had low mileage for its type and was presented in well-kept example condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cmx-500-rebel-motorcycle-purchased-in-dartford-kent/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-cmx-500-rebel-motorcycle-purchased-in-haslemere-surrey/",
    "previous": "We purchased this Honda CMX 500 Rebel 500 motorcycle recently in Haslemere, Surrey from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in well-used but looked after overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Honda CMX 500 Rebel motorcycle in Haslemere, Surrey from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in well-used but looked after overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-cmx-500-rebel-motorcycle-purchased-in-haslemere-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-crf-300l-motorcycle-purchased-in-waterlooville-hampshire/",
    "previous": "We recently collected this tidy example Honda CRF 300L 300 motorcycle from a seller in Waterlooville who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "replacement": "We collected this tidy example Honda CRF 300L motorcycle from a seller in Waterlooville who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-crf-300l-motorcycle-purchased-in-waterlooville-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-crf1000-africa-twin-motorcycle-purchased-in-littlehampton-sussex/",
    "previous": "We recently bought this honest, tidy example Honda CRF1000 Africa Twin 1000 from a seller in Littlehampton who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with average mileage and genuine history remain in strong demand and we are always interested in similar examples across Sussex. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this honest, tidy example Honda CRF1000 Africa Twin from a seller in Littlehampton who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with average mileage and genuine history remain in strong demand and we are always interested in similar examples across Sussex. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-crf1000-africa-twin-motorcycle-purchased-in-littlehampton-sussex/",
    "previous": "This Honda CRF1000 Africa Twin 1000 motorcycle had covered 11003 miles at the time we purchased it and remained in honest, tidy example condition overall. As a adventure model with a reputation for being practical and capable, it continues to attract riders looking for something suitable for touring and everyday riding without sacrificing everyday usability.",
    "replacement": "This Honda CRF1000 Africa Twin motorcycle had covered 11003 miles at the time we purchased it and remained in honest, tidy example condition overall. As a adventure model with a reputation for being practical and capable, it continues to attract riders looking for something suitable for touring and everyday riding without sacrificing everyday usability.",
    "occurrences": 1,
    "categories": [
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-crf1000-africa-twin-motorcycle-purchased-in-littlehampton-sussex/",
    "previous": "Bike Buyer UK regularly purchases used Honda motorcycles across Sussex, with many recent collections taking place in and around Littlehampton. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Honda motorcycles across Sussex, with many collections taking place in and around Littlehampton. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-crf1000-africa-twin-motorcycle-purchased-in-littlehampton-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-crf1100-africa-twin-motorcycle-purchased-in-lancing-sussex/",
    "previous": "Bike Buyer UK Recently Purchased This Honda CRF1100 Africa Twin",
    "replacement": "Bike Buyer UK Purchased This Honda CRF1100 Africa Twin",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-crf1100-africa-twin-motorcycle-purchased-in-lancing-sussex/",
    "previous": "This Honda CRF1100 Africa Twin 1100 motorcycle was recently purchased in Lancing, Sussex with higher mileage and a well-kept overall condition. The seller was looking for a professional motorcycle buyer offering a fair trade valuation without the hassle of advertising the bike privately. At Bike Buyer UK we regularly buy motorcycles and scooters across the area, arranging free collection after purchase agreement and completing payment before the bike leaves the seller.",
    "replacement": "This Honda CRF1100 Africa Twin motorcycle was purchased in Lancing, Sussex with higher mileage and a well-kept overall condition. The seller was looking for a professional motorcycle buyer offering a fair trade valuation without the hassle of advertising the bike privately. At Bike Buyer UK we regularly buy motorcycles and scooters across the area, arranging free collection after purchase agreement and completing payment before the bike leaves the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-crf1100-africa-twin-motorcycle-purchased-in-lancing-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-forza-750-scooter-purchased-in-croydon-london/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-gl1800-goldwing-motorcycle-purchased-in-alton-hampshire/",
    "previous": "We purchased this Honda GL1800 Goldwing 1800 motorcycle recently in Alton, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in well-kept long-distance bike overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Honda GL1800 Goldwing motorcycle in Alton, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in well-kept long-distance bike overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-gl1800-goldwing-motorcycle-purchased-in-alton-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-glr-125-motorcycle-purchased-in-aylesford-kent/",
    "previous": "This Honda GLR 125 motorcycle was another recent purchase completed in Aylesford, Kent, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in tidy example condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Honda GLR 125 motorcycle was another purchase completed in Aylesford, Kent, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in tidy example condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-glr-125-motorcycle-purchased-in-aylesford-kent/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-glr-125-motorcycle-purchased-in-tonbridge-kent/",
    "previous": "Another motorcycle purchased recently in Kent, this clean example Honda GLR 125 motorcycle was collected from Tonbridge following a straightforward valuation request online. The seller wanted to avoid dealing with timewasters and private enquiries, choosing Bike Buyer UK for a professional service, realistic trade valuation and free collection once agreed.",
    "replacement": "Another motorcycle purchased in Kent, this clean example Honda GLR 125 motorcycle was collected from Tonbridge following a straightforward valuation request online. The seller wanted to avoid dealing with timewasters and private enquiries, choosing Bike Buyer UK for a professional service, realistic trade valuation and free collection once agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-glr-125-motorcycle-purchased-in-tonbridge-kent/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-msx-125-grom-motorcycle-purchased-in-romford-london/",
    "previous": "This very clean example Honda MSX 125 Grom 125 motorcycle was another recent purchase completed by Bike Buyer UK in Romford, London. Sellers across the area regularly contact us when they want a trusted motorcycle buyer offering competitive trade prices without the hassle of private sales. Once the valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA paperwork online.",
    "replacement": "This very clean example Honda MSX 125 Grom motorcycle was another purchase completed by Bike Buyer UK in Romford, London. Sellers across the area regularly contact us when they want a trusted motorcycle buyer offering competitive trade prices without the hassle of private sales. Once the valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA paperwork online.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-msx-125-grom-motorcycle-purchased-in-romford-london/",
    "previous": "Another Motorcycle Recently Purchased in Romford",
    "replacement": "Another Motorcycle Purchased in Romford",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-msx-125-grom-motorcycle-purchased-in-romford-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-msx-125-motorcycle-purchased-in-cobham-surrey/",
    "previous": "Bike Buyer UK Recently Purchased This Honda MSX 125",
    "replacement": "Bike Buyer UK Purchased This Honda MSX 125",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-msx-125-motorcycle-purchased-in-cobham-surrey/",
    "previous": "This Honda MSX 125 motorcycle was recently purchased from a seller in Cobham, Surrey after they requested a fast online valuation. Bikes showing higher mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "replacement": "This Honda MSX 125 motorcycle was purchased from a seller in Cobham, Surrey after they requested a fast online valuation. Bikes showing higher mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-msx-125-motorcycle-purchased-in-cobham-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-msx-125-motorcycle-purchased-in-hythe-hampshire-hampshire/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes throughout Hampshire, including this good usable condition Honda MSX 125 collected recently from Hythe (Hampshire). The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA transfer online during handover.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes throughout Hampshire, including this good usable condition Honda MSX 125 collected from Hythe (Hampshire). The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA sale notification online during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-msx-125-motorcycle-purchased-in-hythe-hampshire-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-nc750s-motorcycle-purchased-in-horsham-sussex/",
    "previous": "We recently bought this properly used touring bike Honda NC750S 750 from a seller in Horsham who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Sussex. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this properly used touring bike Honda NC750S from a seller in Horsham who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Sussex. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-nc750s-motorcycle-purchased-in-horsham-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-nc750x-dct-motorcycle-purchased-in-sunbury-on-thames-surrey/",
    "previous": "This tidy for the mileage Honda NC750X DCT 750 motorcycle was another recent purchase completed by Bike Buyer UK in Sunbury-on-Thames, Surrey. Sellers across the area regularly contact us when they want a trusted motorcycle buyer offering competitive trade prices without the hassle of private sales. Once the valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA paperwork online.",
    "replacement": "This tidy for the mileage Honda NC750X DCT motorcycle was another purchase completed by Bike Buyer UK in Sunbury-on-Thames, Surrey. Sellers across the area regularly contact us when they want a trusted motorcycle buyer offering competitive trade prices without the hassle of private sales. Once the valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA paperwork online.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-nc750x-dct-motorcycle-purchased-in-sunbury-on-thames-surrey/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-nc750x-dct-motorcycle-purchased-in-sunbury-on-thames-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-nc750x-dct-motorcycle-purchased-in-worthing-sussex/",
    "previous": "Bike Buyer UK Recently Purchased This Honda NC750X DCT",
    "replacement": "Bike Buyer UK Purchased This Honda NC750X DCT",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-nc750x-dct-motorcycle-purchased-in-worthing-sussex/",
    "previous": "This well-kept long-distance bike Honda NC750X DCT 750 motorcycle was recently purchased from a seller in Worthing, Sussex after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed low mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This well-kept long-distance bike Honda NC750X DCT motorcycle was purchased from a seller in Worthing, Sussex after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed low mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-nc750x-dct-motorcycle-purchased-in-worthing-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-nc750x-motorcycle-purchased-in-dover-kent/",
    "previous": "This Honda NC750X 750 motorcycle was another recent purchase completed in Dover, Kent, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in tidy for the mileage condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Honda NC750X motorcycle was another purchase completed in Dover, Kent, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in tidy for the mileage condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-nc750x-motorcycle-purchased-in-dover-kent/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-nss125-forza-scooter-purchased-in-banstead-surrey/",
    "previous": "This Honda NSS125 Forza 125 scooter came to us recently from Banstead, Surrey following a quick online valuation request. Bikes showing low mileage and genuine condition continue to attract strong interest, especially when sellers are looking for a professional motorcycle buyer offering competitive trade prices and free collection once a deal has been agreed.",
    "replacement": "This Honda NSS125 Forza scooter came to us from Banstead, Surrey following a quick online valuation request. Bikes showing low mileage and genuine condition continue to attract strong interest, especially when sellers are looking for a professional motorcycle buyer offering competitive trade prices and free collection once a deal has been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-nss125-forza-scooter-purchased-in-banstead-surrey/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-pcx-125-scooter-purchased-in-snodland-kent/",
    "previous": "This clean commuter scooter Honda PCX 125 scooter was recently purchased from a seller in Snodland, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This clean commuter scooter Honda PCX 125 scooter was purchased from a seller in Snodland, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-pcx-125-scooter-purchased-in-snodland-kent/",
    "previous": "Bike Buyer UK regularly purchases used Honda motorcycles across Kent, with many recent collections taking place in and around Snodland. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Honda motorcycles across Kent, with many collections taking place in and around Snodland. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-pcx-125-scooter-purchased-in-snodland-kent/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-rvf-400-motorcycle-purchased-in-rye-sussex/",
    "previous": "The owner of this well-kept bike Honda RVF 400 in Rye wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed average mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online during collection.",
    "replacement": "The owner of this well-kept bike Honda RVF 400 in Rye wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed average mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA sale notification during collection.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-rvf-400-motorcycle-purchased-in-rye-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-rvf-400-motorcycle-purchased-in-rye-sussex/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-sh-125-scooter-purchased-in-eastbourne-sussex/",
    "previous": "We purchased this Honda SH 125 scooter recently in Eastbourne, Sussex from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in good usable condition overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Honda SH 125 scooter in Eastbourne, Sussex from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in good usable condition overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-sh-125-scooter-purchased-in-eastbourne-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-sh-125-scooter-purchased-in-eastbourne-sussex/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-sh300-scooter-purchased-in-herne-bay-kent/",
    "previous": "This Honda SH300 300 scooter came to us recently from Herne Bay, Kent after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Honda SH300 scooter came to us from Herne Bay, Kent after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-sh300-scooter-purchased-in-herne-bay-kent/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-sh300-scooter-purchased-in-herne-bay-kent/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-vfr-800-motorcycle-purchased-in-haslemere-surrey/",
    "previous": "Another recent purchase completed in Haslemere, this honest used example Honda VFR 800 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "replacement": "Another purchase completed in Haslemere, this honest used example Honda VFR 800 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-vfr-800-motorcycle-purchased-in-haslemere-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-vfr800-motorcycle-purchased-in-farnham-surrey/",
    "previous": "This Honda VFR 800 motorcycle came to us recently from Farnham after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a honest, tidy example overall condition, it was a strong example of a model we regularly purchase across Surrey. Sellers looking to sell their motorcycle in Farnham often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Honda VFR 800 motorcycle came to us from Farnham after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a honest, tidy example overall condition, it was a strong example of a model we regularly purchase across Surrey. Sellers looking to sell their motorcycle in Farnham often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-vfr800-motorcycle-purchased-in-farnham-surrey/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-vtx-1800-motorcycle-purchased-in-bromley-london/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes across London, including this Honda VTX 1800 collected recently from Bromley. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With average mileage and a honest, tidy example overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes across London, including this Honda VTX 1800 collected from Bromley. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With average mileage and a honest, tidy example overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-vtx-1800-motorcycle-purchased-in-bromley-london/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-x-adv-750-scooter-purchased-in-peacehaven-sussex/",
    "previous": "Recently Purchased Honda X-ADV 750",
    "replacement": "Purchased Honda X-ADV 750",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-x-adv-750-scooter-purchased-in-peacehaven-sussex/",
    "previous": "We recently bought this properly used and maintained Honda X-ADV 750 from a seller in Peacehaven who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Sussex. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this properly used and maintained Honda X-ADV 750 from a seller in Peacehaven who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Sussex. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-x-adv-750-scooter-purchased-in-peacehaven-sussex/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-x-adv-750-scooter-purchased-in-wood-green-london/",
    "previous": "This Honda X-ADV 750 came to us recently from Wood Green, London showing higher mileage and a genuine overall condition. Like many people looking to sell a motorcycle locally, the owner wanted a professional buyer who could move quickly and handle everything properly. We agreed a fair trade price, arranged free collection and transferred payment before the bike was loaded for transport.",
    "replacement": "This Honda X-ADV 750 came to us from Wood Green, London showing higher mileage and a genuine overall condition. Like many people looking to sell a motorcycle locally, the owner wanted a professional buyer who could move quickly and handle everything properly. We agreed a fair trade price, arranged free collection and transferred payment before the bike was loaded for transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-scooter/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-x-adv-750-scooter-purchased-in-wood-green-london/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/honda-z-125-monkey-motorcycle-purchased-in-fareham-hampshire/",
    "previous": "This Honda Z125 Monkey 125 motorcycle was recently bought from a seller in Fareham, Hampshire who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed low mileage and was presented in low mileage example condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "replacement": "This Honda Z125 Monkey motorcycle was bought from a seller in Fareham, Hampshire who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed low mileage and was presented in low mileage example condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-honda-motorcycle/",
        "text": "Honda"
      }
    ]
  },
  {
    "path": "/bike/honda-z-125-monkey-motorcycle-purchased-in-fareham-hampshire/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-bromley-london/",
    "previous": "Another clean example purchased recently in London, this well-used but looked after Husqvarna Svartpilen 125 motorcycle was collected from Bromley after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "replacement": "Another clean example purchased in London, this well-used but looked after Husqvarna Svartpilen 125 motorcycle was collected from Bromley after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-husqvarna-motorcycle/",
        "text": "Husqvarna"
      }
    ]
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-bromley-london/",
    "previous": "We regularly purchase used Husqvarna motorcycles throughout London, including bikes collected recently from sellers based in Bromley. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "replacement": "We regularly purchase used Husqvarna motorcycles throughout London, including bikes collected from sellers based in Bromley. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-husqvarna-motorcycle/",
        "text": "Husqvarna"
      }
    ]
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-bromley-london/",
    "previous": "Free Nationwide Husqvarna Motorcycle Collection",
    "replacement": "Free Mainland Husqvarna Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-guildford-surrey/",
    "previous": "Another recent purchase completed in Guildford, this well-used but looked after Husqvarna Svartpilen 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "replacement": "Another purchase completed in Guildford, this well-used but looked after Husqvarna Svartpilen 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-husqvarna-motorcycle/",
        "text": "Husqvarna"
      }
    ]
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-guildford-surrey/",
    "previous": "Free Nationwide Husqvarna Motorcycle Collection",
    "replacement": "Free Mainland Husqvarna Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-islington-london/",
    "previous": "Bike Buyer UK Recently Purchased This Husqvarna Svartpilen 125",
    "replacement": "Bike Buyer UK Purchased This Husqvarna Svartpilen 125",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-husqvarna-motorcycle/",
        "text": "Husqvarna"
      }
    ]
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-islington-london/",
    "previous": "This Husqvarna Svartpilen 125 came to us recently from Islington, London showing higher mileage and a genuine overall condition. Like many people looking to sell a motorcycle locally, the owner wanted a professional buyer who could move quickly and handle everything properly. We agreed a fair trade price, arranged free collection and transferred payment before the bike was loaded for transport.",
    "replacement": "This Husqvarna Svartpilen 125 came to us from Islington, London showing higher mileage and a genuine overall condition. Like many people looking to sell a motorcycle locally, the owner wanted a professional buyer who could move quickly and handle everything properly. We agreed a fair trade price, arranged free collection and transferred payment before the bike was loaded for transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-husqvarna-motorcycle/",
        "text": "Husqvarna"
      }
    ]
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-islington-london/",
    "previous": "Free Nationwide Husqvarna Motorcycle Collection",
    "replacement": "Free Mainland Husqvarna Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/husqvarna-vitpilen-401-motorcycle-purchased-in-walthamstow-london/",
    "previous": "Another recent purchase completed in Walthamstow, this clean example Husqvarna Vitpilen 401 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "replacement": "Another purchase completed in Walthamstow, this clean example Husqvarna Vitpilen 401 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-husqvarna-motorcycle/",
        "text": "Husqvarna"
      }
    ]
  },
  {
    "path": "/bike/husqvarna-vitpilen-401-motorcycle-purchased-in-walthamstow-london/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/husqvarna-vitpilen-401-motorcycle-purchased-in-walthamstow-london/",
    "previous": "Free Nationwide Husqvarna Motorcycle Collection",
    "replacement": "Free Mainland Husqvarna Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/hyosung-gv125-aquila-motorcycle-purchased-in-farnborough-hampshire/",
    "previous": "This Hyosung GV125 Aquila 125 motorcycle was recently purchased from a seller in Farnborough, Hampshire after they requested a fast online valuation. Bikes showing average mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "replacement": "This Hyosung GV125 Aquila motorcycle was purchased from a seller in Farnborough, Hampshire after they requested a fast online valuation. Bikes showing average mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/hyosung-gv125-aquila-motorcycle-purchased-in-farnborough-hampshire/",
    "previous": "Free Nationwide Hyosung Motorcycle Collection",
    "replacement": "Free Mainland Hyosung Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-er6-f-motorcycle-purchased-in-portsmouth-hampshire/",
    "previous": "Another clean example purchased recently in Hampshire, this clean example Kawasaki ER-6f 650 motorcycle was collected from Portsmouth after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "replacement": "Another clean example purchased in Hampshire, this clean example Kawasaki ER-6f 650 motorcycle was collected from Portsmouth after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-er6-f-motorcycle-purchased-in-portsmouth-hampshire/",
    "previous": "Bike Buyer UK purchases used Kawasaki motorcycles throughout Hampshire every week, including bikes collected recently from owners based in Portsmouth. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "replacement": "Bike Buyer UK purchases used Kawasaki motorcycles throughout Hampshire every week, including bikes collected from owners based in Portsmouth. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-er6-f-motorcycle-purchased-in-portsmouth-hampshire/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-er6-n-motorcycle-purchased-in-brighton-sussex/",
    "previous": "We recently purchased this good usable condition Kawasaki ER-6n 650 motorcycle in Brighton, Sussex from a seller looking for a reliable motorcycle buyer who could move quickly. Bikes showing average mileage and genuine condition like this remain popular and we regularly buy similar models across the area. Following an agreed valuation, we arranged free collection directly with the seller, completed payment by bank transfer and handled the DVLA V5 transfer online before leaving.",
    "replacement": "We purchased this good usable condition Kawasaki ER-6n 650 motorcycle in Brighton, Sussex from a seller looking for a reliable motorcycle buyer who could move quickly. Bikes showing average mileage and genuine condition like this remain popular and we regularly buy similar models across the area. Following an agreed valuation, we arranged free collection directly with the seller, completed payment by bank transfer and handled the DVLA V5 transfer online before leaving.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-er6-n-motorcycle-purchased-in-brighton-sussex/",
    "previous": "Recently Purchased from a Seller in Brighton, Sussex",
    "replacement": "Purchased from a Seller in Brighton, Sussex",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-er6-n-motorcycle-purchased-in-brighton-sussex/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-er6-n-motorcycle-purchased-in-chichester-sussex/",
    "previous": "We Recently Purchased This Kawasaki ER-6n",
    "replacement": "We Purchased This Kawasaki ER-6n",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-er6-n-motorcycle-purchased-in-chichester-sussex/",
    "previous": "This Kawasaki ER-6n 650 motorcycle was another recent purchase completed in Chichester, Sussex, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in well-kept bike condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Kawasaki ER-6n 650 motorcycle was another purchase completed in Chichester, Sussex, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in well-kept bike condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-er6-n-motorcycle-purchased-in-chichester-sussex/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-klx-250-motorcycle-purchased-in-ilford-london/",
    "previous": "This very clean example Kawasaki KLX 250 motorcycle was recently purchased from a seller in Ilford, London, showing low mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This very clean example Kawasaki KLX 250 motorcycle was purchased from a seller in Ilford, London, showing low mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-klx-250-motorcycle-purchased-in-ilford-london/",
    "previous": "Bike Buyer UK purchases used Kawasaki motorcycles throughout London every week, including bikes collected recently from owners based in Ilford. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "replacement": "Bike Buyer UK purchases used Kawasaki motorcycles throughout London every week, including bikes collected from owners based in Ilford. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-klx-250-motorcycle-purchased-in-ilford-london/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-ninja-650-motorcycle-purchased-in-lee-on-the-solent-hampshire/",
    "previous": "The owner of this tidy example Kawasaki Ninja 650 in Lee-on-the-Solent wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed average mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online during collection.",
    "replacement": "The owner of this tidy example Kawasaki Ninja 650 in Lee-on-the-Solent wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed average mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA sale notification during collection.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-ninja-650-motorcycle-purchased-in-lee-on-the-solent-hampshire/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-vulcan-650-motorcycle-purchased-in-chichester-sussex/",
    "previous": "This Kawasaki Vulcan 650 motorcycle came to us recently from Chichester after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a clean example overall condition, it was a strong example of a model we regularly purchase across Sussex. Sellers looking to sell their motorcycle in Chichester often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Kawasaki Vulcan 650 motorcycle came to us from Chichester after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a clean example overall condition, it was a strong example of a model we regularly purchase across Sussex. Sellers looking to sell their motorcycle in Chichester often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-vulcan-650-motorcycle-purchased-in-chichester-sussex/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-vulcan-650-motorcycle-purchased-in-greenwich-london/",
    "previous": "This Kawasaki Vulcan 650 motorcycle came to us recently from Greenwich, London after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Kawasaki Vulcan 650 motorcycle came to us from Greenwich, London after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-vulcan-650-motorcycle-purchased-in-greenwich-london/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-w800-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "We recently bought this honest, tidy example Kawasaki W800 800 from a seller in Tunbridge Wells who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with average mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this honest, tidy example Kawasaki W800 from a seller in Tunbridge Wells who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with average mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-w800-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "This Kawasaki W800 800 motorcycle had covered 16608 miles at the time we purchased it and remained in honest, tidy example condition overall. As a modern classic model with a reputation for being relaxed and characterful, it continues to attract riders looking for something suitable for weekend riding and everyday use without sacrificing everyday usability.",
    "replacement": "This Kawasaki W800 motorcycle had covered 16608 miles at the time we purchased it and remained in honest, tidy example condition overall. As a modern classic model with a reputation for being relaxed and characterful, it continues to attract riders looking for something suitable for weekend riding and everyday use without sacrificing everyday usability.",
    "occurrences": 1,
    "categories": [
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-w800-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "We regularly purchase used Kawasaki motorcycles throughout Kent, including bikes collected recently from sellers based in Tunbridge Wells. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "replacement": "We regularly purchase used Kawasaki motorcycles throughout Kent, including bikes collected from sellers based in Tunbridge Wells. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-w800-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-z1000sx-motorcycle-purchased-in-richmond-london/",
    "previous": "Bike Buyer UK Recently Purchased This Kawasaki Z1000SX",
    "replacement": "Bike Buyer UK Purchased This Kawasaki Z1000SX",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-z1000sx-motorcycle-purchased-in-richmond-london/",
    "previous": "This Kawasaki Z1000SX 1000 motorcycle came to us recently from Richmond after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With higher mileage and a well-kept long-distance bike overall condition, it was a strong example of a model we regularly purchase across London. Sellers looking to sell their motorcycle in Richmond often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Kawasaki Z1000SX motorcycle came to us from Richmond after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With higher mileage and a well-kept long-distance bike overall condition, it was a strong example of a model we regularly purchase across London. Sellers looking to sell their motorcycle in Richmond often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-z1000sx-motorcycle-purchased-in-richmond-london/",
    "previous": "Bike Buyer UK purchases used Kawasaki motorcycles throughout London every week, including bikes collected recently from owners based in Richmond. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "replacement": "Bike Buyer UK purchases used Kawasaki motorcycles throughout London every week, including bikes collected from owners based in Richmond. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-z1000sx-motorcycle-purchased-in-richmond-london/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-z125-motorcycle-purchased-in-caterham-surrey/",
    "previous": "This Kawasaki Z125 125 motorcycle was recently bought from a seller in Caterham, Surrey who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed higher mileage and was presented in well-used but looked after condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "replacement": "This Kawasaki Z125 motorcycle was bought from a seller in Caterham, Surrey who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed higher mileage and was presented in well-used but looked after condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-kawasaki-motorcycle/",
        "text": "Kawasaki"
      }
    ]
  },
  {
    "path": "/bike/kawasaki-z125-motorcycle-purchased-in-caterham-surrey/",
    "previous": "Another Motorcycle Recently Purchased in Caterham",
    "replacement": "Another Motorcycle Purchased in Caterham",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/kawasaki-z125-motorcycle-purchased-in-caterham-surrey/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-basingstoke-hampshire/",
    "previous": "This KTM Duke 125 came to us recently from Basingstoke, Hampshire after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "replacement": "This KTM Duke 125 came to us from Basingstoke, Hampshire after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ktm-motorcycle/",
        "text": "KTM"
      }
    ]
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-basingstoke-hampshire/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-camberley-surrey/",
    "previous": "This properly used and maintained KTM Duke 125 motorcycle was recently purchased from a seller in Camberley, Surrey, showing higher mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This properly used and maintained KTM Duke 125 motorcycle was purchased from a seller in Camberley, Surrey, showing higher mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ktm-motorcycle/",
        "text": "KTM"
      }
    ]
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-camberley-surrey/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the DVLA paperwork online during handover.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the applicable DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-camberley-surrey/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-rustington-sussex/",
    "previous": "This KTM Duke 125 motorcycle was recently purchased in Rustington, Sussex with higher mileage and a well-kept overall condition. The seller was looking for a professional motorcycle buyer offering a fair trade valuation without the hassle of advertising the bike privately. At Bike Buyer UK we regularly buy motorcycles and scooters across the area, arranging free collection after purchase agreement and completing payment before the bike leaves the seller.",
    "replacement": "This KTM Duke 125 motorcycle was purchased in Rustington, Sussex with higher mileage and a well-kept overall condition. The seller was looking for a professional motorcycle buyer offering a fair trade valuation without the hassle of advertising the bike privately. At Bike Buyer UK we regularly buy motorcycles and scooters across the area, arranging free collection after purchase agreement and completing payment before the bike leaves the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ktm-motorcycle/",
        "text": "KTM"
      }
    ]
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-rustington-sussex/",
    "previous": "Recently Purchased from a Motorcycle Seller in Sussex",
    "replacement": "Purchased from a Motorcycle Seller in Sussex",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-rustington-sussex/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-duke-125-motorcycle-purchased-in-rustington-sussex/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-duke-690-motorcycle-purchased-in-southampton-hampshire/",
    "previous": "This KTM Duke 690 came to us recently from Southampton, Hampshire after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing higher mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "replacement": "This KTM Duke 690 came to us from Southampton, Hampshire after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing higher mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ktm-motorcycle/",
        "text": "KTM"
      }
    ]
  },
  {
    "path": "/bike/ktm-duke-690-motorcycle-purchased-in-southampton-hampshire/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-rc-125-motorcycle-purchased-in-dartford-kent/",
    "previous": "This KTM RC 125 came to us recently from Dartford, Kent showing average mileage and a genuine overall condition. Like many people looking to sell a motorcycle locally, the owner wanted a professional buyer who could move quickly and handle everything properly. We agreed a fair trade price, arranged free collection and transferred payment before the bike was loaded for transport.",
    "replacement": "This KTM RC 125 came to us from Dartford, Kent showing average mileage and a genuine overall condition. Like many people looking to sell a motorcycle locally, the owner wanted a professional buyer who could move quickly and handle everything properly. We agreed a fair trade price, arranged free collection and transferred payment before the bike was loaded for transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ktm-motorcycle/",
        "text": "KTM"
      }
    ]
  },
  {
    "path": "/bike/ktm-rc-125-motorcycle-purchased-in-dartford-kent/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-rc-125-motorcycle-purchased-in-dartford-kent/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-rc-125-motorcycle-purchased-in-godalming-surrey/",
    "previous": "This KTM RC 125 motorcycle was recently purchased from a seller in Godalming, Surrey showing average mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "replacement": "This KTM RC 125 motorcycle was purchased from a seller in Godalming, Surrey showing average mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ktm-motorcycle/",
        "text": "KTM"
      }
    ]
  },
  {
    "path": "/bike/ktm-rc-125-motorcycle-purchased-in-godalming-surrey/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-rc-125-motorcycle-purchased-in-whitstable-kent/",
    "previous": "The owner of this clean example KTM RC 125 in Whitstable wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed average mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online during collection.",
    "replacement": "The owner of this clean example KTM RC 125 in Whitstable wanted to sell their motorcycle quickly without dealing with the usual hassle of private buyers and online adverts. The bike showed average mileage and had clearly been maintained properly. After agreeing a competitive trade valuation, Bike Buyer UK arranged free collection, transferred payment before loading and completed the DVLA sale notification during collection.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ktm-motorcycle/",
        "text": "KTM"
      }
    ]
  },
  {
    "path": "/bike/ktm-rc-125-motorcycle-purchased-in-whitstable-kent/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-rc125-motorcycle-purchased-in-brighton-sussex/",
    "previous": "This KTM RC 125 motorcycle was recently purchased in Brighton, Sussex from a local seller looking for a reliable motorcycle buyer they could trust. The bike had higher mileage for its type and was presented in good usable bike condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA V5 transfer online during handover.",
    "replacement": "This KTM RC 125 motorcycle was purchased in Brighton, Sussex from a local seller looking for a reliable motorcycle buyer they could trust. The bike had higher mileage for its type and was presented in good usable bike condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-ktm-motorcycle/",
        "text": "KTM"
      }
    ]
  },
  {
    "path": "/bike/ktm-rc125-motorcycle-purchased-in-brighton-sussex/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/ktm-rc125-motorcycle-purchased-in-brighton-sussex/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/moto-guzzi-v11-lemans-motorcycle-purchased-in-faversham-kent/",
    "previous": "Bike Buyer UK regularly purchases used Moto Guzzi motorcycles throughout Kent, including bikes collected recently from sellers based in Faversham. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "replacement": "Bike Buyer UK regularly purchases used Moto Guzzi motorcycles throughout Kent, including bikes collected from sellers based in Faversham. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/moto-guzzi-v11-lemans-motorcycle-purchased-in-faversham-kent/",
    "previous": "Free Nationwide Moto Guzzi Motorcycle Collection",
    "replacement": "Free Mainland Moto Guzzi Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/moto-guzzi-v7-racer-motorcycle-purchased-in-burgess-hill-sussex/",
    "previous": "We recently purchased this very clean example Moto Guzzi V7 Racer 750 motorcycle in Burgess Hill, Sussex from a seller looking for a reliable motorcycle buyer who could move quickly. Bikes showing low mileage and genuine condition like this remain popular and we regularly buy similar models across the area. Following an agreed valuation, we arranged free collection directly with the seller, completed payment by bank transfer and handled the DVLA V5 transfer online before leaving.",
    "replacement": "We purchased this very clean example Moto Guzzi V7 Racer 750 motorcycle in Burgess Hill, Sussex from a seller looking for a reliable motorcycle buyer who could move quickly. Bikes showing low mileage and genuine condition like this remain popular and we regularly buy similar models across the area. Following an agreed valuation, we arranged free collection directly with the seller, completed payment by bank transfer and handled the DVLA V5 transfer online before leaving.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/moto-guzzi-v7-racer-motorcycle-purchased-in-burgess-hill-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the DVLA paperwork online during handover.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the applicable DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/moto-guzzi-v7-racer-motorcycle-purchased-in-burgess-hill-sussex/",
    "previous": "Free Nationwide Moto Guzzi Motorcycle Collection",
    "replacement": "Free Mainland Moto Guzzi Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/mutt-fat-sabbeth-125-motorcycle-purchased-in-canterbury-kent/",
    "previous": "Another recent purchase completed in Canterbury, this well-kept bike Mutt Fat Sabbath 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "replacement": "Another purchase completed in Canterbury, this well-kept bike Mutt Fat Sabbath 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-mutt-motorcycle/",
        "text": "Mutt"
      }
    ]
  },
  {
    "path": "/bike/mutt-fat-sabbeth-125-motorcycle-purchased-in-canterbury-kent/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/mutt-fat-sabbeth-125-motorcycle-purchased-in-canterbury-kent/",
    "previous": "Free Nationwide Mutt Motorcycle Collection",
    "replacement": "Free Mainland Mutt Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/mutt-mastif-125-motorcycle-purchased-in-gillingham-kent/",
    "previous": "This clean example Mutt Mastiff 125 motorcycle was recently purchased from a seller in Gillingham, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This clean example Mutt Mastiff 125 motorcycle was purchased from a seller in Gillingham, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-mutt-motorcycle/",
        "text": "Mutt"
      }
    ]
  },
  {
    "path": "/bike/mutt-mastif-125-motorcycle-purchased-in-gillingham-kent/",
    "previous": "Bike Buyer UK purchases used Mutt motorcycles throughout Kent every week, including bikes collected recently from owners based in Gillingham. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "replacement": "Bike Buyer UK purchases used Mutt motorcycles throughout Kent every week, including bikes collected from owners based in Gillingham. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-mutt-motorcycle/",
        "text": "Mutt"
      }
    ]
  },
  {
    "path": "/bike/mutt-mastif-125-motorcycle-purchased-in-gillingham-kent/",
    "previous": "We regularly buy motorcycles and scooters across Kent, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Kent, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/mutt-mastif-125-motorcycle-purchased-in-gillingham-kent/",
    "previous": "Free Nationwide Mutt Motorcycle Collection",
    "replacement": "Free Mainland Mutt Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/mutt-mongrel-125-motorcycle-purchased-in-frimley-surrey/",
    "previous": "This Mutt Mongrel 125 motorcycle was recently purchased from a seller in Frimley, Surrey after they requested a fast online valuation. Bikes showing higher mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "replacement": "This Mutt Mongrel 125 motorcycle was purchased from a seller in Frimley, Surrey after they requested a fast online valuation. Bikes showing higher mileage and genuine condition continue to attract strong interest and we are always buying similar motorcycles across the South East. Once the price had been agreed, we arranged collection directly with the seller and completed payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-mutt-motorcycle/",
        "text": "Mutt"
      }
    ]
  },
  {
    "path": "/bike/mutt-mongrel-125-motorcycle-purchased-in-frimley-surrey/",
    "previous": "We regularly buy motorcycles and scooters across Surrey, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Surrey, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/mutt-mongrel-125-motorcycle-purchased-in-frimley-surrey/",
    "previous": "Free Nationwide Mutt Motorcycle Collection",
    "replacement": "Free Mainland Mutt Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-django-125-scooter-purchased-in-hove-sussex/",
    "previous": "This Peugeot Django 125 scooter came to us from Hove, Sussex after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With average mileage and a tidy example overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Peugeot Django 125 scooter came to us from Hove, Sussex after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With average mileage and a tidy example overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-scooter/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-django-125-scooter-purchased-in-hove-sussex/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-django-125-scooter-purchased-in-hove-sussex/",
    "previous": "Free Nationwide Peugeot Scooter Collection",
    "replacement": "Free Mainland Peugeot Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-pm-01-motorcycle-purchased-in-chiswick-london/",
    "previous": "We recently bought this good usable condition Peugeot PM-01 125 from a seller in Chiswick who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with average mileage and genuine history remain in strong demand and we are always interested in similar examples across London. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this good usable condition Peugeot PM-01 125 from a seller in Chiswick who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with average mileage and genuine history remain in strong demand and we are always interested in similar examples across London. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-motorcycle/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-pm-01-motorcycle-purchased-in-chiswick-london/",
    "previous": "Free Nationwide Peugeot Motorcycle Collection",
    "replacement": "Free Mainland Peugeot Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-speedfight-125-scooter-purchased-in-virginia-water-surrey/",
    "previous": "We recently collected this practical used scooter Peugeot Speedfight 125 scooter from a seller in Virginia Water who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "replacement": "We collected this practical used scooter Peugeot Speedfight 125 scooter from a seller in Virginia Water who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-scooter/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-speedfight-125-scooter-purchased-in-virginia-water-surrey/",
    "previous": "Free Nationwide Peugeot Scooter Collection",
    "replacement": "Free Mainland Peugeot Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Buying Used Peugeot Motorcycles in Totton",
    "replacement": "Buying Used Peugeot Scooters in Totton",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-motorcycle/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "This Peugeot Tweet 125 motorcycle was another recent purchase completed in Totton, Hampshire, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in clean example condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Peugeot Tweet 125 scooter was another purchase completed in Totton, Hampshire, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in clean example condition overall. Sellers looking for a professional scooter buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-motorcycle/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "A Popular Choice for Riders Looking at Peugeot Motorcycles",
    "replacement": "A Popular Choice for Riders Looking at Peugeot Scooters",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-motorcycle/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "This Peugeot Tweet 125 represented exactly the sort of clean, genuine scooter motorcycle we regularly buy throughout the South East. With 11055 miles recorded and a clearly well-maintained overall condition, it was a strong example of the model. Bikes offering a easy-going and economical riding experience and suitability for city riding and commuting remain consistently popular among used motorcycle buyers.",
    "replacement": "This Peugeot Tweet 125 represented exactly the sort of clean, genuine scooter scooter we regularly buy throughout the South East. With 11055 miles recorded and a clearly well-maintained overall condition, it was a strong example of the model. Bikes offering a easy-going and economical riding experience and suitability for city riding and commuting remain consistently popular among used scooter buyers.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-motorcycle/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Professional Motorcycle Buyers Operating Across Hampshire",
    "replacement": "Professional Scooter Buyers Operating Across Hampshire",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Bike Buyer UK regularly purchases Peugeot motorcycles across Hampshire, including bikes collected from sellers throughout Totton and nearby areas. Many owners come to us looking for a trusted motorcycle buyer who can provide a straightforward valuation and organised collection process without the hassle of private selling. Once agreed, we handle payment, collection and DVLA paperwork directly with the seller.",
    "replacement": "Bike Buyer UK regularly purchases Peugeot scooters across Hampshire, including bikes collected from sellers throughout Totton and nearby areas. Many owners come to us looking for a trusted scooter buyer who can provide a straightforward valuation and organised collection process without the hassle of private selling. Once agreed, we handle payment, collection and DVLA paperwork directly with the seller.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-motorcycle/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Experienced Buyers of Peugeot Tweet 125 Motorcycles",
    "replacement": "Experienced Buyers of Peugeot Tweet 125 Scooters",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-motorcycle/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Every motorcycle valuation we provide is assessed manually by an experienced member of our buying team rather than generated automatically by an algorithm. We regularly buy motorcycles and scooters throughout Hampshire, helping sellers secure realistic market-based offers without unnecessary surprises later during collection. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA V5 transfer online.",
    "replacement": "Every scooter valuation we provide is assessed manually by an experienced member of our buying team rather than generated automatically by an algorithm. We regularly buy motorcycles and scooters throughout Hampshire, helping sellers secure realistic market-based offers without unnecessary surprises later during collection. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA V5 transfer online.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Professional Buyers of Peugeot Tweet 125 Motorcycles",
    "replacement": "Professional Buyers of Peugeot Tweet 125 Scooters",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-peugeot-motorcycle/",
        "text": "Peugeot"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Bike Buyer UK understands that many motorcycle owners simply want a fair valuation and a professional buyer they can trust. As experienced motorcycle buyers and part of the Sell Your Motorbike Ltd buying group, we regularly purchase motorcycles across mainland England, Scotland and Wales while continuing to offer sellers throughout Hampshire realistic market-based valuations, free collection and straightforward communication throughout the process.",
    "replacement": "Bike Buyer UK understands that many scooter owners simply want a fair valuation and a professional buyer they can trust. As experienced scooter buyers and part of the Sell Your Motorbike Ltd buying group, we regularly purchase scooters across mainland England, Scotland and Wales while continuing to offer sellers throughout Hampshire realistic market-based valuations, free collection and straightforward communication throughout the process.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "A Straightforward Way to Sell Your Motorcycle",
    "replacement": "A Straightforward Way to Sell Your Scooter",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Many sellers across Hampshire choose Bike Buyer UK because they want a professional motorcycle buyer offering free valuations, realistic prices and organised collections. If you are ready to sell your motorcycle, contact our team today and let us know a little more about the bike.",
    "replacement": "Many sellers across Hampshire choose Bike Buyer UK because they want a professional scooter buyer offering free valuations, realistic prices and organised collections. If you are ready to sell your scooter, contact our team today and let us know a little more about the bike.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Selling Your Peugeot Motorcycle With Bike Buyer UK",
    "replacement": "Selling Your Peugeot Scooter With Bike Buyer UK",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Five easy steps to sell your Peugeot motorcycle",
    "replacement": "Five easy steps to sell your Peugeot scooter",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/selling-process/",
        "text": "Five easy steps to sell your Peugeot scooter"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "We buy Peugeot motorcycles in any condition",
    "replacement": "We buy Peugeot scooters in any condition",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/problem-bikes/",
        "text": "We buy Peugeot scooters in any condition"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "How do you pay for Peugeot motorcycles?",
    "replacement": "How do you pay for Peugeot scooters?",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/payment-and-collection/#howdoyoupay",
        "text": "How do you pay for Peugeot scooters?"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Free Nationwide Peugeot Motorcycle Collection",
    "replacement": "Free Mainland Peugeot Scooter Collection",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "We provide free mainland Peugeot motorcycle collection across mainland England, Scotland and Wales.",
    "replacement": "We provide free mainland Peugeot scooter collection across mainland England, Scotland and Wales.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/nationwide-motorcycle-scooter-collection/",
        "text": "free nationwide Peugeot scooter"
      }
    ]
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Whether your motorcycle is located at home, work, storage or another address, we’ll arrange collection at a time that suits you. There are no collection charges and no hidden fees.",
    "replacement": "Whether your scooter is located at home, work, storage or another address, we’ll arrange collection at a time that suits you. There are no collection charges and no hidden fees.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Sell Your Peugeot Motorcycle Today",
    "replacement": "Sell Your Peugeot Scooter Today",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "If you’re ready to sell your Peugeot motorcycle without delays or hassle:",
    "replacement": "If you’re ready to sell your Peugeot scooter without delays or hassle:",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "previous": "Get your free Peugeot motorcycle valuation today.",
    "replacement": "Get your free Peugeot scooter valuation today.",
    "occurrences": 1,
    "categories": [
      "classification"
    ],
    "replacementLinks": [
      {
        "href": "/get-a-valuation/",
        "text": "free Peugeot scooter valuation"
      }
    ]
  },
  {
    "path": "/bike/piaggio-mp3-300-scooter-purchased-in-camberley-surrey/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes across Surrey, including this Piaggio MP3 300 collected recently from Camberley. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With average mileage and a good usable condition overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes across Surrey, including this Piaggio MP3 300 collected from Camberley. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With average mileage and a good usable condition overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-piaggio-scooter/",
        "text": "Piaggio"
      }
    ]
  },
  {
    "path": "/bike/piaggio-mp3-300-scooter-purchased-in-camberley-surrey/",
    "previous": "Free Nationwide Piaggio Scooter Collection",
    "replacement": "Free Mainland Piaggio Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/piaggio-mp3-300-scooter-purchased-in-haslemere-surrey/",
    "previous": "This Piaggio MP3 300 scooter was recently purchased in Haslemere, Surrey from a local seller looking for a reliable motorcycle buyer they could trust. The bike had higher mileage for its type and was presented in tidy for the mileage condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Piaggio MP3 300 scooter was purchased in Haslemere, Surrey from a local seller looking for a reliable motorcycle buyer they could trust. The bike had higher mileage for its type and was presented in tidy for the mileage condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-piaggio-scooter/",
        "text": "Piaggio"
      }
    ]
  },
  {
    "path": "/bike/piaggio-mp3-300-scooter-purchased-in-haslemere-surrey/",
    "previous": "Free Nationwide Piaggio Scooter Collection",
    "replacement": "Free Mainland Piaggio Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/piaggio-mp3-500-scooter-purchased-in-whiteley-hampshire/",
    "previous": "We recently collected this clean example Piaggio MP3 500 scooter from a seller in Whiteley, Hampshire following a straightforward online valuation request. The owner wanted to sell their bike without the delays and uncertainty that can come with private sales. Once a valuation had been agreed, we arranged free collection at a suitable time, completed payment by bank transfer before loading and handled the DVLA V5 transfer online.",
    "replacement": "We collected this clean example Piaggio MP3 500 scooter from a seller in Whiteley, Hampshire following a straightforward online valuation request. The owner wanted to sell their bike without the delays and uncertainty that can come with private sales. Once a valuation had been agreed, we arranged free collection at a suitable time, completed payment by bank transfer before loading and handled the DVLA V5 transfer online.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-piaggio-scooter/",
        "text": "Piaggio"
      }
    ]
  },
  {
    "path": "/bike/piaggio-mp3-500-scooter-purchased-in-whiteley-hampshire/",
    "previous": "Free Nationwide Piaggio Scooter Collection",
    "replacement": "Free Mainland Piaggio Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-gt-continetal-535-motorcycle-purchased-in-ashford-surrey-surrey/",
    "previous": "This properly used and maintained Royal Enfield GT Continental 535 motorcycle was recently purchased from a seller in Ashford (Surrey), Surrey after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed higher mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This properly used and maintained Royal Enfield GT Continental 535 motorcycle was purchased from a seller in Ashford (Surrey), Surrey after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed higher mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-gt-continetal-535-motorcycle-purchased-in-ashford-surrey-surrey/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-guerella-450-motorcycle-purchased-in-newhaven-sussex/",
    "previous": "We purchased this good usable condition Royal Enfield Guerrilla 450 recently from Newhaven as part of our ongoing motorcycle buying across Sussex. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this good usable condition Royal Enfield Guerrilla 450 from Newhaven as part of our ongoing motorcycle buying across Sussex. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-guerella-450-motorcycle-purchased-in-newhaven-sussex/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-himalayan-motorcycle-purchased-in-ashford-kent/",
    "previous": "We Recently Purchased This Royal Enfield Himalayan",
    "replacement": "We Purchased This Royal Enfield Himalayan",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-himalayan-motorcycle-purchased-in-ashford-kent/",
    "previous": "This honest used example Royal Enfield Himalayan 411 motorcycle was recently purchased from a seller in Ashford, Kent, showing higher mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This honest used example Royal Enfield Himalayan 411 motorcycle was purchased from a seller in Ashford, Kent, showing higher mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-himalayan-motorcycle-purchased-in-ashford-kent/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-himalayan-motorcycle-purchased-in-shoreham-by-sea-sussex/",
    "previous": "This Royal Enfield Himalayan 411 motorcycle came to us recently from Shoreham-by-Sea, Sussex after the owner requested a fast motorcycle valuation online. The bike had low mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Royal Enfield Himalayan 411 motorcycle came to us from Shoreham-by-Sea, Sussex after the owner requested a fast motorcycle valuation online. The bike had low mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-himalayan-motorcycle-purchased-in-shoreham-by-sea-sussex/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-himalayan-motorcycle-purchased-in-shoreham-by-sea-sussex/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-bishops-waltham-hampshire/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this very clean example Royal Enfield Hunter 350 was collected from Bishop’s Waltham after the owner requested a motorcycle valuation online. The bike showed low mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this very clean example Royal Enfield Hunter 350 was collected from Bishop’s Waltham after the owner requested a motorcycle valuation online. The bike showed low mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-bishops-waltham-hampshire/",
    "previous": "Bike Buyer UK regularly purchases used Royal Enfield motorcycles across Hampshire, with many recent collections taking place in and around Bishop’s Waltham. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Royal Enfield motorcycles across Hampshire, with many collections taking place in and around Bishop’s Waltham. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-bishops-waltham-hampshire/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-caterham-surrey/",
    "previous": "Recently Purchased Royal Enfield Hunter 350",
    "replacement": "Purchased Royal Enfield Hunter 350",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-caterham-surrey/",
    "previous": "We purchased this Royal Enfield Hunter 350 motorcycle recently in Caterham, Surrey from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in clean example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Royal Enfield Hunter 350 motorcycle in Caterham, Surrey from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in clean example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-caterham-surrey/",
    "previous": "We regularly purchase used Royal Enfield motorcycles throughout Surrey, including bikes collected recently from sellers based in Caterham. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "replacement": "We regularly purchase used Royal Enfield motorcycles throughout Surrey, including bikes collected from sellers based in Caterham. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-caterham-surrey/",
    "previous": "We regularly buy motorcycles and scooters across Surrey, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Surrey, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-caterham-surrey/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-southall-london/",
    "previous": "This Royal Enfield Hunter 350 motorcycle came to us recently from Southall, London after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Royal Enfield Hunter 350 motorcycle came to us from Southall, London after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-southall-london/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-hunter-350-motorcycle-purchased-in-southall-london/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-interceptor-650-motorcycle-purchased-in-maidstone-kent/",
    "previous": "Bike Buyer UK Recently Purchased This Royal Enfield Interceptor 650",
    "replacement": "Bike Buyer UK Purchased This Royal Enfield Interceptor 650",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-interceptor-650-motorcycle-purchased-in-maidstone-kent/",
    "previous": "This Royal Enfield Interceptor 650 motorcycle was recently purchased in Maidstone, Kent from a local seller looking for a reliable motorcycle buyer they could trust. The bike had average mileage for its type and was presented in tidy example condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Royal Enfield Interceptor 650 motorcycle was purchased in Maidstone, Kent from a local seller looking for a reliable motorcycle buyer they could trust. The bike had average mileage for its type and was presented in tidy example condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-interceptor-650-motorcycle-purchased-in-maidstone-kent/",
    "previous": "Bike Buyer UK regularly purchases used Royal Enfield motorcycles throughout Kent, including bikes collected recently from sellers based in Maidstone. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "replacement": "Bike Buyer UK regularly purchases used Royal Enfield motorcycles throughout Kent, including bikes collected from sellers based in Maidstone. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-interceptor-650-motorcycle-purchased-in-maidstone-kent/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-interceptor-650-motorcycle-purchased-in-petworth-sussex/",
    "previous": "This Royal Enfield Interceptor 650 motorcycle came to us from Petworth, Sussex after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With low mileage and a tidy low-mileage bike overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Royal Enfield Interceptor 650 motorcycle came to us from Petworth, Sussex after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With low mileage and a tidy low-mileage bike overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-interceptor-650-motorcycle-purchased-in-petworth-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-interceptor-650-motorcycle-purchased-in-petworth-sussex/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-meteor-350-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this well-kept example Royal Enfield Meteor 350 was collected from Eastbourne after the owner requested a motorcycle valuation online. The bike showed low mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this well-kept example Royal Enfield Meteor 350 was collected from Eastbourne after the owner requested a motorcycle valuation online. The bike showed low mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-meteor-350-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "Bike Buyer UK regularly purchases used Royal Enfield motorcycles across Sussex, with many recent collections taking place in and around Eastbourne. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Royal Enfield motorcycles across Sussex, with many collections taking place in and around Eastbourne. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-meteor-350-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-meteor-350-motorcycle-purchased-in-eastbourne-sussex/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-shotgun-650-motorcycle-purchased-in-reigate-surrey/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this clean example Royal Enfield Shotgun 650 was collected from Reigate after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this clean example Royal Enfield Shotgun 650 was collected from Reigate after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/royal-enfield-shotgun-650-motorcycle-purchased-in-reigate-surrey/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-akuma-125-motorcycle-purchased-in-crawley-sussex/",
    "previous": "We purchased this Sinnis Akuma 125 motorcycle recently in Crawley, Sussex from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in tidy example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Sinnis Akuma 125 motorcycle in Crawley, Sussex from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in tidy example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-akuma-125-motorcycle-purchased-in-crawley-sussex/",
    "previous": "Free Nationwide Sinnis Motorcycle Collection",
    "replacement": "Free Mainland Sinnis Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-apache-125-motorcycle-purchased-in-haywards-heath-sussex/",
    "previous": "This Sinnis Apache 125 motorcycle was recently purchased in Haywards Heath, Sussex with average mileage and a well-kept overall condition. The seller was looking for a professional motorcycle buyer offering a fair trade valuation without the hassle of advertising the bike privately. At Bike Buyer UK we regularly buy motorcycles and scooters across the area, arranging free collection after purchase agreement and completing payment before the bike leaves the seller.",
    "replacement": "This Sinnis Apache 125 motorcycle was purchased in Haywards Heath, Sussex with average mileage and a well-kept overall condition. The seller was looking for a professional motorcycle buyer offering a fair trade valuation without the hassle of advertising the bike privately. At Bike Buyer UK we regularly buy motorcycles and scooters across the area, arranging free collection after purchase agreement and completing payment before the bike leaves the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-apache-125-motorcycle-purchased-in-haywards-heath-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the DVLA paperwork online during handover.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the applicable DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-apache-125-motorcycle-purchased-in-haywards-heath-sussex/",
    "previous": "Free Nationwide Sinnis Motorcycle Collection",
    "replacement": "Free Mainland Sinnis Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-apache-125-motorcycle-purchased-in-locks-heath-hampshire/",
    "previous": "Another recent purchase completed in Locks Heath, this properly used and maintained Sinnis Apache 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "replacement": "Another purchase completed in Locks Heath, this properly used and maintained Sinnis Apache 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-apache-125-motorcycle-purchased-in-locks-heath-hampshire/",
    "previous": "We regularly buy motorcycles and scooters across Hampshire, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Hampshire, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-apache-125-motorcycle-purchased-in-locks-heath-hampshire/",
    "previous": "Free Nationwide Sinnis Motorcycle Collection",
    "replacement": "Free Mainland Sinnis Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-gpx-125-motorcycle-purchased-in-aldershot-hampshire/",
    "previous": "Another recent purchase completed in Aldershot, this very clean example Sinnis GPX 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "replacement": "Another purchase completed in Aldershot, this very clean example Sinnis GPX 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-gpx-125-motorcycle-purchased-in-aldershot-hampshire/",
    "previous": "Free Nationwide Sinnis Motorcycle Collection",
    "replacement": "Free Mainland Sinnis Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-hoodlum-125-motorcycle-purchased-in-stratford-london/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this good usable condition Sinnis Hoodlum 125 was collected from Stratford after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this good usable condition Sinnis Hoodlum 125 was collected from Stratford after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-hoodlum-125-motorcycle-purchased-in-stratford-london/",
    "previous": "Free Nationwide Sinnis Motorcycle Collection",
    "replacement": "Free Mainland Sinnis Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-alton-hampshire/",
    "previous": "We purchased this Sinnis Terrain 125 motorcycle recently in Alton, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in honest, tidy example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Sinnis Terrain 125 motorcycle in Alton, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in honest, tidy example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-alton-hampshire/",
    "previous": "Free Nationwide Sinnis Motorcycle Collection",
    "replacement": "Free Mainland Sinnis Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-bishops-waltham-hampshire/",
    "previous": "We recently collected this well-used but looked after Sinnis Terrain 125 motorcycle from a seller in Bishop’s Waltham who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "replacement": "We collected this well-used but looked after Sinnis Terrain 125 motorcycle from a seller in Bishop’s Waltham who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-bishops-waltham-hampshire/",
    "previous": "Bike Buyer UK regularly purchases used Sinnis motorcycles across Hampshire, with many recent collections taking place in and around Bishop’s Waltham. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Sinnis motorcycles across Hampshire, with many collections taking place in and around Bishop’s Waltham. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-bishops-waltham-hampshire/",
    "previous": "Free Nationwide Sinnis Motorcycle Collection",
    "replacement": "Free Mainland Sinnis Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-staines-upon-thames-surrey/",
    "previous": "This Sinnis Terrain 125 motorcycle was recently purchased from a seller in Staines-upon-Thames, Surrey showing higher mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "replacement": "This Sinnis Terrain 125 motorcycle was purchased from a seller in Staines-upon-Thames, Surrey showing higher mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-staines-upon-thames-surrey/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-staines-upon-thames-surrey/",
    "previous": "Free Nationwide Sinnis Motorcycle Collection",
    "replacement": "Free Mainland Sinnis Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/suzuki-bandit-650-motorcycle-purchased-in-ringwood-hampshire/",
    "previous": "We purchased this Suzuki Bandit 650 motorcycle recently in Ringwood, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in tidy for the mileage overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Suzuki Bandit 650 motorcycle in Ringwood, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in tidy for the mileage overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-suzuki-motorcycle/",
        "text": "Suzuki"
      }
    ]
  },
  {
    "path": "/bike/suzuki-bandit-650-motorcycle-purchased-in-ringwood-hampshire/",
    "previous": "Free Nationwide Suzuki Motorcycle Collection",
    "replacement": "Free Mainland Suzuki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/suzuki-gsxr-125-motorcycle-purchased-in-ramsgate-kent/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this tidy example Suzuki GSX-R125 125 was collected from Ramsgate after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this tidy example Suzuki GSX-R125 was collected from Ramsgate after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-suzuki-motorcycle/",
        "text": "Suzuki"
      }
    ]
  },
  {
    "path": "/bike/suzuki-gsxr-125-motorcycle-purchased-in-ramsgate-kent/",
    "previous": "We regularly buy motorcycles and scooters across Kent, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Kent, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/suzuki-gsxr-125-motorcycle-purchased-in-ramsgate-kent/",
    "previous": "Free Nationwide Suzuki Motorcycle Collection",
    "replacement": "Free Mainland Suzuki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/suzuki-gsxr-600-motorcycle-purchased-in-islington-london/",
    "previous": "This Suzuki GSX-R600 600 motorcycle came to us recently from Islington after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a tidy example overall condition, it was a strong example of a model we regularly purchase across London. Sellers looking to sell their motorcycle in Islington often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Suzuki GSX-R600 motorcycle came to us from Islington after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a tidy example overall condition, it was a strong example of a model we regularly purchase across London. Sellers looking to sell their motorcycle in Islington often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-suzuki-motorcycle/",
        "text": "Suzuki"
      }
    ]
  },
  {
    "path": "/bike/suzuki-gsxr-600-motorcycle-purchased-in-islington-london/",
    "previous": "Free Nationwide Suzuki Motorcycle Collection",
    "replacement": "Free Mainland Suzuki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/suzuki-gsxs-125-motorcycle-purchased-in-kings-hill-kent/",
    "previous": "Bike Buyer UK Recently Purchased This Suzuki GSX-S125",
    "replacement": "Bike Buyer UK Purchased This Suzuki GSX-S125",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-suzuki-motorcycle/",
        "text": "Suzuki"
      }
    ]
  },
  {
    "path": "/bike/suzuki-gsxs-125-motorcycle-purchased-in-kings-hill-kent/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes across Kent, including this Suzuki GSX-S125 125 collected recently from Kings Hill. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With low mileage and a very clean example overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes across Kent, including this Suzuki GSX-S125 collected from Kings Hill. The seller wanted to avoid the hassle of private advertising and chose Bike Buyer UK for a fast valuation and professional service. With low mileage and a very clean example overall condition, it was exactly the type of bike we are always interested in purchasing.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-suzuki-motorcycle/",
        "text": "Suzuki"
      }
    ]
  },
  {
    "path": "/bike/suzuki-gsxs-125-motorcycle-purchased-in-kings-hill-kent/",
    "previous": "Bike Buyer UK regularly purchases used Suzuki motorcycles across Kent, with many recent collections taking place in and around Kings Hill. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "replacement": "Bike Buyer UK regularly purchases used Suzuki motorcycles across Kent, with many collections taking place in and around Kings Hill. We buy a wide variety of motorcycles and scooters every week and always aim to provide straightforward valuations, professional communication and a simple process for local sellers wanting to move their bike on quickly and securely.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-suzuki-motorcycle/",
        "text": "Suzuki"
      }
    ]
  },
  {
    "path": "/bike/suzuki-gsxs-125-motorcycle-purchased-in-kings-hill-kent/",
    "previous": "Bike Buyer UK regularly purchases motorcycles and scooters from sellers throughout Kent, using fully equipped vans fitted with proper loading ramps, wheel chocks and motorcycle restraints to ensure safe transport. Once a valuation has been agreed for the motorcycle, payment is transferred securely before loading and the DVLA ownership transfer is completed online during collection.",
    "replacement": "Bike Buyer UK regularly purchases motorcycles and scooters from sellers throughout Kent, using fully equipped vans fitted with proper loading ramps, wheel chocks and motorcycle restraints to ensure safe transport. Once a valuation has been agreed for the motorcycle, payment is transferred securely before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/suzuki-gsxs-125-motorcycle-purchased-in-kings-hill-kent/",
    "previous": "Free Nationwide Suzuki Motorcycle Collection",
    "replacement": "Free Mainland Suzuki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/suzuki-uk110-address-scooter-purchased-in-whitstable-kent/",
    "previous": "We recently bought this well-used but looked after Suzuki UK110 Address 110 from a seller in Whitstable who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this well-used but looked after Suzuki UK110 Address from a seller in Whitstable who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-suzuki-scooter/",
        "text": "Suzuki"
      }
    ]
  },
  {
    "path": "/bike/suzuki-uk110-address-scooter-purchased-in-whitstable-kent/",
    "previous": "Free Nationwide Suzuki Scooter Collection",
    "replacement": "Free Mainland Suzuki Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-bobber-motorcycle-purchased-in-littlehampton-sussex/",
    "previous": "Recently Purchased Triumph Bobber",
    "replacement": "Purchased Triumph Bobber",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-bobber-motorcycle-purchased-in-littlehampton-sussex/",
    "previous": "This Triumph Bobber 1200 motorcycle came to us recently from Littlehampton after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a honest, tidy example overall condition, it was a strong example of a model we regularly purchase across Sussex. Sellers looking to sell their motorcycle in Littlehampton often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Triumph Bobber 1200 motorcycle came to us from Littlehampton after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a honest, tidy example overall condition, it was a strong example of a model we regularly purchase across Sussex. Sellers looking to sell their motorcycle in Littlehampton often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-bobber-motorcycle-purchased-in-littlehampton-sussex/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-bonniville-865-motorcycle-purchased-in-hedge-end-hampshire/",
    "previous": "This Triumph Bonneville 865 motorcycle came to us recently from Hedge End after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a clean example overall condition, it was a strong example of a model we regularly purchase across Hampshire. Sellers looking to sell their motorcycle in Hedge End often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Triumph Bonneville 865 motorcycle came to us from Hedge End after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a clean example overall condition, it was a strong example of a model we regularly purchase across Hampshire. Sellers looking to sell their motorcycle in Hedge End often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-bonniville-865-motorcycle-purchased-in-hedge-end-hampshire/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-maidstone-kent/",
    "previous": "Another clean example purchased recently in Kent, this well-kept example Triumph Explorer 1200 motorcycle was collected from Maidstone after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "replacement": "Another clean example purchased in Kent, this well-kept example Triumph Explorer 1200 motorcycle was collected from Maidstone after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-maidstone-kent/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-tenterden-kent/",
    "previous": "Bike Buyer UK Recently Purchased This Triumph Explorer",
    "replacement": "Bike Buyer UK Purchased This Triumph Explorer",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-tenterden-kent/",
    "previous": "This well-kept long-distance bike Triumph Explorer 1200 motorcycle was recently purchased from a seller in Tenterden, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This well-kept long-distance bike Triumph Explorer 1200 motorcycle was purchased from a seller in Tenterden, Kent after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed average mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-tenterden-kent/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "This very clean example Triumph Explorer 1200 motorcycle was another recent purchase completed by Bike Buyer UK in Tunbridge Wells, Kent. Sellers across the area regularly contact us when they want a trusted motorcycle buyer offering competitive trade prices without the hassle of private sales. Once the valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA paperwork online.",
    "replacement": "This very clean example Triumph Explorer 1200 motorcycle was another purchase completed by Bike Buyer UK in Tunbridge Wells, Kent. Sellers across the area regularly contact us when they want a trusted motorcycle buyer offering competitive trade prices without the hassle of private sales. Once the valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA paperwork online.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "Bike Buyer UK regularly purchases motorcycles and scooters from sellers throughout Kent, using fully equipped vans fitted with proper loading ramps, wheel chocks and motorcycle restraints to ensure safe transport. Once a valuation has been agreed for the motorcycle, payment is transferred securely before loading and the DVLA ownership transfer is completed online during collection.",
    "replacement": "Bike Buyer UK regularly purchases motorcycles and scooters from sellers throughout Kent, using fully equipped vans fitted with proper loading ramps, wheel chocks and motorcycle restraints to ensure safe transport. Once a valuation has been agreed for the motorcycle, payment is transferred securely before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-speed-triple-motorcycle-purchased-in-broadstairs-kent/",
    "previous": "We recently bought this properly used and maintained Triumph Speed Triple 1050 from a seller in Broadstairs who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "replacement": "We bought this properly used and maintained Triumph Speed Triple 1050 from a seller in Broadstairs who was looking for a trusted motorcycle buyer offering a realistic trade valuation. Bikes with higher mileage and genuine history remain in strong demand and we are always interested in similar examples across Kent. Free collection and DVLA V5 transfer were both handled as part of the sale.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-speed-triple-motorcycle-purchased-in-broadstairs-kent/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-street-triple-motorcycle-purchased-in-lancing-sussex/",
    "previous": "This tidy for the mileage Triumph Street Triple 675 motorcycle was another recent purchase completed by Bike Buyer UK in Lancing, Sussex. Sellers across the area regularly contact us when they want a trusted motorcycle buyer offering competitive trade prices without the hassle of private sales. Once the valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA paperwork online.",
    "replacement": "This tidy for the mileage Triumph Street Triple 675 motorcycle was another purchase completed by Bike Buyer UK in Lancing, Sussex. Sellers across the area regularly contact us when they want a trusted motorcycle buyer offering competitive trade prices without the hassle of private sales. Once the valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA paperwork online.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-street-triple-motorcycle-purchased-in-lancing-sussex/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-street-triple-motorcycle-purchased-in-lancing-sussex/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-hythe-hampshire-hampshire/",
    "previous": "This tidy example Triumph Street Twin 865 motorcycle was recently purchased from a seller in Hythe (Hampshire), Hampshire, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This tidy example Triumph Street Twin 865 motorcycle was purchased from a seller in Hythe (Hampshire), Hampshire, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-hythe-hampshire-hampshire/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-islington-london/",
    "previous": "This Triumph Street Twin 865 motorcycle was another recent purchase completed in Islington, London, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in properly used and maintained condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Triumph Street Twin 865 motorcycle was another purchase completed in Islington, London, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in properly used and maintained condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-islington-london/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-sevenoaks-kent/",
    "previous": "Another clean example purchased recently in Kent, this honest used example Triumph Street Twin 865 motorcycle was collected from Sevenoaks after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "replacement": "Another clean example purchased in Kent, this honest used example Triumph Street Twin 865 motorcycle was collected from Sevenoaks after the seller requested a motorcycle valuation online. At Bike Buyer UK we regularly buy bikes throughout the South East, offering competitive trade prices, free collection and secure bank transfer before loading. We also complete the DVLA V5 transfer online during collection to keep the process straightforward.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-sevenoaks-kent/",
    "previous": "Bike Buyer UK regularly purchases motorcycles and scooters from sellers throughout Kent, using fully equipped vans fitted with proper loading ramps, wheel chocks and motorcycle restraints to ensure safe transport. Once a valuation has been agreed for the motorcycle, payment is transferred securely before loading and the DVLA ownership transfer is completed online during collection.",
    "replacement": "Bike Buyer UK regularly purchases motorcycles and scooters from sellers throughout Kent, using fully equipped vans fitted with proper loading ramps, wheel chocks and motorcycle restraints to ensure safe transport. Once a valuation has been agreed for the motorcycle, payment is transferred securely before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-sevenoaks-kent/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes throughout Kent, including this good usable condition Triumph Street Twin 865 collected recently from Tunbridge Wells. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA transfer online during handover.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes throughout Kent, including this good usable condition Triumph Street Twin 865 collected from Tunbridge Wells. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA sale notification online during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-tunbridge-wells-kent/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-tiger-sport-660-motorcycle-purchased-in-battle-sussex/",
    "previous": "We Recently Purchased This Triumph Tiger Sport 660",
    "replacement": "We Purchased This Triumph Tiger Sport 660",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-tiger-sport-660-motorcycle-purchased-in-battle-sussex/",
    "previous": "We recently purchased this well-kept long-distance bike Triumph Tiger Sport 660 motorcycle in Battle, Sussex from a seller looking for a reliable motorcycle buyer who could move quickly. Bikes showing higher mileage and genuine condition like this remain popular and we regularly buy similar models across the area. Following an agreed valuation, we arranged free collection directly with the seller, completed payment by bank transfer and handled the DVLA V5 transfer online before leaving.",
    "replacement": "We purchased this well-kept long-distance bike Triumph Tiger Sport 660 motorcycle in Battle, Sussex from a seller looking for a reliable motorcycle buyer who could move quickly. Bikes showing higher mileage and genuine condition like this remain popular and we regularly buy similar models across the area. Following an agreed valuation, we arranged free collection directly with the seller, completed payment by bank transfer and handled the DVLA V5 transfer online before leaving.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-triumph-motorcycle/",
        "text": "Triumph"
      }
    ]
  },
  {
    "path": "/bike/triumph-tiger-sport-660-motorcycle-purchased-in-battle-sussex/",
    "previous": "Recently Purchased from a Seller in Battle, Sussex",
    "replacement": "Purchased from a Seller in Battle, Sussex",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/triumph-tiger-sport-660-motorcycle-purchased-in-battle-sussex/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/vepsa-gts-300-scooter-purchased-in-hackney-london/",
    "previous": "This Vespa GTS 300 scooter was another recent purchase completed in Hackney, London, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in well-used but practical scooter condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Vespa GTS 300 scooter was another purchase completed in Hackney, London, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in well-used but practical scooter condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-vespa-scooter/",
        "text": "Vespa"
      }
    ]
  },
  {
    "path": "/bike/vepsa-gts-300-scooter-purchased-in-hackney-london/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/vepsa-gts-300-scooter-purchased-in-hackney-london/",
    "previous": "Free Nationwide Vespa Scooter Collection",
    "replacement": "Free Mainland Vespa Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/vespa-gts-125-scooter-purchased-in-camberley-surrey/",
    "previous": "We purchased this well-kept bike Vespa GTS 125 recently from Camberley as part of our ongoing motorcycle buying across Surrey. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this well-kept bike Vespa GTS 125 from Camberley as part of our ongoing motorcycle buying across Surrey. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-vespa-scooter/",
        "text": "Vespa"
      }
    ]
  },
  {
    "path": "/bike/vespa-gts-125-scooter-purchased-in-camberley-surrey/",
    "previous": "Another Motorcycle Recently Purchased in Camberley",
    "replacement": "Another Motorcycle Purchased in Camberley",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/vespa-gts-125-scooter-purchased-in-camberley-surrey/",
    "previous": "Free Nationwide Vespa Scooter Collection",
    "replacement": "Free Mainland Vespa Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/vespa-sprint-125-scooter-purchased-in-lancing-sussex/",
    "previous": "We purchased this Vespa Sprint 125 scooter recently in Lancing, Sussex from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in clean example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Vespa Sprint 125 scooter in Lancing, Sussex from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in clean example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-vespa-scooter/",
        "text": "Vespa"
      }
    ]
  },
  {
    "path": "/bike/vespa-sprint-125-scooter-purchased-in-lancing-sussex/",
    "previous": "Free Nationwide Vespa Scooter Collection",
    "replacement": "Free Mainland Vespa Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/wk-bikes-scrambler-125-motorcycle-purchased-in-wandsworth-london/",
    "previous": "We purchased this WK Bikes Scrambler 125 motorcycle recently in Wandsworth, London from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in honest, tidy example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this WK Bikes Scrambler 125 motorcycle in Wandsworth, London from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in honest, tidy example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/wk-bikes-scrambler-125-motorcycle-purchased-in-wandsworth-london/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the DVLA paperwork online during handover.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Our process is designed to keep things simple, professional and transparent from start to finish. Once a valuation has been agreed for the motorcycle, we arrange free collection, transfer payment securely before loading and complete the applicable DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/wk-bikes-scrambler-125-motorcycle-purchased-in-wandsworth-london/",
    "previous": "Free Nationwide WK Bikes Motorcycle Collection",
    "replacement": "Free Mainland WK Bikes Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-fz1n-motorcycle-purchased-in-frimley-surrey/",
    "previous": "Bike Buyer UK Recently Purchased This Yamaha FZ1N",
    "replacement": "Bike Buyer UK Purchased This Yamaha FZ1N",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-fz1n-motorcycle-purchased-in-frimley-surrey/",
    "previous": "This honest used example Yamaha FZ1N 1000 motorcycle was recently purchased from a seller in Frimley, Surrey, showing higher mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This honest used example Yamaha FZ1N 1000 motorcycle was purchased from a seller in Frimley, Surrey, showing higher mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-fz1n-motorcycle-purchased-in-frimley-surrey/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-majesty-250-scooter-purchased-in-rochester-kent/",
    "previous": "This Yamaha Majesty 250 scooter was recently purchased in Rochester, Kent from a local seller looking for a reliable motorcycle buyer they could trust. The bike had average mileage for its type and was presented in clean example condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Yamaha Majesty 250 scooter was purchased in Rochester, Kent from a local seller looking for a reliable motorcycle buyer they could trust. The bike had average mileage for its type and was presented in clean example condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-majesty-250-scooter-purchased-in-rochester-kent/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-07-motorcycle-purchased-in-worthing-sussex/",
    "previous": "This Yamaha MT-07 700 motorcycle was recently purchased from a seller in Worthing, Sussex showing average mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "replacement": "This Yamaha MT-07 700 motorcycle was purchased from a seller in Worthing, Sussex showing average mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-mt-07-motorcycle-purchased-in-worthing-sussex/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-haslemere-surrey/",
    "previous": "This Yamaha MT-09 900 motorcycle came to us recently from Haslemere after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a clean example overall condition, it was a strong example of a model we regularly purchase across Surrey. Sellers looking to sell their motorcycle in Haslemere often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Yamaha MT-09 900 motorcycle came to us from Haslemere after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With average mileage and a clean example overall condition, it was a strong example of a model we regularly purchase across Surrey. Sellers looking to sell their motorcycle in Haslemere often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-haslemere-surrey/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-haslemere-surrey/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-petersfield-hampshire/",
    "previous": "This honest, tidy example Yamaha MT-09 900 motorcycle was recently purchased from a seller in Petersfield, Hampshire, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This honest, tidy example Yamaha MT-09 900 motorcycle was purchased from a seller in Petersfield, Hampshire, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-petersfield-hampshire/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-portsmouth-hampshire/",
    "previous": "We purchased this Yamaha MT-09 900 motorcycle recently in Portsmouth, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in good usable bike overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Yamaha MT-09 900 motorcycle in Portsmouth, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed higher mileage for its age and had been kept in good usable bike overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-portsmouth-hampshire/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-portsmouth-hampshire/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-125-motorcycle-purchased-in-feltham-london/",
    "previous": "This Yamaha MT-125 came to us recently from Feltham, London after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing low mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "replacement": "This Yamaha MT-125 came to us from Feltham, London after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing low mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-mt-125-motorcycle-purchased-in-feltham-london/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-125-motorcycle-purchased-in-lymington-hampshire/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this honest used example Yamaha MT-125 was collected from Lymington after the owner requested a motorcycle valuation online. The bike showed higher mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this honest used example Yamaha MT-125 was collected from Lymington after the owner requested a motorcycle valuation online. The bike showed higher mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-mt-125-motorcycle-purchased-in-lymington-hampshire/",
    "previous": "We regularly buy motorcycles and scooters across Hampshire, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Hampshire, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-mt-125-motorcycle-purchased-in-lymington-hampshire/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-chelsea-london/",
    "previous": "Bike Buyer UK Recently Purchased This Yamaha NMAX 125",
    "replacement": "Bike Buyer UK Purchased This Yamaha NMAX 125",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-chelsea-london/",
    "previous": "Another recent purchase completed in Chelsea, this clean example Yamaha NMAX 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "replacement": "Another purchase completed in Chelsea, this clean example Yamaha NMAX 125 was collected after the seller requested a fast online valuation. The owner wanted a straightforward alternative to a private sale and chose Bike Buyer UK for a professional service, competitive trade valuation and free collection once the deal had been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-chelsea-london/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-haywards-heath-sussex/",
    "previous": "Bike Buyer UK Recently Purchased This Yamaha NMAX 125",
    "replacement": "Bike Buyer UK Purchased This Yamaha NMAX 125",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-haywards-heath-sussex/",
    "previous": "This honest commuter scooter Yamaha NMAX 125 scooter was recently purchased from a seller in Haywards Heath, Sussex after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed higher mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "replacement": "This honest commuter scooter Yamaha NMAX 125 scooter was purchased from a seller in Haywards Heath, Sussex after they contacted Bike Buyer UK looking for a straightforward way to sell their bike locally. The motorcycle showed higher mileage for its age and had clearly been looked after properly. Once a competitive valuation had been agreed, we arranged free collection, completed payment before loading and handled the DVLA V5 transfer online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-haywards-heath-sussex/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-portsmouth-hampshire/",
    "previous": "This Yamaha NMAX 125 scooter came to us recently from Portsmouth, Hampshire after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Yamaha NMAX 125 scooter came to us from Portsmouth, Hampshire after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-portsmouth-hampshire/",
    "previous": "We regularly purchase used Yamaha motorcycles throughout Hampshire, including bikes collected recently from sellers based in Portsmouth. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "replacement": "We regularly purchase used Yamaha motorcycles throughout Hampshire, including bikes collected from sellers based in Portsmouth. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-portsmouth-hampshire/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-tmax-560-scooter-purchased-in-new-milton-hampshire/",
    "previous": "Bike Buyer UK Recently Purchased This Yamaha TMAX 560",
    "replacement": "Bike Buyer UK Purchased This Yamaha TMAX 560",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tmax-560-scooter-purchased-in-new-milton-hampshire/",
    "previous": "We purchased this Yamaha TMAX 560 scooter recently in New Milton, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in clean example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online with the owner during collection.",
    "replacement": "We purchased this Yamaha TMAX 560 scooter in New Milton, Hampshire from a seller looking to sell their bike quickly and securely. The motorcycle showed average mileage for its age and had been kept in clean example overall condition. Following valuation agreement, we arranged free collection and completed the DVLA sale notification with the owner during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tmax-560-scooter-purchased-in-new-milton-hampshire/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-tracer-700-motorcycle-purchased-in-hythe-hampshire-hampshire/",
    "previous": "This Yamaha Tracer 700 motorcycle came to us from Hythe (Hampshire), Hampshire after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With higher mileage and a well-used touring example overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Yamaha Tracer 700 motorcycle came to us from Hythe (Hampshire), Hampshire after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With higher mileage and a well-used touring example overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tracer-700-motorcycle-purchased-in-hythe-hampshire-hampshire/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-tracer-700-motorcycle-purchased-in-kingston-london/",
    "previous": "We purchased this properly used and maintained Yamaha Tracer 700 recently from Kingston as part of our ongoing motorcycle buying across London. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this properly used and maintained Yamaha Tracer 700 from Kingston as part of our ongoing motorcycle buying across London. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tracer-700-motorcycle-purchased-in-kingston-london/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-brighton-sussex/",
    "previous": "This Yamaha Tricity 125 scooter was recently purchased in Brighton, Sussex from a local seller looking for a reliable motorcycle buyer they could trust. The bike had low mileage for its type and was presented in tidy low-mileage bike condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Yamaha Tricity 125 scooter was purchased in Brighton, Sussex from a local seller looking for a reliable motorcycle buyer they could trust. The bike had low mileage for its type and was presented in tidy low-mileage bike condition overall. We agreed a fair trade valuation, arranged collection at a suitable time and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-brighton-sussex/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-brighton-sussex/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-cobham-surrey/",
    "previous": "This Yamaha Tricity 125 scooter came to us recently from Cobham, Surrey after the owner requested a fast motorcycle valuation online. The bike had higher mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Yamaha Tricity 125 scooter came to us from Cobham, Surrey after the owner requested a fast motorcycle valuation online. The bike had higher mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-cobham-surrey/",
    "previous": "Bike Buyer UK regularly purchases used Yamaha motorcycles throughout Surrey, including bikes collected recently from sellers based in Cobham. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "replacement": "Bike Buyer UK regularly purchases used Yamaha motorcycles throughout Surrey, including bikes collected from sellers based in Cobham. We buy a broad mix of motorbikes and scooters, from learner bikes and commuter scooters through to adventure motorcycles and larger touring machines. Sellers looking for a trusted motorcycle buyer often choose us because we provide realistic trade valuations and straightforward collections.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-cobham-surrey/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-rochester-kent/",
    "previous": "This Yamaha Tricity 125 scooter came to us recently from Rochester, Kent after the owner requested a fast motorcycle valuation online. The bike had higher mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Yamaha Tricity 125 scooter came to us from Rochester, Kent after the owner requested a fast motorcycle valuation online. The bike had higher mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tricity-125-scooter-purchased-in-rochester-kent/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-tricity-300-scooter-purchased-in-aylesford-kent/",
    "previous": "This Yamaha Tricity 300 scooter was recently bought from a seller in Aylesford, Kent who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed average mileage and was presented in tidy example condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "replacement": "This Yamaha Tricity 300 scooter was bought from a seller in Aylesford, Kent who wanted a quick and professional sale without dealing with tyre-kickers or private advertising. The bike showed average mileage and was presented in tidy example condition overall. Once the valuation had been agreed, we arranged free collection directly with the seller and completed payment before the bike left the driveway.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-tricity-300-scooter-purchased-in-aylesford-kent/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xmax-125-scooter-purchased-in-locks-heath-hampshire/",
    "previous": "Another recent purchase completed by Bike Buyer UK, this practical used scooter Yamaha XMAX 125 was collected from Locks Heath after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "replacement": "Another purchase completed by Bike Buyer UK, this practical used scooter Yamaha XMAX 125 was collected from Locks Heath after the owner requested a motorcycle valuation online. The bike showed average mileage and had clearly been maintained properly. Once the price had been agreed, we arranged free collection directly with the seller and completed payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xmax-125-scooter-purchased-in-locks-heath-hampshire/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xmax-250-scooter-purchased-in-feltham-london/",
    "previous": "This Yamaha XMAX 250 scooter was another recent purchase completed in Feltham, London, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in well-used but practical scooter condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Yamaha XMAX 250 scooter was another purchase completed in Feltham, London, where we regularly buy motorcycles and scooters from local sellers. The bike had higher mileage for its type and was presented in well-used but practical scooter condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-scooter/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xmax-250-scooter-purchased-in-feltham-london/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xsr-125-motorcycle-purchased-in-gravesend-kent/",
    "previous": "We recently collected this good usable condition Yamaha XSR 125 motorcycle from a seller in Gravesend who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "replacement": "We collected this good usable condition Yamaha XSR 125 motorcycle from a seller in Gravesend who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xsr-125-motorcycle-purchased-in-gravesend-kent/",
    "previous": "Another Motorcycle Recently Purchased in Gravesend",
    "replacement": "Another Motorcycle Purchased in Gravesend",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xsr-125-motorcycle-purchased-in-gravesend-kent/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xsr-700-kenny-roberts-motorcycle-purchased-in-gravesend-kent/",
    "previous": "This Yamaha XSR 700 Kenny Roberts 700 motorcycle was recently purchased in Gravesend, Kent with higher mileage and a well-kept overall condition. The seller was looking for a professional motorcycle buyer offering a fair trade valuation without the hassle of advertising the bike privately. At Bike Buyer UK we regularly buy motorcycles and scooters across the area, arranging free collection after purchase agreement and completing payment before the bike leaves the seller.",
    "replacement": "This Yamaha XSR 700 Kenny Roberts motorcycle was purchased in Gravesend, Kent with higher mileage and a well-kept overall condition. The seller was looking for a professional motorcycle buyer offering a fair trade valuation without the hassle of advertising the bike privately. At Bike Buyer UK we regularly buy motorcycles and scooters across the area, arranging free collection after purchase agreement and completing payment before the bike leaves the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xsr-700-kenny-roberts-motorcycle-purchased-in-gravesend-kent/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xsr-700-motorcycle-purchased-in-feltham-london/",
    "previous": "We Recently Purchased This Yamaha XSR 700",
    "replacement": "We Purchased This Yamaha XSR 700",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xsr-700-motorcycle-purchased-in-feltham-london/",
    "previous": "We purchased this very clean example Yamaha XSR 700 recently from Feltham as part of our ongoing motorcycle buying across London. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this very clean example Yamaha XSR 700 from Feltham as part of our ongoing motorcycle buying across London. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xsr-700-motorcycle-purchased-in-feltham-london/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xt-125-motorcycle-purchased-in-redhill-surrey/",
    "previous": "We Recently Purchased This Yamaha XT 125",
    "replacement": "We Purchased This Yamaha XT 125",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xt-125-motorcycle-purchased-in-redhill-surrey/",
    "previous": "We recently collected this well-used but looked after Yamaha XT 125 motorcycle from a seller in Redhill who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "replacement": "We collected this well-used but looked after Yamaha XT 125 motorcycle from a seller in Redhill who wanted a quick and professional alternative to selling privately. Like many people looking to sell a motorcycle locally, they wanted a straightforward process with competitive pricing, free collection and secure payment before the bike left the property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xt-125-motorcycle-purchased-in-redhill-surrey/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xv950r-motorcycle-purchased-in-sunbury-on-thames-surrey/",
    "previous": "We recently collected this good usable condition Yamaha XV950R 950 motorcycle from a seller in Sunbury-on-Thames, Surrey following a straightforward online valuation request. The owner wanted to sell their bike without the delays and uncertainty that can come with private sales. Once a valuation had been agreed, we arranged free collection at a suitable time, completed payment by bank transfer before loading and handled the DVLA V5 transfer online.",
    "replacement": "We collected this good usable condition Yamaha XV950R motorcycle from a seller in Sunbury-on-Thames, Surrey following a straightforward online valuation request. The owner wanted to sell their bike without the delays and uncertainty that can come with private sales. Once a valuation had been agreed, we arranged free collection at a suitable time, completed payment by bank transfer before loading and handled the DVLA V5 transfer online.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-xv950r-motorcycle-purchased-in-sunbury-on-thames-surrey/",
    "previous": "Another Motorcycle Recently Purchased in Sunbury-on-Thames",
    "replacement": "Another Motorcycle Purchased in Sunbury-on-Thames",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xv950r-motorcycle-purchased-in-sunbury-on-thames-surrey/",
    "previous": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start instead of inflated figures that later change during collection. Once agreed, we arrange free collection, complete payment before loading and handle the DVLA paperwork online.",
    "replacement": "Our team provides personal motorcycle valuations, free mainland collection and payment before loading. We believe in offering realistic trade valuations from the start with the details explained before you decide. Once agreed, we arrange free collection, complete payment before loading and help with the applicable DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-xv950r-motorcycle-purchased-in-sunbury-on-thames-surrey/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ybr-125-custom-motorcycle-purchased-in-walton-on-thames-surrey/",
    "previous": "This Yamaha YBR 125 Custom 125 motorcycle came to us recently from Walton-on-Thames, Surrey following a quick online valuation request. Bikes showing average mileage and genuine condition continue to attract strong interest, especially when sellers are looking for a professional motorcycle buyer offering competitive trade prices and free collection once a deal has been agreed.",
    "replacement": "This Yamaha YBR 125 Custom motorcycle came to us from Walton-on-Thames, Surrey following a quick online valuation request. Bikes showing average mileage and genuine condition continue to attract strong interest, especially when sellers are looking for a professional motorcycle buyer offering competitive trade prices and free collection once a deal has been agreed.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "unsupported claims"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ybr-125-custom-motorcycle-purchased-in-walton-on-thames-surrey/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ybr-125-custom-motorcycle-purchased-in-winchester-hampshire/",
    "previous": "This Yamaha YBR 125 Custom 125 motorcycle came to us recently from Winchester, Hampshire after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Yamaha YBR 125 Custom motorcycle came to us from Winchester, Hampshire after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ybr-125-custom-motorcycle-purchased-in-winchester-hampshire/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ybr-125-motorcycle-purchased-in-canterbury-kent/",
    "previous": "This Yamaha YBR 125 came to us recently from Canterbury, Kent after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "replacement": "This Yamaha YBR 125 came to us from Canterbury, Kent after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing average mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ybr-125-motorcycle-purchased-in-canterbury-kent/",
    "previous": "We regularly buy motorcycles and scooters across Kent, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Kent, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ybr-125-motorcycle-purchased-in-canterbury-kent/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ybr-125-motorcycle-purchased-in-redhill-surrey/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes throughout Surrey, including this properly used and maintained Yamaha YBR 125 collected recently from Redhill. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA transfer online during handover.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes throughout Surrey, including this properly used and maintained Yamaha YBR 125 collected from Redhill. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA sale notification online during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ybr-125-motorcycle-purchased-in-redhill-surrey/",
    "previous": "Recently Purchased from a Motorcycle Seller in Surrey",
    "replacement": "Purchased from a Motorcycle Seller in Surrey",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ybr-125-motorcycle-purchased-in-redhill-surrey/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-basingstoke-hampshire/",
    "previous": "This Yamaha YS 125 motorcycle came to us from Basingstoke, Hampshire after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With higher mileage and a honest used example overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA V5 transfer online during handover.",
    "replacement": "This Yamaha YS 125 motorcycle came to us from Basingstoke, Hampshire after the owner contacted Bike Buyer UK looking to sell their motorcycle quickly and securely. With higher mileage and a honest used example overall condition, it was exactly the type of bike we regularly purchase. Following valuation agreement, we arranged free collection and completed the DVLA sale notification during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-basingstoke-hampshire/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-cowplain-hampshire/",
    "previous": "We purchased this honest used example Yamaha YS 125 recently from Cowplain as part of our ongoing motorcycle buying across Hampshire. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "replacement": "We purchased this honest used example Yamaha YS 125 from Cowplain as part of our ongoing motorcycle buying across Hampshire. Bikes like this remain popular with riders and we regularly buy similar examples throughout the area. The seller received a competitive trade valuation, free collection once agreed and bank transfer payment before the bike was loaded onto the van.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-cowplain-hampshire/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-farnborough-hampshire/",
    "previous": "Bike Buyer UK Recently Purchased This Yamaha YS 125",
    "replacement": "Bike Buyer UK Purchased This Yamaha YS 125",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-farnborough-hampshire/",
    "previous": "This well-kept bike Yamaha YS 125 motorcycle was recently purchased from a seller in Farnborough, Hampshire, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This well-kept bike Yamaha YS 125 motorcycle was purchased from a seller in Farnborough, Hampshire, showing average mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-farnborough-hampshire/",
    "previous": "Another Motorcycle Recently Purchased in Farnborough",
    "replacement": "Another Motorcycle Purchased in Farnborough",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-farnborough-hampshire/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-feltham-london/",
    "previous": "Another recent purchase completed in London, this very clean example Yamaha YS 125 motorcycle was collected from Feltham after the seller contacted us looking to sell their bike quickly and professionally. Bikes like this are exactly the sort of motorcycles we buy every week across the South East. Once the valuation had been agreed, we arranged collection at a suitable time, transferred payment before loading and completed the DVLA V5 transfer online.",
    "replacement": "Another purchase completed in London, this very clean example Yamaha YS 125 motorcycle was collected from Feltham after the seller contacted us looking to sell their bike quickly and professionally. Bikes like this are exactly the sort of motorcycles we buy every week across the South East. Once the valuation had been agreed, we arranged collection at a suitable time, transferred payment before loading and completed the DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-feltham-london/",
    "previous": "Bike Buyer UK purchases used Yamaha motorcycles throughout London every week, including bikes collected recently from owners based in Feltham. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "replacement": "Bike Buyer UK purchases used Yamaha motorcycles throughout London every week, including bikes collected from owners based in Feltham. Whether someone is selling a commuter bike, learner scooter or larger touring motorcycle, we aim to provide realistic trade prices along with free collection and secure payment before transport takes place.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-feltham-london/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-broadstairs-kent/",
    "previous": "We regularly buy motorcycles, scooters and motorbikes throughout Kent, including this very clean example Yamaha YZF-R125 125 collected recently from Broadstairs. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA transfer online during handover.",
    "replacement": "We regularly buy motorcycles, scooters and motorbikes throughout Kent, including this very clean example Yamaha YZF-R125 collected from Broadstairs. The seller wanted a trusted motorcycle buyer who could complete the sale professionally without wasting time dealing with private enquiries. Following an agreed valuation, we arranged free collection, completed payment before loading and handled the DVLA sale notification online during handover.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-broadstairs-kent/",
    "previous": "Recently Purchased from a Motorcycle Seller in Kent",
    "replacement": "Purchased from a Motorcycle Seller in Kent",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-broadstairs-kent/",
    "previous": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and complete the DVLA ownership transfer online during handover.",
    "replacement": "Bike Buyer UK aims to provide a more professional and realistic alternative to automated motorcycle buying websites. Our team provides personal motorcycle valuations, free mainland collection and payment before loading. Once agreed, we arrange free collection, transfer payment before loading and explain the applicable DVLA sale-notification route during handover.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-broadstairs-kent/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-chiswick-london/",
    "previous": "This Yamaha YZF-R125 125 motorcycle was recently purchased from a seller in Chiswick, London showing average mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "replacement": "This Yamaha YZF-R125 motorcycle was purchased from a seller in Chiswick, London showing average mileage and genuine overall condition. We regularly buy motorcycles and scooters throughout the area and sellers often contact us when they want to avoid the hassle of advertising privately. Collection was arranged directly with the owner and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-chiswick-london/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-lewes-sussex/",
    "previous": "This Yamaha YZF-R125 125 motorcycle came to us recently from Lewes, Sussex after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "replacement": "This Yamaha YZF-R125 motorcycle came to us from Lewes, Sussex after the owner requested a fast motorcycle valuation online. The bike had average mileage for its age and had clearly been looked after properly. Like many sellers contacting Bike Buyer UK, they wanted to avoid the delays and uncertainty that often come with selling privately. We agreed a competitive trade price, arranged free collection and completed the DVLA paperwork online during collection.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-lewes-sussex/",
    "previous": "We regularly purchase used Yamaha motorcycles throughout Sussex, including bikes collected recently from sellers based in Lewes. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "replacement": "We regularly purchase used Yamaha motorcycles throughout Sussex, including bikes collected from sellers based in Lewes. Many owners contact Bike Buyer UK because they want a trusted motorcycle buyer offering competitive trade valuations, straightforward communication and a simpler alternative to selling privately online.",
    "occurrences": 1,
    "categories": [
      "undated recency"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-lewes-sussex/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-lewes-sussex/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-worthing-sussex/",
    "previous": "This properly used and maintained Yamaha YZF-R125 125 motorcycle was recently purchased from a seller in Worthing, Sussex, showing higher mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA V5 transfer online with the seller.",
    "replacement": "This properly used and maintained Yamaha YZF-R125 motorcycle was purchased from a seller in Worthing, Sussex, showing higher mileage for its type. The owner contacted Bike Buyer UK looking for a straightforward way to sell their motorcycle locally without the hassle of private adverts or timewasters. Once a competitive trade valuation had been agreed, we arranged free collection, transferred payment before loading and completed the DVLA sale notification with the seller.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation",
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-worthing-sussex/",
    "previous": "We regularly buy motorcycles and scooters across Sussex, helping sellers avoid the hassle and uncertainty that can come with private sales and unrealistic online offers. Our experienced buying team works from genuine market values rather than inflated guide prices, allowing us to offer fair and consistent valuations from the beginning. Collection is arranged directly with the seller, payment is transferred before loading and the DVLA ownership transfer is completed online.",
    "replacement": "We regularly buy motorcycles and scooters across Sussex, helping owners sell without arranging private advertisements or viewings. Our team reviews the motorcycle’s details, condition and history to explain a personal offer. Collection is arranged directly with the seller, payment is transferred before loading and the sale is reported to DVLA using the appropriate notification route.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r125-motorcycle-purchased-in-worthing-sussex/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r6-motorcycle-purchased-in-orpington-kent/",
    "previous": "This Yamaha YZF-R6 600 motorcycle came to us recently from Orpington after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With higher mileage and a good usable bike overall condition, it was a strong example of a model we regularly purchase across Kent. Sellers looking to sell their motorcycle in Orpington often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "replacement": "This Yamaha YZF-R6 600 motorcycle came to us from Orpington after the seller contacted Bike Buyer UK for a competitive motorcycle valuation. With higher mileage and a good usable bike overall condition, it was a strong example of a model we regularly purchase across Kent. Sellers looking to sell their motorcycle in Orpington often choose us because we keep the process simple, arrange free collection and complete payment before transport.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-yzf-r6-motorcycle-purchased-in-orpington-kent/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r6-motorcycle-purchased-in-swanley-kent/",
    "previous": "This Yamaha YZF-R6 600 came to us recently from Swanley, Kent after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing higher mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "replacement": "This Yamaha YZF-R6 600 came to us from Swanley, Kent after the owner contacted Bike Buyer UK for a competitive motorcycle valuation. Showing higher mileage and genuine overall condition, it was exactly the sort of example we regularly buy throughout the South East. Collection was arranged directly with the seller and payment was completed before loading.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-yzf-r6-motorcycle-purchased-in-swanley-kent/",
    "previous": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to offer realistic trade valuations based on current market demand, bike condition and specification rather than inflated online guide prices. Collection is arranged directly with the seller, payment is transferred before loading and DVLA paperwork is completed online.",
    "replacement": "Our team has extensive experience buying and selling used motorcycles across the South East. We aim to explain a personal offer based on the motorcycle’s condition, history, specification and available market information. Collection is arranged directly with the seller, payment is transferred before loading and the applicable DVLA sale-notification route is followed.",
    "occurrences": 1,
    "categories": [
      "DVLA facts",
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r6-motorcycle-purchased-in-swanley-kent/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/bike/yamaha-yzf-r6-motorcycle-purchased-in-woking-surrey/",
    "previous": "This Yamaha YZF-R6 600 motorcycle was another recent purchase completed in Woking, Surrey, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in well-kept bike condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "replacement": "This Yamaha YZF-R6 600 motorcycle was another purchase completed in Woking, Surrey, where we regularly buy motorcycles and scooters from local sellers. The bike had average mileage for its type and was presented in well-kept bike condition overall. Sellers looking for a professional motorcycle buyer often contact us because we provide realistic valuations, arrange free collection and complete payment before the bike leaves their property.",
    "occurrences": 1,
    "categories": [
      "undated recency",
      "purchase presentation"
    ],
    "replacementLinks": [
      {
        "href": "/sell-your-yamaha-motorcycle/",
        "text": "Yamaha"
      }
    ]
  },
  {
    "path": "/bike/yamaha-yzf-r6-motorcycle-purchased-in-woking-surrey/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/",
    "previous": "How we complete the DVLA transfer",
    "replacement": "How we complete the DVLA sale notification",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/after-the-sale/",
    "previous": "DVLA Ownership Transfer Processing",
    "replacement": "DVLA Sale Notification",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/after-the-sale/",
    "previous": "We submit the DVLA ownership transfer digitally at the time of collection.",
    "replacement": "The DVLA sale notification updates the vehicle record. Follow the applicable online or postal instructions and keep confirmation with the sale records.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/after-the-sale/",
    "previous": "Once DVLA processes the ownership change:",
    "replacement": "After DVLA records the sale:",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dealer-options/",
    "previous": "DVLA transfer included",
    "replacement": "DVLA sale notification included",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "DVLA Transfer & Paperwork Guide",
    "replacement": "DVLA Sale Notification & Paperwork Guide",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Selling a motorcycle or scooter involves more than just handing over the keys. It’s important that ownership is transferred correctly with the DVLA so you are no longer responsible for the vehicle.",
    "replacement": "Selling a motorcycle or scooter involves more than handing over the keys. Tell DVLA about the sale so its keeper records can be updated.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "At Bike Buyer UK, we make this part simple by handling the DVLA transfer for you as part of our service.",
    "replacement": "At Bike Buyer UK, we make this part simple by handling the DVLA sale notification for you as part of our service.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Below is everything you need to know about paperwork and ownership transfer.",
    "replacement": "Below are answers about the paperwork and DVLA notification involved in selling your motorcycle.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "It is not proof of ownership, but it is required to notify the DVLA when a vehicle is sold.",
    "replacement": "The V5C is not proof of ownership. It is needed for the online sale-notification service; a sale without it must be reported to DVLA by post.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "How Does The DVLA Transfer Work When Selling To Bike Buyer UK?",
    "replacement": "How Does The DVLA Sale Notification Work When Selling To Bike Buyer UK?",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "We complete the DVLA transfer digitally at the time of collection.",
    "replacement": "DVLA provides an online sale-notification service when the required V5C details are available. A sale without a logbook must be reported by post; follow the applicable DVLA instructions.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "This means:",
    "replacement": "For the applicable DVLA notification route:",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Ownership change is processed instantly",
    "replacement": "The sale is reported to DVLA for its keeper records",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "No paperwork needs to be posted",
    "replacement": "Follow the online or postal instructions that apply to the sale",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "No trips to the Post Office",
    "replacement": "A missing logbook requires notification by post",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Once the transfer is complete, legal responsibility for the motorcycle or scooter passes to us.",
    "replacement": "Keep a record of the sale and confirmation of the DVLA notification. Updating keeper records is not the same as proving legal ownership.",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "After the ownership transfer is submitted, the DVLA will send you confirmation by email or post depending on your chosen contact method.",
    "replacement": "Keep the DVLA confirmation of the sale notification with your sale records.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Responsibility has been transferred correctly",
    "replacement": "DVLA has been notified of the sale",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Applying for a replacement V5C (V62 form)",
    "replacement": "Check the GOV.UK replacement-logbook guidance for the appropriate application route",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Using alternative documentation in some cases",
    "replacement": "If sold without a V5C, notify DVLA by post with the required sale details",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "No.",
    "replacement": "Make sure DVLA is notified when your motorcycle is sold.",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "When selling to Bike Buyer UK, we handle the DVLA transfer for you during collection. You do not need to contact DVLA separately.",
    "replacement": "Make sure DVLA is notified of the sale and keep confirmation. Handing over the motorcycle alone does not update the DVLA record.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "This removes the risk of:",
    "replacement": "Check that you have:",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Forgetting to notify DVLA",
    "replacement": "Completed the required sale notification",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Being liable for tax or fines",
    "replacement": "Kept the sale date and buyer details",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Receiving parking penalties after sale",
    "replacement": "Retained confirmation and your sale records",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Once the DVLA transfer is completed:",
    "replacement": "After you notify DVLA of the sale:",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Apply to remove the private plate before sale",
    "replacement": "Apply to remove a private registration before selling the motorcycle",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Return the bike to its original registration number",
    "replacement": "Wait for your V778 retention document and new V5C before selling the motorcycle",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "This is not usually a problem.",
    "replacement": "Check any address discrepancy before arranging collection.",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "As long as:",
    "replacement": "Check the information you have:",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "We can still proceed with the sale.",
    "replacement": "Discuss any mismatch with the team and follow the relevant DVLA instructions before arranging the handover.",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Why Correct DVLA Transfer Is Important",
    "replacement": "Why Correct DVLA Sale Notification Is Important",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Failing to transfer ownership properly can result in:",
    "replacement": "Failing to notify DVLA of the sale can leave its records out of date. Keep sale evidence in case you receive:",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "Our digital transfer process ensures this is handled correctly at the point of sale.",
    "replacement": "Check the notification has been completed and retain confirmation alongside your sale records.",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "With Bike Buyer UK, paperwork and DVLA transfer are included as part of the service.",
    "replacement": "With Bike Buyer UK, paperwork and DVLA sale notification are included as part of the service.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "previous": "No posting forms. No waiting. No confusion.",
    "replacement": "Follow the appropriate DVLA notification route, including postal instructions where required.",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/fees-and-costs/",
    "previous": "Free Nationwide Collection",
    "replacement": "Free Mainland Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/faqs/fees-and-costs/",
    "previous": "Some buying platforms advertise “free services” but apply deductions later under admin or inspection costs.",
    "replacement": "Before accepting an offer, ask whether any fees apply and what information the offer assumes about the motorcycle.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "previous": "DVLA transfer is completed",
    "replacement": "DVLA sale notification is completed",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/payment-and-collection/",
    "previous": "At Bike Buyer UK, we make payment and collection simple, fast, and secure. Once you’ve accepted a valuation, everything is handled for you — from arranging collection to completing payment and DVLA transfer.",
    "replacement": "At Bike Buyer UK, we make payment and collection simple, fast, and secure. Once you’ve accepted a valuation, everything is handled for you — from arranging collection to completing payment and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/payment-and-collection/",
    "previous": "Complete the DVLA ownership transfer",
    "replacement": "Complete the DVLA sale notification",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/payment-and-collection/",
    "previous": "DVLA transfer confirmation is processed",
    "replacement": "DVLA sale notification confirmation is processed",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/problem-bikes/",
    "previous": "DVLA transfer completed",
    "replacement": "DVLA sale notification completed",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/safety-and-trust/",
    "previous": "Digital DVLA ownership transfer",
    "replacement": "DVLA sale notification",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/safety-and-trust/",
    "previous": "DVLA Transfer Protection",
    "replacement": "DVLA Sale Notification Protection",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/safety-and-trust/",
    "previous": "We complete the DVLA ownership transfer during collection.",
    "replacement": "We complete the DVLA sale notification during collection.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/safety-and-trust/",
    "previous": "DVLA transfer included",
    "replacement": "DVLA sale notification included",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/same-day-sales/",
    "previous": "DVLA transfer included",
    "replacement": "DVLA sale notification included",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/selling-process/",
    "previous": "Prepare DVLA ownership transfer",
    "replacement": "Prepare DVLA sale notification",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/selling-process/",
    "previous": "Step 5 — DVLA Transfer Completed For You",
    "replacement": "Step 5 — DVLA sale notification",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/selling-process/",
    "previous": "We complete the DVLA ownership transfer as part of the service.",
    "replacement": "We complete the DVLA sale notification as part of the service.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/selling-process/",
    "previous": "Many online buying platforms rely on inflated headline valuations followed by heavy deductions during inspection.",
    "replacement": "Compare what each valuation or offer represents, and ask the buyer to explain any proposed adjustment before deciding.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/valuations-and-pricing/",
    "previous": "At Bike Buyer UK, we take a transparent, realistic approach to pricing. Our valuations are based on real market data — not inflated headline figures designed to attract enquiries and then reduce the price later.",
    "replacement": "At Bike Buyer UK, our team reviews the motorcycle’s details, condition, history and available market information to explain a personal offer.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/valuations-and-pricing/",
    "previous": "In some cases, inflated initial prices are used to encourage customers to continue with the process. When the bike is inspected later, deductions are then applied to reduce the final offer.",
    "replacement": "A buying offer depends on the information supplied about the motorcycle. Explain its condition and any faults clearly, and ask the buyer to explain any proposed adjustment before agreeing to sell.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/valuations-and-pricing/",
    "previous": "No inflated headline offers",
    "replacement": "Personally reviewed offers",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/faqs/what-bikes-we-buy/",
    "previous": "DVLA transfer included",
    "replacement": "DVLA sale notification included",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/get-the-best-autotrader-bike-valuation-online-today/",
    "previous": "Many large buying platforms rely on automated registration lookups to generate instant valuations. These figures are often supplied by industry valuation providers and are based on historic data, original list prices, and broad market trends. This often doesn’t reflect what bikes are actually selling for today.",
    "replacement": "Online asking prices and estimated valuations can help with research, but they are not a confirmed offer for your own motorcycle. Its condition, mileage and history need to be considered.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/get-the-best-autotrader-bike-valuation-online-today/",
    "previous": "In high-demand markets or where stock is limited, some platforms will display inflated initial valuations to encourage customers to continue with the process. For example, a motorcycle initially valued at £6,000 may ultimately be reduced to £5,000 after inspection. In many cases, inspectors are incentivised or paid commission based on the deductions they identify.",
    "replacement": "When comparing a valuation with a buying offer, check what each figure represents and what information it assumes about your bike. Ask the buyer to explain any proposed adjustment before deciding.",
    "occurrences": 1,
    "categories": [
      "unsupported claims"
    ],
    "replacementLinks": []
  },
  {
    "path": "/get-the-best-autotrader-bike-valuation-online-today/",
    "previous": "This can lead to awkward conversations, wasted time, and disappointed sellers.",
    "replacement": "Clear information about the offer helps you decide whether the proposed sale works for you.",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/get-the-best-autotrader-bike-valuation-online-today/",
    "previous": "Free Nationwide Motorcycle Collection",
    "replacement": "Free Mainland Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/instant-free-motorbike-valuation-value-my-motorbike-free/",
    "previous": "Free Nationwide Motorcycle Collection",
    "replacement": "Free Mainland Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-my-bike-bognor-regis-easy-top-paying-solutions/",
    "previous": "Selling your motorbike without a V5 document can seem challenging, but it’s not impossible. Bike Buyer UK requires the original V5 document in the customer’s name to buy the motorbike or scooter. This document serves as proof of ownership and is essential for a smooth transaction.",
    "replacement": "If the V5C is missing, explain that before arranging the sale. The logbook records the registered keeper and is not proof of legal ownership. A sale without a logbook must be reported to DVLA by post.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-my-bike-in-east-sussex/",
    "previous": "Fast, secure payments and Worthing area collection.",
    "replacement": "Fast, secure payments and East Sussex area collection.",
    "occurrences": 1,
    "categories": [
      "geography"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-my-bike-in-east-sussex/",
    "previous": "EAST LONDON AREA COLLECTION",
    "replacement": "EAST SUSSEX AREA COLLECTION",
    "occurrences": 1,
    "categories": [
      "geography"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-my-bike-in-kent/",
    "previous": "Fast, secure payments and Worthing area collection.",
    "replacement": "Fast, secure payments and Kent area collection.",
    "occurrences": 1,
    "categories": [
      "geography"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-my-bike-in-kent/",
    "previous": "We operate all over Sussex, making it easy for you to sell your motorcycle, no matter where you are located.",
    "replacement": "We collect across Kent, making it easy for you to sell your motorcycle.",
    "occurrences": 1,
    "categories": [
      "geography"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-my-scooter-for-cash-today-quick-easy-service/",
    "previous": "Free Nationwide BMW Scooter Collection",
    "replacement": "Free Mainland BMW Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-aprilia-motorcycle/",
    "previous": "Free Nationwide Aprilia Motorcycle Collection",
    "replacement": "Free Mainland Aprilia Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-aprilia-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-aprilia-scooter/",
    "previous": "Free Nationwide Aprilia Scooter Collection",
    "replacement": "Free Mainland Aprilia Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-bmw-motorcycle/",
    "previous": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-bmw-motorcycle/",
    "previous": "Free Nationwide BMW Motorcycle Collection",
    "replacement": "Free Mainland BMW Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-bmw-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-bmw-scooter/",
    "previous": "Free Nationwide BMW Scooter Collection",
    "replacement": "Free Mainland BMW Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-bsa-motorcycle/",
    "previous": "Free Nationwide BSA Motorcycle Collection",
    "replacement": "Free Mainland BSA Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-ducati-motorcycle/",
    "previous": "Free Nationwide Ducati Motorcycle Collection",
    "replacement": "Free Mainland Ducati Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-harley-davidson-motorcycle/",
    "previous": "Free Nationwide Harley-Davidson Motorcycle Collection",
    "replacement": "Free Mainland Harley-Davidson Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-honda-motorcycle/",
    "previous": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-honda-motorcycle/",
    "previous": "Free Nationwide Honda Motorcycle Collection",
    "replacement": "Free Mainland Honda Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-honda-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-honda-scooter/",
    "previous": "Free Nationwide Honda Scooter Collection",
    "replacement": "Free Mainland Honda Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-husqvarna-motorcycle/",
    "previous": "Free Nationwide Husqvarna Motorcycle Collection",
    "replacement": "Free Mainland Husqvarna Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-indian-motorcycle/",
    "previous": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-indian-motorcycle/",
    "previous": "Free Nationwide Indian Motorcycle Collection",
    "replacement": "Free Mainland Indian Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-kawasaki-motorcycle/",
    "previous": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-kawasaki-motorcycle/",
    "previous": "Free Nationwide Kawasaki Motorcycle Collection",
    "replacement": "Free Mainland Kawasaki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-kawasaki-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-kawasaki-scooter/",
    "previous": "Free Nationwide Kawasaki Scooter Collection",
    "replacement": "Free Mainland Kawasaki Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-ktm-motorcycle/",
    "previous": "Free Nationwide KTM Motorcycle Collection",
    "replacement": "Free Mainland KTM Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-lambretta-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-lambretta-scooter/",
    "previous": "Free Nationwide Lambretta Scooter Collection",
    "replacement": "Free Mainland Lambretta Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-moto-guzzi-motorcycle/",
    "previous": "Free Nationwide Moto Guzzi Motorcycle Collection",
    "replacement": "Free Mainland Moto Guzzi Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-mutt-motorcycle/",
    "previous": "Free Nationwide Mutt Motorcycle Collection",
    "replacement": "Free Mainland Mutt Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-peugeot-motorcycle/",
    "previous": "Free Nationwide Peugeot Motorcycle Collection",
    "replacement": "Free Mainland Peugeot Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-peugeot-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-peugeot-scooter/",
    "previous": "Free Nationwide Peugeot Scooter Collection",
    "replacement": "Free Mainland Peugeot Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-piaggio-mp3/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-piaggio-mp3/",
    "previous": "Free Nationwide Piaggio MP3 Scooter Collection",
    "replacement": "Free Mainland Piaggio MP3 Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-piaggio-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-piaggio-scooter/",
    "previous": "Free Nationwide Piaggio Scooter Collection",
    "replacement": "Free Mainland Piaggio Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-royal-enfield-motorcycle/",
    "previous": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-royal-enfield-motorcycle/",
    "previous": "Free Nationwide Royal Enfield Motorcycle Collection",
    "replacement": "Free Mainland Royal Enfield Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-scooter-online-best-tips-for-selling-scooters-quickly/",
    "previous": "If your scooter is classified as Class 3, the new owner must notify the DVLA about the ownership change using specific forms. Ensuring all details are filled out correctly and the transaction is documented properly completes the sale process and transitions ownership smoothly.",
    "replacement": "DVLA provides guidance for notifying a vehicle sale or transfer. Check the requirements for the particular type of scooter and keep the sale details and any required notification confirmation.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-scooter-online-best-tips-for-selling-scooters-quickly/",
    "previous": "To finalize the sale, make sure to gather service records, the logbook, and issue a receipt. Don’t forget to notify the DVLA about the ownership change using the required forms for Class 3 scooters!",
    "replacement": "Gather the relevant vehicle documents and keep a record of the agreed sale. Check the applicable DVLA requirements for the type of scooter being sold.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-scooter/",
    "previous": "We also handle DVLA ownership transfer for complete peace of mind.",
    "replacement": "We also handle DVLA sale notification for complete peace of mind.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": [
      {
        "href": "https://www.bikebuyeruk.co.uk/faqs/dvla-and-paperwork/",
        "text": "DVLA sale notification"
      }
    ]
  },
  {
    "path": "/sell-your-suzuki-motorcycle/",
    "previous": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-suzuki-motorcycle/",
    "previous": "Free Nationwide Suzuki Motorcycle Collection",
    "replacement": "Free Mainland Suzuki Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-suzuki-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-suzuki-scooter/",
    "previous": "Free Nationwide Suzuki Scooter Collection",
    "replacement": "Free Mainland Suzuki Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-triumph-motorcycle/",
    "previous": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-triumph-motorcycle/",
    "previous": "Free Nationwide Triumph Motorcycle Collection",
    "replacement": "Free Mainland Triumph Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-vespa-scooter/",
    "previous": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your scooter, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-vespa-scooter/",
    "previous": "Free Nationwide Vespa Scooter Collection",
    "replacement": "Free Mainland Vespa Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-yamaha-motorcycle/",
    "previous": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to advertise your bike, arrange viewings or deal with time-wasters. We handle everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-yamaha-motorcycle/",
    "previous": "Free Nationwide Yamaha Motorcycle Collection",
    "replacement": "Free Mainland Yamaha Motorcycle Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-yamaha-scooter/",
    "previous": "There’s no need to list your scooter online, arrange viewings or deal with time-wasters. We manage everything from valuation through to collection and DVLA ownership transfer.",
    "replacement": "There’s no need to list your scooter online, arrange viewings or deal with time-wasters. We manage everything from valuation through to collection and DVLA sale notification.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/sell-your-yamaha-scooter/",
    "previous": "Free Nationwide Yamaha Scooter Collection",
    "replacement": "Free Mainland Yamaha Scooter Collection",
    "occurrences": 1,
    "categories": [],
    "replacementLinks": []
  },
  {
    "path": "/top-places-to-sell-my-motorbike-in-the-isle-of-wight-a-complete-guide/",
    "previous": "To finalize the sale, you’ll need to provide key documents, primarily the original V5 document (log book) registered in your name, proving ownership and essential for transfer.",
    "replacement": "Check that the motorcycle’s details and paperwork are accurate before agreeing the sale. The V5C records the registered keeper and is not proof of legal ownership. Explain any missing documents before arranging collection.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/top-tips-for-sell-my-bike-chichester-get-the-best-deal-today/",
    "previous": "Preparing your motorbike for sale ensures a smooth transaction. Gather all necessary documentation, including the V5 document. Having the original V5 document is essential for proving ownership and completing the sale. Ensure all paperwork is in order to prevent delays.",
    "replacement": "Gather the motorcycle’s paperwork, including the V5C if available, and check that the details are accurate. The V5C records the registered keeper; it does not prove legal ownership. Explain any missing documents before arranging the sale.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  },
  {
    "path": "/top-tips-to-successfully-sell-my-bike-horsham/",
    "previous": "Having the right documents in order ensures a smooth sale. Ensure your log book (V5C) is updated with your correct details before the sale. Provide the buyer with the green ‘new keeper’ slip from your log book to transfer ownership. Although a V5 log book is not always mandatory, it can provide proof of ownership and reassure potential buyers.",
    "replacement": "Check that your V5C details are correct before selling. Follow the DVLA instructions for the relevant sale or transfer, and keep confirmation with your sale records. The V5C records the registered keeper and is not proof of legal ownership.",
    "occurrences": 1,
    "categories": [
      "DVLA facts"
    ],
    "replacementLinks": []
  }
];
export const PHASE_TWO_FIELD_CORRECTIONS:readonly FieldCorrection[]=[
  {
    "path": "/about-us/our-unique-approach/",
    "field": "description",
    "previous": "See how Bike Buyer UK does things differently. We Buy Any Bike using real market data, fair valuations, no inflated prices, and no doorstep renegotiations.",
    "replacement": "See how Bike Buyer UK reviews each motorcycle personally, explains an offer, arranges mainland collection and confirms bank transfer before loading."
  },
  {
    "path": "/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/",
    "field": "description",
    "previous": "This AJS Cadwell 125 was recently purchased in Pagham, West Sussex by experienced motorcycle buyers offering realistic market-based trade valuations and free collection.",
    "replacement": "This AJS Cadwell 125 was purchased in Pagham, West Sussex by experienced motorcycle buyers offering realistic market-based trade valuations and free collection."
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "field": "title",
    "previous": "BMW C 400 GT motorcycle purchased in Farnham, Surrey - We Buy Any Bike",
    "replacement": "BMW C 400 GT scooter purchased in Farnham, Surrey - We Buy Any Bike"
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "field": "h1",
    "previous": "BMW C 400 GT motorcycle purchased in Farnham, Surrey",
    "replacement": "BMW C 400 GT scooter purchased in Farnham, Surrey"
  },
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "field": "description",
    "previous": "This BMW C 400 GT was recently purchased in Farnham, Surrey by experienced motorcycle buyers offering realistic market-based trade valuations and free collection.",
    "replacement": "This BMW C 400 GT was purchased in Farnham, Surrey by experienced scooter buyers offering realistic market-based trade valuations and free collection."
  },
  {
    "path": "/bike/bmw-g310r-motorcycle-purchased-in-sittingbourne-kent/",
    "field": "description",
    "previous": "This BMW G 310 R motorcycle was recently collected in Sittingbourne, Kent by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This BMW G 310 R motorcycle was collected in Sittingbourne, Kent by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/bmw-s1000r-motorcycle-purchased-in-virginia-water-surrey/",
    "field": "description",
    "previous": "This BMW S1000R was recently valued and purchased in Virginia Water by Bike Buyer UK with free collection and professional handling from start to finish.",
    "replacement": "This BMW S1000R was valued and purchased in Virginia Water by Bike Buyer UK with free collection and professional handling from start to finish."
  },
  {
    "path": "/bike/bsa-goldstar-650-motorcycle-purchased-in-tonbridge-kent/",
    "field": "description",
    "previous": "We recently collected this BSA Gold Star 650 motorcycle in Tonbridge using our professional motorcycle collection service with folding loading ramps and online paperwork handling.",
    "replacement": "We collected this BSA Gold Star 650 motorcycle in Tonbridge using our professional motorcycle collection service with folding loading ramps and online paperwork handling."
  },
  {
    "path": "/bike/harley-davidson-883-sportster-iron-motorcycle-purchased-in-harrow-london/",
    "field": "description",
    "previous": "We recently collected this Harley-Davidson 883 Sportster Iron motorcycle in Harrow using our professional motorcycle collection service with folding loading ramps and online paperwork handling.",
    "replacement": "We collected this Harley-Davidson 883 Sportster Iron motorcycle in Harrow using our professional motorcycle collection service with folding loading ramps and online paperwork handling."
  },
  {
    "path": "/bike/honda-cb125f-motorcycle-purchased-in-egham-surrey/",
    "field": "description",
    "previous": "Bike Buyer UK recently purchased this Honda CB125F from a seller in Egham using our professional motorcycle valuation and collection service.",
    "replacement": "Bike Buyer UK purchased this Honda CB125F from a seller in Egham using our professional motorcycle valuation and collection service."
  },
  {
    "path": "/bike/honda-cb500f-motorcycle-purchased-in-cobham-surrey/",
    "field": "description",
    "previous": "Bike Buyer UK recently bought this Honda CB500F in Cobham from a local seller looking for a straightforward way to sell a used motorcycle without private advertising.",
    "replacement": "Bike Buyer UK bought this Honda CB500F in Cobham from a local seller looking for a straightforward way to sell a used motorcycle without private advertising."
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-ealing-london/",
    "field": "description",
    "previous": "This Honda CB500X was recently valued and purchased in Ealing by Bike Buyer UK with free collection and professional handling from start to finish.",
    "replacement": "This Honda CB500X was valued and purchased in Ealing by Bike Buyer UK with free collection and professional handling from start to finish."
  },
  {
    "path": "/bike/honda-cb500x-motorcycle-purchased-in-uckfield-sussex/",
    "field": "description",
    "previous": "This Honda CB500X was recently purchased in Uckfield, Sussex by experienced motorcycle buyers offering realistic market-based trade valuations and free collection.",
    "replacement": "This Honda CB500X was purchased in Uckfield, Sussex by experienced motorcycle buyers offering realistic market-based trade valuations and free collection."
  },
  {
    "path": "/bike/honda-cb750-hornet-motorcycle-purchased-in-lymington-hampshire/",
    "field": "description",
    "previous": "This Honda CB750 Hornet motorcycle was recently collected in Lymington, Hampshire by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This Honda CB750 Hornet motorcycle was collected in Lymington, Hampshire by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/honda-cbr-125-motorcycle-purchased-in-ringwood-hampshire/",
    "field": "description",
    "previous": "Bike Buyer UK recently bought this Honda CBR 125 in Ringwood from a local seller looking for a straightforward way to sell a used motorcycle without private advertising.",
    "replacement": "Bike Buyer UK bought this Honda CBR 125 in Ringwood from a local seller looking for a straightforward way to sell a used motorcycle without private advertising."
  },
  {
    "path": "/bike/honda-cbr1000rr-motorcycle-purchased-in-folkestone-kent/",
    "field": "description",
    "previous": "Bike Buyer UK recently bought this Honda CBR1000RR in Folkestone from a local seller looking for a straightforward way to sell a used motorcycle without private advertising.",
    "replacement": "Bike Buyer UK bought this Honda CBR1000RR in Folkestone from a local seller looking for a straightforward way to sell a used motorcycle without private advertising."
  },
  {
    "path": "/bike/honda-forza-750-scooter-purchased-in-croydon-london/",
    "field": "description",
    "previous": "Bike Buyer UK recently bought this Honda Forza 750 in Croydon from a local seller looking for a straightforward way to sell a used motorcycle without private advertising.",
    "replacement": "Bike Buyer UK bought this Honda Forza 750 in Croydon from a local seller looking for a straightforward way to sell a used motorcycle without private advertising."
  },
  {
    "path": "/bike/honda-gl1800-goldwing-motorcycle-purchased-in-alton-hampshire/",
    "field": "description",
    "previous": "We recently purchased this Honda GL1800 Goldwing motorcycle in Alton from a local owner looking for a simple and professional motorcycle buying service.",
    "replacement": "We purchased this Honda GL1800 Goldwing motorcycle in Alton from a local owner looking for a simple and professional motorcycle buying service."
  },
  {
    "path": "/bike/honda-msx-125-grom-motorcycle-purchased-in-romford-london/",
    "field": "description",
    "previous": "This Honda MSX 125 Grom motorcycle was recently collected in Romford, London by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This Honda MSX 125 Grom motorcycle was collected in Romford, London by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/honda-nc750x-motorcycle-purchased-in-dover-kent/",
    "field": "description",
    "previous": "This Honda NC750X was recently valued and purchased in Dover by Bike Buyer UK with free collection and professional handling from start to finish.",
    "replacement": "This Honda NC750X was valued and purchased in Dover by Bike Buyer UK with free collection and professional handling from start to finish."
  },
  {
    "path": "/bike/honda-pcx-125-scooter-purchased-in-snodland-kent/",
    "field": "description",
    "previous": "This Honda PCX 125 motorcycle was recently collected in Snodland, Kent by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This Honda PCX 125 motorcycle was collected in Snodland, Kent by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/honda-x-adv-750-scooter-purchased-in-wood-green-london/",
    "field": "description",
    "previous": "Bike Buyer UK recently purchased this Honda X-ADV 750 from a seller in Wood Green using our professional motorcycle valuation and collection service.",
    "replacement": "Bike Buyer UK purchased this Honda X-ADV 750 from a seller in Wood Green using our professional motorcycle valuation and collection service."
  },
  {
    "path": "/bike/kawasaki-er6-n-motorcycle-purchased-in-brighton-sussex/",
    "field": "description",
    "previous": "We recently collected this Kawasaki ER-6n motorcycle in Brighton using our professional motorcycle collection service with folding loading ramps and online paperwork handling.",
    "replacement": "We collected this Kawasaki ER-6n motorcycle in Brighton using our professional motorcycle collection service with folding loading ramps and online paperwork handling."
  },
  {
    "path": "/bike/mutt-fat-sabbeth-125-motorcycle-purchased-in-canterbury-kent/",
    "field": "description",
    "previous": "Bike Buyer UK recently purchased this Mutt Fat Sabbath 125 from a seller in Canterbury using our professional motorcycle valuation and collection service.",
    "replacement": "Bike Buyer UK purchased this Mutt Fat Sabbath 125 from a seller in Canterbury using our professional motorcycle valuation and collection service."
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "field": "title",
    "previous": "Peugeot Tweet 125 motorcycle purchased in Totton, Hampshire - We Buy Any Bike",
    "replacement": "Peugeot Tweet 125 scooter purchased in Totton, Hampshire - We Buy Any Bike"
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "field": "h1",
    "previous": "Peugeot Tweet 125 motorcycle purchased in Totton, Hampshire",
    "replacement": "Peugeot Tweet 125 scooter purchased in Totton, Hampshire"
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "field": "description",
    "previous": "This Peugeot Tweet 125 was recently purchased in Totton, Hampshire by experienced motorcycle buyers offering realistic market-based trade valuations and free collection.",
    "replacement": "This Peugeot Tweet 125 was purchased in Totton, Hampshire by experienced scooter buyers offering realistic market-based trade valuations and free collection."
  },
  {
    "path": "/bike/piaggio-mp3-500-scooter-purchased-in-whiteley-hampshire/",
    "field": "description",
    "previous": "This Piaggio MP3 500 motorcycle was recently collected in Whiteley, Hampshire by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This Piaggio MP3 500 motorcycle was collected in Whiteley, Hampshire by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/royal-enfield-guerella-450-motorcycle-purchased-in-newhaven-sussex/",
    "field": "description",
    "previous": "Bike Buyer UK recently purchased this Royal Enfield Guerrilla 450 from a seller in Newhaven using our professional motorcycle valuation and collection service.",
    "replacement": "Bike Buyer UK purchased this Royal Enfield Guerrilla 450 from a seller in Newhaven using our professional motorcycle valuation and collection service."
  },
  {
    "path": "/bike/sinnis-apache-125-motorcycle-purchased-in-haywards-heath-sussex/",
    "field": "description",
    "previous": "This Sinnis Apache 125 motorcycle was recently collected in Haywards Heath, Sussex by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This Sinnis Apache 125 motorcycle was collected in Haywards Heath, Sussex by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/sinnis-gpx-125-motorcycle-purchased-in-aldershot-hampshire/",
    "field": "description",
    "previous": "Bike Buyer UK recently purchased this Sinnis GPX 125 from a seller in Aldershot using our professional motorcycle valuation and collection service.",
    "replacement": "Bike Buyer UK purchased this Sinnis GPX 125 from a seller in Aldershot using our professional motorcycle valuation and collection service."
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-alton-hampshire/",
    "field": "description",
    "previous": "We recently purchased this Sinnis Terrain 125 motorcycle in Alton from a local owner looking for a simple and professional motorcycle buying service.",
    "replacement": "We purchased this Sinnis Terrain 125 motorcycle in Alton from a local owner looking for a simple and professional motorcycle buying service."
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-bishops-waltham-hampshire/",
    "field": "description",
    "previous": "We recently collected this Sinnis Terrain 125 motorcycle in Bishop's Waltham using our professional motorcycle collection service with folding loading ramps and online paperwork handling.",
    "replacement": "We collected this Sinnis Terrain 125 motorcycle in Bishop's Waltham using our professional motorcycle collection service with folding loading ramps and online paperwork handling."
  },
  {
    "path": "/bike/sinnis-terrain-125-motorcycle-purchased-in-staines-upon-thames-surrey/",
    "field": "description",
    "previous": "This Sinnis Terrain 125 was recently purchased in Staines-upon-Thames, Surrey by experienced motorcycle buyers offering realistic market-based trade valuations and free collection.",
    "replacement": "This Sinnis Terrain 125 was purchased in Staines-upon-Thames, Surrey by experienced motorcycle buyers offering realistic market-based trade valuations and free collection."
  },
  {
    "path": "/bike/suzuki-gsxr-125-motorcycle-purchased-in-ramsgate-kent/",
    "field": "description",
    "previous": "Bike Buyer UK recently purchased this Suzuki GSX-R125 from a seller in Ramsgate using our professional motorcycle valuation and collection service.",
    "replacement": "Bike Buyer UK purchased this Suzuki GSX-R125 from a seller in Ramsgate using our professional motorcycle valuation and collection service."
  },
  {
    "path": "/bike/triumph-explorer-motorcycle-purchased-in-tunbridge-wells-kent/",
    "field": "description",
    "previous": "We recently purchased this Triumph Explorer motorcycle in Tunbridge Wells from a local owner looking for a simple and professional motorcycle buying service.",
    "replacement": "We purchased this Triumph Explorer motorcycle in Tunbridge Wells from a local owner looking for a simple and professional motorcycle buying service."
  },
  {
    "path": "/bike/triumph-speed-triple-motorcycle-purchased-in-broadstairs-kent/",
    "field": "description",
    "previous": "We recently purchased this Triumph Speed Triple motorcycle in Broadstairs from a local owner looking for a simple and professional motorcycle buying service.",
    "replacement": "We purchased this Triumph Speed Triple motorcycle in Broadstairs from a local owner looking for a simple and professional motorcycle buying service."
  },
  {
    "path": "/bike/triumph-street-triple-motorcycle-purchased-in-lancing-sussex/",
    "field": "description",
    "previous": "This Triumph Street Triple was recently valued and purchased in Lancing by Bike Buyer UK with free collection and professional handling from start to finish.",
    "replacement": "This Triumph Street Triple was valued and purchased in Lancing by Bike Buyer UK with free collection and professional handling from start to finish."
  },
  {
    "path": "/bike/triumph-street-twin-motorcycle-purchased-in-sevenoaks-kent/",
    "field": "description",
    "previous": "We recently collected this Triumph Street Twin motorcycle in Sevenoaks using our professional motorcycle collection service with folding loading ramps and online paperwork handling.",
    "replacement": "We collected this Triumph Street Twin motorcycle in Sevenoaks using our professional motorcycle collection service with folding loading ramps and online paperwork handling."
  },
  {
    "path": "/bike/triumph-tiger-sport-660-motorcycle-purchased-in-battle-sussex/",
    "field": "description",
    "previous": "This Triumph Tiger Sport 660 was recently valued and purchased in Battle by Bike Buyer UK with free collection and professional handling from start to finish.",
    "replacement": "This Triumph Tiger Sport 660 was valued and purchased in Battle by Bike Buyer UK with free collection and professional handling from start to finish."
  },
  {
    "path": "/bike/vepsa-gts-300-scooter-purchased-in-hackney-london/",
    "field": "description",
    "previous": "This Vespa GTS 300 was recently purchased in Hackney, London by experienced motorcycle buyers offering realistic market-based trade valuations and free collection.",
    "replacement": "This Vespa GTS 300 was purchased in Hackney, London by experienced motorcycle buyers offering realistic market-based trade valuations and free collection."
  },
  {
    "path": "/bike/wk-bikes-scrambler-125-motorcycle-purchased-in-wandsworth-london/",
    "field": "description",
    "previous": "This WK Bikes Scrambler 125 motorcycle was recently collected in Wandsworth, London by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This WK Bikes Scrambler 125 motorcycle was collected in Wandsworth, London by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/yamaha-mt-07-motorcycle-purchased-in-worthing-sussex/",
    "field": "description",
    "previous": "Bike Buyer UK recently bought this Yamaha MT-07 in Worthing from a local seller looking for a straightforward way to sell a used motorcycle without private advertising.",
    "replacement": "Bike Buyer UK bought this Yamaha MT-07 in Worthing from a local seller looking for a straightforward way to sell a used motorcycle without private advertising."
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-haslemere-surrey/",
    "field": "description",
    "previous": "Bike Buyer UK recently purchased this Yamaha MT-09 from a seller in Haslemere using our professional motorcycle valuation and collection service.",
    "replacement": "Bike Buyer UK purchased this Yamaha MT-09 from a seller in Haslemere using our professional motorcycle valuation and collection service."
  },
  {
    "path": "/bike/yamaha-mt-09-motorcycle-purchased-in-petersfield-hampshire/",
    "field": "description",
    "previous": "We recently collected this Yamaha MT-09 motorcycle in Petersfield using our professional motorcycle collection service with folding loading ramps and online paperwork handling.",
    "replacement": "We collected this Yamaha MT-09 motorcycle in Petersfield using our professional motorcycle collection service with folding loading ramps and online paperwork handling."
  },
  {
    "path": "/bike/yamaha-nmax-125-scooter-purchased-in-chelsea-london/",
    "field": "description",
    "previous": "This Yamaha NMAX 125 was recently purchased in Chelsea, London by experienced motorcycle buyers offering realistic market-based trade valuations and free collection.",
    "replacement": "This Yamaha NMAX 125 was purchased in Chelsea, London by experienced motorcycle buyers offering realistic market-based trade valuations and free collection."
  },
  {
    "path": "/bike/yamaha-tracer-700-motorcycle-purchased-in-hythe-hampshire-hampshire/",
    "field": "description",
    "previous": "This Yamaha Tracer 700 motorcycle was recently collected in Hythe (Hampshire), Hampshire by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This Yamaha Tracer 700 motorcycle was collected in Hythe (Hampshire), Hampshire by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/yamaha-tricity-300-scooter-purchased-in-aylesford-kent/",
    "field": "description",
    "previous": "This Yamaha Tricity 300 motorcycle was recently collected in Aylesford, Kent by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This Yamaha Tricity 300 motorcycle was collected in Aylesford, Kent by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/bike/yamaha-ybr-125-motorcycle-purchased-in-canterbury-kent/",
    "field": "description",
    "previous": "We recently purchased this Yamaha YBR 125 motorcycle in Canterbury from a local owner looking for a simple and professional motorcycle buying service.",
    "replacement": "We purchased this Yamaha YBR 125 motorcycle in Canterbury from a local owner looking for a simple and professional motorcycle buying service."
  },
  {
    "path": "/bike/yamaha-ys-125-motorcycle-purchased-in-basingstoke-hampshire/",
    "field": "description",
    "previous": "This Yamaha YS 125 motorcycle was recently collected in Basingstoke, Hampshire by trusted motorcycle buyers with years of experience valuing and purchasing used bikes.",
    "replacement": "This Yamaha YS 125 motorcycle was collected in Basingstoke, Hampshire by trusted motorcycle buyers with years of experience valuing and purchasing used bikes."
  },
  {
    "path": "/faqs/dvla-and-paperwork/",
    "field": "description",
    "previous": "Learn how DVLA transfer works when selling your motorcycle or scooter. What documents you need, how ownership is changed and how we handle paperwork for you.",
    "replacement": "Understand the V5C, DVLA sale notifications and the appropriate online or postal route when selling your motorcycle or scooter."
  },
  {
    "path": "/faqs/safety-and-trust/",
    "field": "description",
    "previous": "Learn how to sell your motorcycle or scooter safely. Discover how Bike Buyer UK protects sellers with secure payment, DVLA transfer and trusted buying process.",
    "replacement": "Learn how to sell your motorcycle or scooter safely. Discover how Bike Buyer UK protects sellers with secure payment, DVLA sale notification and trusted buying process."
  },
  {
    "path": "/faqs/selling-process/",
    "field": "description",
    "previous": "Learn how to sell your motorcycle or scooter with Bike Buyer UK. Simple valuation, fast payment, free collection and full DVLA transfer included.",
    "replacement": "See how to request a personal motorcycle or scooter offer, arrange mainland collection and confirm bank transfer before loading, with guidance on the DVLA sale notification."
  },
  {
    "path": "/bike-model/cb125f/",
    "field": "h1",
    "previous": "Cb125f models we have purchased",
    "replacement": "Honda CB125F motorcycles we've bought"
  },
  {
    "path": "/bike-model/cb125f/",
    "field": "title",
    "previous": "Cb125f Archives - We Buy Any Bike",
    "replacement": "Honda CB125F motorcycles we've bought | Bike Buyer UK"
  },
  {
    "path": "/bike-model/cb125r/",
    "field": "h1",
    "previous": "Cb125r models we have purchased",
    "replacement": "Honda CB125R motorcycles we've bought"
  },
  {
    "path": "/bike-model/cb125r/",
    "field": "title",
    "previous": "Cb125r Archives - We Buy Any Bike",
    "replacement": "Honda CB125R motorcycles we've bought | Bike Buyer UK"
  },
  {
    "path": "/bike-model/cb500x/",
    "field": "h1",
    "previous": "CB500X models we have purchased",
    "replacement": "Honda CB500X motorcycles we've bought"
  },
  {
    "path": "/bike-model/cb500x/",
    "field": "title",
    "previous": "CB500X Archives - We Buy Any Bike",
    "replacement": "Honda CB500X motorcycles we've bought | Bike Buyer UK"
  },
  {
    "path": "/bike-model/honda/",
    "field": "h1",
    "previous": "Honda models we have purchased",
    "replacement": "Honda motorcycles and scooters we've bought"
  },
  {
    "path": "/bike-model/honda/",
    "field": "title",
    "previous": "Honda Archives - We Buy Any Bike",
    "replacement": "Honda motorcycles and scooters we've bought | Bike Buyer UK"
  },
  {
    "path": "/bike-model/yamaha/",
    "field": "h1",
    "previous": "Yamaha models we have purchased",
    "replacement": "Yamaha motorcycles and scooters we've bought"
  },
  {
    "path": "/bike-model/yamaha/",
    "field": "title",
    "previous": "Yamaha Archives - We Buy Any Bike",
    "replacement": "Yamaha motorcycles and scooters we've bought | Bike Buyer UK"
  },
  {
    "path": "/bike-model/sinnis/",
    "field": "h1",
    "previous": "Sinnis models we have purchased",
    "replacement": "Sinnis motorcycles we've bought"
  },
  {
    "path": "/bike-model/sinnis/",
    "field": "title",
    "previous": "Sinnis Archives - We Buy Any Bike",
    "replacement": "Sinnis motorcycles we've bought | Bike Buyer UK"
  }
];
export const PHASE_TWO_IMAGE_COPY_CORRECTIONS:readonly FieldCorrection[]=[
  {
    "path": "/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/",
    "field": "alt",
    "previous": "Photograph of bmw c400gt motorcycle purchased in Farnham, Surrey",
    "replacement": "Photograph of bmw c400gt scooter purchased in Farnham, Surrey"
  },
  {
    "path": "/bike/peugeot-tweet-125-motorcycle-purchased-in-totton-hampshire/",
    "field": "alt",
    "previous": "Photograph of peugeot tweet 125 motorcycle purchased in Totton, Hampshire",
    "replacement": "Photograph of peugeot tweet 125 scooter purchased in Totton, Hampshire"
  }
];
export const PHASE_TWO_PILOT_INTRODUCTIONS:readonly IntroCorrection[]=[
  {
    "path": "/bike-model/cb125f/",
    "previous": [
      {
        "tag": "p",
        "text": "Please see below for the cb125f models we have bought.",
        "links": []
      }
    ],
    "replacement": [
      {
        "tag": "p",
        "text": "Explore Honda CB125F motorcycles we have bought in Egham, Romford, Totton and Walthamstow. Each purchase page shows the motorcycle’s original photograph and its recorded collection location.",
        "links": []
      },
      {
        "tag": "p",
        "text": "These four purchases are examples of individual motorcycles, rather than a guide price for every CB125F. Start with the Egham purchase or the Walthamstow purchase, then browse the remaining records below.",
        "links": [
          {
            "href": "/bike/honda-cb125f-motorcycle-purchased-in-egham-surrey/",
            "text": "Egham purchase"
          },
          {
            "href": "/bike/honda-cb125f-motorcycle-purchased-in-walthamstow-london/",
            "text": "Walthamstow purchase"
          }
        ]
      },
      {
        "tag": "p",
        "text": "Selling your own CB125F? Read about selling a Honda motorcycle or request a personal valuation using your bike’s details.",
        "links": [
          {
            "href": "/sell-your-honda-motorcycle/",
            "text": "selling a Honda motorcycle"
          },
          {
            "href": "/get-a-valuation/",
            "text": "request a personal valuation"
          }
        ]
      }
    ],
    "expectedPurchases": [
      "/bike/honda-cb125f-motorcycle-purchased-in-egham-surrey/",
      "/bike/honda-cb125f-motorcycle-purchased-in-romford-london/",
      "/bike/honda-cb125f-motorcycle-purchased-in-totton-hampshire/",
      "/bike/honda-cb125f-motorcycle-purchased-in-walthamstow-london/"
    ]
  },
  {
    "path": "/bike-model/cb125r/",
    "previous": [
      {
        "tag": "p",
        "text": "Please see below for the cb125r models we have bought.",
        "links": []
      }
    ],
    "replacement": [
      {
        "tag": "p",
        "text": "These Honda CB125R purchase stories cover motorcycles collected in Feltham, Havant, Lee-on-the-Solent and Woking. Open a record to see the photographed bike and the details recorded for that purchase.",
        "links": []
      },
      {
        "tag": "p",
        "text": "The Havant purchase and Woking purchase show two of the four CB125Rs in this collection. Use the collection links to explore the actual motorcycles and their locations.",
        "links": [
          {
            "href": "/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/",
            "text": "Havant purchase"
          },
          {
            "href": "/bike/honda-cb125r-motorcycle-purchased-in-woking-surrey/",
            "text": "Woking purchase"
          }
        ]
      },
      {
        "tag": "p",
        "text": "This gallery records past purchases. For the current buying service, visit our Honda motorcycle page or tell us about your CB125R for a personal offer.",
        "links": [
          {
            "href": "/sell-your-honda-motorcycle/",
            "text": "Honda motorcycle page"
          },
          {
            "href": "/get-a-valuation/",
            "text": "tell us about your CB125R"
          }
        ]
      }
    ],
    "expectedPurchases": [
      "/bike/honda-cb125r-motorcycle-purchased-in-feltham-london/",
      "/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/",
      "/bike/honda-cb125r-motorcycle-purchased-in-lee-on-the-solent-hampshire/",
      "/bike/honda-cb125r-motorcycle-purchased-in-woking-surrey/"
    ]
  },
  {
    "path": "/bike-model/cb500x/",
    "previous": [
      {
        "tag": "p",
        "text": "Please see below for the CB500X models we have bought.",
        "links": []
      }
    ],
    "replacement": [
      {
        "tag": "p",
        "text": "Browse six Honda CB500X motorcycles we have bought in Ealing, Eastleigh, Folkestone, Harrow, Herne Bay and Uckfield. The linked stories retain the original motorcycle photographs and recorded collection locations.",
        "links": []
      },
      {
        "tag": "p",
        "text": "Examples include the CB500X collected in Folkestone and the CB500X collected in Uckfield. Each record describes one motorcycle; it is not an advertised price or a promise of what another CB500X will be worth.",
        "links": [
          {
            "href": "/bike/honda-cb500x-motorcycle-purchased-in-folkestone-kent/",
            "text": "CB500X collected in Folkestone"
          },
          {
            "href": "/bike/honda-cb500x-motorcycle-purchased-in-uckfield-sussex/",
            "text": "CB500X collected in Uckfield"
          }
        ]
      },
      {
        "tag": "p",
        "text": "If you want to sell a Honda motorcycle, our buying page explains the service. You can also request a personal valuation with your model, mileage, condition and history.",
        "links": [
          {
            "href": "/sell-your-honda-motorcycle/",
            "text": "sell a Honda motorcycle"
          },
          {
            "href": "/get-a-valuation/",
            "text": "request a personal valuation"
          }
        ]
      }
    ],
    "expectedPurchases": [
      "/bike/honda-cb500x-motorcycle-purchased-in-ealing-london/",
      "/bike/honda-cb500x-motorcycle-purchased-in-eastleigh-hampshire/",
      "/bike/honda-cb500x-motorcycle-purchased-in-folkestone-kent/",
      "/bike/honda-cb500x-motorcycle-purchased-in-harrow-london/",
      "/bike/honda-cb500x-motorcycle-purchased-in-herne-bay-kent/",
      "/bike/honda-cb500x-motorcycle-purchased-in-uckfield-sussex/"
    ]
  },
  {
    "path": "/bike-model/honda/",
    "previous": [
      {
        "tag": "p",
        "text": "Please see below for the Honda models we have bought.",
        "links": []
      }
    ],
    "replacement": [
      {
        "tag": "p",
        "text": "Explore 60 Honda motorcycles and scooters we have bought. The collection includes commuter motorcycles, adventure models and scooters, with an original photograph and recorded location for each purchase.",
        "links": []
      },
      {
        "tag": "p",
        "text": "Start with a Honda CB125F collected in Egham, a Honda CB500X collected in Folkestone or a Honda ADV350 collected in Fleet. The model collections and pagination let you browse the other Honda purchase stories.",
        "links": [
          {
            "href": "/bike/honda-cb125f-motorcycle-purchased-in-egham-surrey/",
            "text": "Honda CB125F collected in Egham"
          },
          {
            "href": "/bike/honda-cb500x-motorcycle-purchased-in-folkestone-kent/",
            "text": "Honda CB500X collected in Folkestone"
          },
          {
            "href": "/bike/honda-adv-350-scooter-purchased-in-fleet-hampshire/",
            "text": "Honda ADV350 collected in Fleet"
          }
        ]
      },
      {
        "tag": "p",
        "text": "This is a gallery of past purchases. To discuss selling your own bike, visit our Honda motorcycle or Honda scooter buying pages, or request a personal valuation.",
        "links": [
          {
            "href": "/sell-your-honda-motorcycle/",
            "text": "Honda motorcycle"
          },
          {
            "href": "/sell-your-honda-scooter/",
            "text": "Honda scooter"
          },
          {
            "href": "/get-a-valuation/",
            "text": "request a personal valuation"
          }
        ]
      }
    ],
    "expectedPurchases": [
      "/bike/honda-adv-350-scooter-purchased-in-fleet-hampshire/",
      "/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/",
      "/bike/honda-cb125f-motorcycle-purchased-in-egham-surrey/",
      "/bike/honda-cb125f-motorcycle-purchased-in-romford-london/",
      "/bike/honda-cb125f-motorcycle-purchased-in-totton-hampshire/",
      "/bike/honda-cb125f-motorcycle-purchased-in-walthamstow-london/",
      "/bike/honda-cb125r-motorcycle-purchased-in-feltham-london/",
      "/bike/honda-cb125r-motorcycle-purchased-in-havant-hampshire/",
      "/bike/honda-cb125r-motorcycle-purchased-in-lee-on-the-solent-hampshire/",
      "/bike/honda-cb125r-motorcycle-purchased-in-woking-surrey/",
      "/bike/honda-cb500f-motorcycle-purchased-in-andover-hampshire/",
      "/bike/honda-cb500f-motorcycle-purchased-in-cobham-surrey/",
      "/bike/honda-cb500f-motorcycle-purchased-in-rustington-sussex/",
      "/bike/honda-cb500x-motorcycle-purchased-in-ealing-london/",
      "/bike/honda-cb500x-motorcycle-purchased-in-eastleigh-hampshire/",
      "/bike/honda-cb500x-motorcycle-purchased-in-folkestone-kent/",
      "/bike/honda-cb500x-motorcycle-purchased-in-harrow-london/",
      "/bike/honda-cb500x-motorcycle-purchased-in-herne-bay-kent/",
      "/bike/honda-cb500x-motorcycle-purchased-in-uckfield-sussex/",
      "/bike/honda-cb600-motorcycle-purchased-in-reigate-surrey/",
      "/bike/honda-cb650r-motorcycle-purchased-in-bognor-regis-sussex/",
      "/bike/honda-cb750-hornet-motorcycle-purchased-in-lymington-hampshire/",
      "/bike/honda-cbf-125-motorcycle-purchased-in-canterbury-kent/",
      "/bike/honda-cbf-125-motorcycle-purchased-in-woking-surrey/",
      "/bike/honda-cbf125-motorcycle-purchased-in-bognor-regis-sussex/",
      "/bike/honda-cbr-125-motorcycle-purchased-in-ringwood-hampshire/",
      "/bike/honda-cbr-125-motorcycle-purchased-in-southampton-hampshire/",
      "/bike/honda-cbr1000rr-motorcycle-purchased-in-folkestone-kent/",
      "/bike/honda-cbr1000rr-motorcycle-purchased-in-ilford-london/",
      "/bike/honda-cbr1100-blackbird-motorcycle-purchased-in-eastbourne-sussex/",
      "/bike/honda-cbr600rr-motorcycle-purchased-in-havant-hampshire/",
      "/bike/honda-cbr600rr-motorcycle-purchased-in-islington-london/",
      "/bike/honda-cbr600rr-motorcycle-purchased-in-southall-london/",
      "/bike/honda-cmx-500-rebel-motorcycle-purchased-in-dartford-kent/",
      "/bike/honda-cmx-500-rebel-motorcycle-purchased-in-haslemere-surrey/",
      "/bike/honda-crf-300l-motorcycle-purchased-in-waterlooville-hampshire/",
      "/bike/honda-crf1000-africa-twin-motorcycle-purchased-in-littlehampton-sussex/",
      "/bike/honda-crf1100-africa-twin-motorcycle-purchased-in-lancing-sussex/",
      "/bike/honda-forza-750-scooter-purchased-in-croydon-london/",
      "/bike/honda-gl1800-goldwing-motorcycle-purchased-in-alton-hampshire/",
      "/bike/honda-glr-125-motorcycle-purchased-in-aylesford-kent/",
      "/bike/honda-glr-125-motorcycle-purchased-in-tonbridge-kent/",
      "/bike/honda-msx-125-grom-motorcycle-purchased-in-romford-london/",
      "/bike/honda-msx-125-motorcycle-purchased-in-cobham-surrey/",
      "/bike/honda-msx-125-motorcycle-purchased-in-hythe-hampshire-hampshire/",
      "/bike/honda-nc750s-motorcycle-purchased-in-horsham-sussex/",
      "/bike/honda-nc750x-dct-motorcycle-purchased-in-sunbury-on-thames-surrey/",
      "/bike/honda-nc750x-dct-motorcycle-purchased-in-worthing-sussex/",
      "/bike/honda-nc750x-motorcycle-purchased-in-dover-kent/",
      "/bike/honda-nss125-forza-scooter-purchased-in-banstead-surrey/",
      "/bike/honda-pcx-125-scooter-purchased-in-snodland-kent/",
      "/bike/honda-rvf-400-motorcycle-purchased-in-rye-sussex/",
      "/bike/honda-sh-125-scooter-purchased-in-eastbourne-sussex/",
      "/bike/honda-sh300-scooter-purchased-in-herne-bay-kent/",
      "/bike/honda-vfr-800-motorcycle-purchased-in-haslemere-surrey/",
      "/bike/honda-vfr800-motorcycle-purchased-in-farnham-surrey/",
      "/bike/honda-vtx-1800-motorcycle-purchased-in-bromley-london/",
      "/bike/honda-x-adv-750-scooter-purchased-in-peacehaven-sussex/",
      "/bike/honda-x-adv-750-scooter-purchased-in-wood-green-london/",
      "/bike/honda-z-125-monkey-motorcycle-purchased-in-fareham-hampshire/"
    ]
  },
  {
    "path": "/bike-model/yamaha/",
    "previous": [
      {
        "tag": "p",
        "text": "Please see below for the Yamaha models we have bought.",
        "links": []
      }
    ],
    "replacement": [
      {
        "tag": "p",
        "text": "Browse 40 Yamaha motorcycles and scooters we have bought, from commuter and sports motorcycles to scooters. Each linked purchase page shows the original bike photograph and the location recorded for that motorcycle or scooter.",
        "links": []
      },
      {
        "tag": "p",
        "text": "Examples include a Yamaha YBR125 collected in Canterbury, a Yamaha NMAX125 collected in Chelsea and a Yamaha Tracer700 collected in Kingston. Browse the model links and subsequent pages for the full collection.",
        "links": [
          {
            "href": "/bike/yamaha-ybr-125-motorcycle-purchased-in-canterbury-kent/",
            "text": "Yamaha YBR125 collected in Canterbury"
          },
          {
            "href": "/bike/yamaha-nmax-125-scooter-purchased-in-chelsea-london/",
            "text": "Yamaha NMAX125 collected in Chelsea"
          },
          {
            "href": "/bike/yamaha-tracer-700-motorcycle-purchased-in-kingston-london/",
            "text": "Yamaha Tracer700 collected in Kingston"
          }
        ]
      },
      {
        "tag": "p",
        "text": "For help selling your own bike, see the Yamaha motorcycle and Yamaha scooter buying pages. A personal valuation uses the details of your individual bike.",
        "links": [
          {
            "href": "/sell-your-yamaha-motorcycle/",
            "text": "Yamaha motorcycle"
          },
          {
            "href": "/sell-your-yamaha-scooter/",
            "text": "Yamaha scooter"
          },
          {
            "href": "/get-a-valuation/",
            "text": "personal valuation"
          }
        ]
      }
    ],
    "expectedPurchases": [
      "/bike/yamaha-fz1n-motorcycle-purchased-in-frimley-surrey/",
      "/bike/yamaha-majesty-250-scooter-purchased-in-rochester-kent/",
      "/bike/yamaha-mt-07-motorcycle-purchased-in-worthing-sussex/",
      "/bike/yamaha-mt-09-motorcycle-purchased-in-haslemere-surrey/",
      "/bike/yamaha-mt-09-motorcycle-purchased-in-petersfield-hampshire/",
      "/bike/yamaha-mt-09-motorcycle-purchased-in-portsmouth-hampshire/",
      "/bike/yamaha-mt-125-motorcycle-purchased-in-feltham-london/",
      "/bike/yamaha-mt-125-motorcycle-purchased-in-lymington-hampshire/",
      "/bike/yamaha-nmax-125-scooter-purchased-in-chelsea-london/",
      "/bike/yamaha-nmax-125-scooter-purchased-in-haywards-heath-sussex/",
      "/bike/yamaha-nmax-125-scooter-purchased-in-portsmouth-hampshire/",
      "/bike/yamaha-tmax-560-scooter-purchased-in-new-milton-hampshire/",
      "/bike/yamaha-tracer-700-motorcycle-purchased-in-hythe-hampshire-hampshire/",
      "/bike/yamaha-tracer-700-motorcycle-purchased-in-kingston-london/",
      "/bike/yamaha-tricity-125-scooter-purchased-in-brighton-sussex/",
      "/bike/yamaha-tricity-125-scooter-purchased-in-cobham-surrey/",
      "/bike/yamaha-tricity-125-scooter-purchased-in-rochester-kent/",
      "/bike/yamaha-tricity-300-scooter-purchased-in-aylesford-kent/",
      "/bike/yamaha-xmax-125-scooter-purchased-in-locks-heath-hampshire/",
      "/bike/yamaha-xmax-250-scooter-purchased-in-feltham-london/",
      "/bike/yamaha-xsr-125-motorcycle-purchased-in-gravesend-kent/",
      "/bike/yamaha-xsr-700-kenny-roberts-motorcycle-purchased-in-gravesend-kent/",
      "/bike/yamaha-xsr-700-motorcycle-purchased-in-feltham-london/",
      "/bike/yamaha-xt-125-motorcycle-purchased-in-redhill-surrey/",
      "/bike/yamaha-xv950r-motorcycle-purchased-in-sunbury-on-thames-surrey/",
      "/bike/yamaha-ybr-125-custom-motorcycle-purchased-in-walton-on-thames-surrey/",
      "/bike/yamaha-ybr-125-custom-motorcycle-purchased-in-winchester-hampshire/",
      "/bike/yamaha-ybr-125-motorcycle-purchased-in-canterbury-kent/",
      "/bike/yamaha-ybr-125-motorcycle-purchased-in-redhill-surrey/",
      "/bike/yamaha-ys-125-motorcycle-purchased-in-basingstoke-hampshire/",
      "/bike/yamaha-ys-125-motorcycle-purchased-in-cowplain-hampshire/",
      "/bike/yamaha-ys-125-motorcycle-purchased-in-farnborough-hampshire/",
      "/bike/yamaha-ys-125-motorcycle-purchased-in-feltham-london/",
      "/bike/yamaha-yzf-r125-motorcycle-purchased-in-broadstairs-kent/",
      "/bike/yamaha-yzf-r125-motorcycle-purchased-in-chiswick-london/",
      "/bike/yamaha-yzf-r125-motorcycle-purchased-in-lewes-sussex/",
      "/bike/yamaha-yzf-r125-motorcycle-purchased-in-worthing-sussex/",
      "/bike/yamaha-yzf-r6-motorcycle-purchased-in-orpington-kent/",
      "/bike/yamaha-yzf-r6-motorcycle-purchased-in-swanley-kent/",
      "/bike/yamaha-yzf-r6-motorcycle-purchased-in-woking-surrey/"
    ]
  },
  {
    "path": "/bike-model/sinnis/",
    "previous": [
      {
        "tag": "p",
        "text": "Please see below for the Sinnis models we have bought.",
        "links": []
      }
    ],
    "replacement": [
      {
        "tag": "p",
        "text": "These eight Sinnis purchase stories include Apache125, Akuma125, GPX125, Hoodlum125 and Terrain125 motorcycles. Each record links the photographed motorcycle with its stated collection location.",
        "links": []
      },
      {
        "tag": "p",
        "text": "Explore a Sinnis Apache125 collected in Haywards Heath, a Sinnis Hoodlum125 collected in Stratford and a Sinnis Terrain125 collected in Alton, alongside the other purchases listed below.",
        "links": [
          {
            "href": "/bike/sinnis-apache-125-motorcycle-purchased-in-haywards-heath-sussex/",
            "text": "Sinnis Apache125 collected in Haywards Heath"
          },
          {
            "href": "/bike/sinnis-hoodlum-125-motorcycle-purchased-in-stratford-london/",
            "text": "Sinnis Hoodlum125 collected in Stratford"
          },
          {
            "href": "/bike/sinnis-terrain-125-motorcycle-purchased-in-alton-hampshire/",
            "text": "Sinnis Terrain125 collected in Alton"
          }
        ]
      },
      {
        "tag": "p",
        "text": "This collection records past purchases. If you are considering selling a Sinnis, request a personal valuation with its model, mileage, condition and history. Read our collection and payment guidance before deciding.",
        "links": [
          {
            "href": "/get-a-valuation/",
            "text": "request a personal valuation"
          },
          {
            "href": "/faqs/payment-and-collection/",
            "text": "collection and payment guidance"
          }
        ]
      }
    ],
    "expectedPurchases": [
      "/bike/sinnis-akuma-125-motorcycle-purchased-in-crawley-sussex/",
      "/bike/sinnis-apache-125-motorcycle-purchased-in-haywards-heath-sussex/",
      "/bike/sinnis-apache-125-motorcycle-purchased-in-locks-heath-hampshire/",
      "/bike/sinnis-gpx-125-motorcycle-purchased-in-aldershot-hampshire/",
      "/bike/sinnis-hoodlum-125-motorcycle-purchased-in-stratford-london/",
      "/bike/sinnis-terrain-125-motorcycle-purchased-in-alton-hampshire/",
      "/bike/sinnis-terrain-125-motorcycle-purchased-in-bishops-waltham-hampshire/",
      "/bike/sinnis-terrain-125-motorcycle-purchased-in-staines-upon-thames-surrey/"
    ]
  }
];
export const PHASE_TWO_VALUATION_EXPLANATION:IntroCorrection={
  "path": "/get-a-valuation/",
  "previous": [
    {
      "tag": "p",
      "text": "We explain the terms of your personal offer before you decide. Requesting a motorbike valuation does not commit you to selling.",
      "links": [
        {
          "href": "https://www.bikebuyeruk.co.uk/our-unique-approach/",
          "text": "give you a tailored and accurate quote"
        }
      ]
    },
    {
      "tag": "p",
      "text": "If you have any questions please call us on 07984 763470, Monday–Saturday 9am–5pm. Sunday closed.",
      "links": []
    }
  ],
  "replacement": [
    {
      "tag": "h2",
      "text": "What helps us value your motorcycle?",
      "links": []
    },
    {
      "tag": "p",
      "text": "Tell us the make, model, year, mileage, condition and history of your motorcycle or scooter. Include any faults, damage or modifications so the team can review your own bike personally.",
      "links": []
    },
    {
      "tag": "h2",
      "text": "Photos and a personal review",
      "links": []
    },
    {
      "tag": "p",
      "text": "Clear photographs help show the motorcycle’s overall condition and any damage. Photograph the bike rather than private documents, logbook reference numbers or financial account details. A registration lookup can help identify basic vehicle details; our team reviews the enquiry before making a personal offer.",
      "links": []
    },
    {
      "tag": "h2",
      "text": "Collection and payment",
      "links": []
    },
    {
      "tag": "p",
      "text": "There is no obligation to sell when you request a valuation. After an offer is agreed, free collection is arranged across mainland England, Scotland and Wales. Confirm the bank transfer has arrived in your account before the motorcycle is loaded.",
      "links": []
    },
    {
      "tag": "p",
      "text": "Read how selling your motorcycle works or see the payment and collection guidance. Our privacy policy explains how enquiry information is used.",
      "links": [
        {
          "href": "/faqs/selling-process/",
          "text": "how selling your motorcycle works"
        },
        {
          "href": "/faqs/payment-and-collection/",
          "text": "payment and collection guidance"
        },
        {
          "href": "/privacy-policy/",
          "text": "privacy policy"
        }
      ]
    }
  ]
};

function reviewedValue(value:string|undefined,rule:FieldCorrection):string{
 if(value!==rule.previous&&value!==rule.replacement)throw new Error('Review changed Phase 2 '+rule.field+': '+rule.path);
 return rule.replacement;
}
function applyFields(page:PreviewSnapshot):PreviewSnapshot{
 const rules=PHASE_TWO_FIELD_CORRECTIONS.filter(rule=>rule.path===page.path);let result=page;
 for(const rule of rules){
  const value=rule.field==='description'?result.seo?.description:rule.field==='h1'?result.h1:result.title;
  const replacement=reviewedValue(value,rule);if(value===replacement)continue;
  result=rule.field==='description'?{...result,seo:{...result.seo,description:replacement}}:rule.field==='h1'?{...result,h1:replacement}:{...result,title:replacement};
 }
 return result;
}
function applyArticle(page:PreviewSnapshot):PreviewSnapshot{
 const rules=PHASE_TWO_BODY_CORRECTIONS.filter(rule=>rule.path===page.path),imageRules=PHASE_TWO_IMAGE_COPY_CORRECTIONS.filter(rule=>rule.path===page.path);
 if(!rules.length&&!imageRules.length)return page;
 const visible=preservedArticleBlocks(page);
 for(const rule of rules){
  const old=visible.filter(block=>block.text===rule.previous).length,updated=visible.filter(block=>block.text===rule.replacement).length;
  if(old!==rule.occurrences&&!(old===0&&updated===rule.occurrences))throw new Error('Review changed Phase 2 article: '+page.path+' '+rule.previous.slice(0,80));
 }
 let changed=false;
 const modules=page.modules.map(module=>{
  if(module.type!=='bb-article')return module;
  const fields=module.fields,blocks=(fields.blocks??[]) as ArticleBlock[],existing=(fields.corrections??[]) as {original:string;replacement:string;reason:string;replacementLinks?:ArticleBlock['links']}[],corrections=[...existing];
  let articleChanged=false;
  for(const block of blocks){
   const at=corrections.findIndex(edit=>edit.original===block.text),prior=at<0?undefined:corrections[at],effective=prior?.replacement??block.text;
   const rule=rules.find(rule=>rule.previous===effective);if(!rule)continue;
   const edit={original:block.text,replacement:rule.replacement,reason:(prior?.reason?prior.reason+' ':'')+'Owner-approved Phase 2: '+rule.categories.join(', ')+'.',replacementLinks:rule.replacementLinks};
   if(at<0)corrections.push(edit);else corrections[at]=edit;articleChanged=true;
  }
  let image=fields.image as Record<string,unknown>|undefined;
  for(const rule of imageRules){
   const value=image?.[rule.field];if(typeof value!=='string')throw new Error('Review Phase 2 image copy: '+page.path);
   const replacement=reviewedValue(value,rule);if(value!==replacement){image={...image,[rule.field]:replacement};articleChanged=true;}
  }
  if(!articleChanged)return module;changed=true;return {...module,fields:{...fields,corrections,...(image?{image}:{})}};
 });
 return changed?{...page,modules}:page;
}
function replaceIntroduction(page:PreviewSnapshot,rule:IntroCorrection):PreviewSnapshot{
 const current=preservedArticleBlocks(page);
 if(JSON.stringify(current)===JSON.stringify(rule.replacement))return page;
 if(JSON.stringify(current)!==JSON.stringify(rule.previous))throw new Error('Review changed Phase 2 introduction: '+page.path);
 return {...page,modules:page.modules.map(module=>module.type==='bb-article'?{...module,fields:{...module.fields,blocks:rule.replacement,corrections:[]}}:module)};
}
function updateRelations(page:PreviewSnapshot,transform:(relations:Relation[])=>Relation[]):PreviewSnapshot{
 const at=page.modules.findIndex(module=>module.type==='links');if(at<0)throw new Error('Review missing Phase 2 relationship container: '+page.path);
 const linkModule=page.modules[at],previous=linkModule.fields.items as Relation[],items=transform(previous);
 if(JSON.stringify(items)===JSON.stringify(previous))return page;
 const modules=[...page.modules];modules[at]={...linkModule,fields:{...linkModule.fields,items}};return {...page,modules};
}
const xsrPurchase='/bike/yamaha-xsr-125-motorcycle-purchased-in-gravesend-kent/';
const scooterCategory='/bike-category/scooter/',classicCategory='/bike-category/modern-classic/';
/** Relationship changes are confined to the reviewed Pagham ancestor and XSR125
 * classification. Both directions of the purchase/category relationship agree. */
function applyReviewedRelations(page:PreviewSnapshot):PreviewSnapshot{
 if(page.path==='/bike-place/pagham/')return updateRelations(page,previous=>{
  const parent=previous.find(relation=>relation.relationship==='geography-parent');
  if(parent&&parent.pageId!=='/sell-my-bike-in-west-sussex/')throw new Error('Review changed Pagham parent');
  return parent?previous:[...previous,{pageId:'/sell-my-bike-in-west-sussex/',label:'West Sussex',relationship:'geography-parent'}];
 });
 if(page.path===xsrPurchase)return updateRelations(page,previous=>{
  const old=previous.filter(relation=>relation.relationship==='source-archive-membership'&&relation.pageId===scooterCategory);
  const retained=previous.filter(relation=>!old.includes(relation));
  if(retained.some(relation=>relation.relationship==='source-archive-membership'&&relation.pageId===classicCategory))return retained;
  if(old.length!==1)throw new Error('Review XSR125 original scooter membership');
  return [...retained,{pageId:classicCategory,label:'Modern classic motorbikes and scooters we have purchased',relationship:'source-archive-membership'}];
 });
 if(page.path===scooterCategory)return updateRelations(page,previous=>previous.filter(relation=>!(relation.relationship==='source-archive-purchase'&&relation.pageId===xsrPurchase)));
 if(page.path===classicCategory)return updateRelations(page,previous=>previous.some(relation=>relation.relationship==='source-archive-purchase'&&relation.pageId===xsrPurchase)?previous:[...previous,{pageId:xsrPurchase,label:'Yamaha XSR 125 motorcycle purchased in Gravesend, Kent',relationship:'source-archive-purchase'}]);
 if(page.path==='/bike/bmw-c400gt-motorcycle-purchased-in-farnham-surrey/')return updateRelations(page,previous=>previous.map(relation=>relation.pageId==='/sell-your-bmw-motorcycle/'?{...relation,pageId:'/sell-your-bmw-scooter/',label:relation.label.replace(/motorcycle/gi,word=>word==='Motorcycle'?'Scooter':'scooter')}:relation));
 return page;
}
export function applyPhaseTwoContentCorrections(pages:readonly PreviewSnapshot[]):PreviewSnapshot[]{
 let corrected=pages.map(page=>applyReviewedRelations(applyArticle(applyFields(page))));
 for(const rule of PHASE_TWO_PILOT_INTRODUCTIONS){
  const page=corrected.find(page=>page.path===rule.path);if(!page)continue;
  const actual=sourceArchivePurchases(page,corrected).map(purchase=>purchase.path).sort(),expected=[...(rule.expectedPurchases??[])].sort();
  if(JSON.stringify(actual)!==JSON.stringify(expected))throw new Error('Review changed Phase 2 pilot purchases: '+rule.path);
 }
 corrected=corrected.map(page=>{
  const intro=PHASE_TWO_PILOT_INTRODUCTIONS.find(rule=>rule.path===page.path)??(page.path===PHASE_TWO_VALUATION_EXPLANATION.path?PHASE_TWO_VALUATION_EXPLANATION:undefined);
  return intro?replaceIntroduction(page,intro):page;
 });
 return corrected;
}
