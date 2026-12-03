import type {PreviewSnapshot,PreviewModule} from './cms-page-renderer';

/** Exact, reviewed December 2026 corrections. The preserved source JSON is never mutated. */
type Correction={original:string;replacement:string;reason:string;replacementLinks?:{href:string;text:string}[]};
export type AuditBodyCorrection={path:string;original:string;previous:string;replacement:string;reason:string;category:string};
export type AuditSeoCorrection={path:string;previous:string;replacement:string;reason:string;category:string};
export const AUDIT_BODY_CORRECTIONS:readonly AuditBodyCorrection[]=[
  {
    "path": "/about-us/",
    "original": "Bike Buyer UK is a trading name of Sell Your Motorbike Ltd. We are professional motorcycle and scooter buyers, helping people across the UK sell their motorcycle or scooter quickly, fairly, and without any hassle.",
    "previous": "Bike Buyer UK is a trading name of Sell Your Motorbike Ltd. We are professional motorcycle and scooter buyers, helping people across the UK sell their motorcycle or scooter quickly, fairly, and without any hassle.",
    "replacement": "Bike Buyer UK is a trading name of Sell Your Motorbike Ltd. We help owners across mainland England, Scotland and Wales sell their motorcycles and scooters.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/about-us/",
    "original": "Bike Buyer UK wasn’t started overnight. We’ve been riding, fixing, buying, and selling motorcycles for years, and we’ve been actively working within the motorcycle industry since 2005. Based in the South East, we’ve grown alongside the local and national biking community, building long-term relationships with riders, dealers, and trade partners.",
    "previous": "Bike Buyer UK wasn’t started overnight. We’ve been riding, fixing, buying, and selling motorcycles for years, and we’ve been actively working within the motorcycle industry since 2005. Based in the South East, we’ve grown alongside the local and national biking community, building long-term relationships with riders, dealers, and trade partners.",
    "replacement": "Based near Brighton, Bike Buyer UK helps owners sell motorcycles and scooters through a personal review of each bike’s details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/about-us/",
    "original": "With over two decades of hands-on industry experience, our valuation team understands real-world motorcycle and scooter values, not just guide prices. We combine genuine trade knowledge with current market data to offer competitive trade valuations across most makes and models.",
    "previous": "With over two decades of hands-on industry experience, our valuation team understands real-world motorcycle and scooter values, not just guide prices. We combine genuine trade knowledge with current market data to offer competitive trade valuations across most makes and models.",
    "replacement": "Our team reviews the motorcycle’s details, condition and history to explain a personal offer.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/about-us/",
    "original": "Free UK-wide motorcycle and scooter collection",
    "previous": "Free UK-wide motorcycle and scooter collection",
    "replacement": "Free motorcycle and scooter collection across mainland England, Scotland and Wales",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/about-us/",
    "original": "Although we’re based in the South East, our fast UK collection network allows us to cover the whole country.",
    "previous": "Although we’re based in the South East, our fast UK collection network allows us to cover the whole country.",
    "replacement": "Based near Brighton, we arrange free collection across mainland England, Scotland and Wales after an offer is agreed.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/about-us/",
    "original": "Over 20 years of motorcycle industry experience",
    "previous": "Over 20 years of motorcycle industry experience",
    "replacement": "Personal motorcycle and scooter offers",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "original": "Bike Buyer UK offers free nationwide collection for motorcycles and scooters across England, Scotland and Wales.",
    "previous": "Bike Buyer UK offers free mainland collection for motorcycles and scooters across mainland England, Scotland and Wales.",
    "replacement": "Bike Buyer UK offers free motorcycle and scooter collection across mainland England, Scotland and Wales.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "original": "No matter where you’re located, we make selling your bike simple by coming directly to you — saving you time, transport costs and inconvenience.",
    "previous": "No matter where you’re located, we make selling your bike simple by coming directly to you — saving you time, transport costs and inconvenience.",
    "replacement": "Across our mainland collection area, we come to you at an agreed time so you do not need to arrange transport for the motorcycle.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "original": "Our UK-wide transport network allows us to collect from:",
    "previous": "Our UK-wide transport network allows us to collect from:",
    "replacement": "Across mainland England, Scotland and Wales, we can arrange collection from:",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "original": "We offer free collection nationwide.",
    "previous": "We offer free collection mainland.",
    "replacement": "We offer free collection across mainland England, Scotland and Wales.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "original": "Based In The South East — Serving The Whole UK",
    "previous": "Based In The South East — Serving The Whole UK",
    "replacement": "Based Near Brighton — Serving Mainland England, Scotland and Wales",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "original": "Bike Buyer UK is based in Brighton, East Sussex, but we operate a fully national buying service.",
    "previous": "Bike Buyer UK is based in Brighton, East Sussex, but we operate a fully national buying service.",
    "replacement": "Bike Buyer UK is based near Brighton and buys motorcycles and scooters across mainland England, Scotland and Wales.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "original": "Distance is never a problem.",
    "previous": "Distance is never a problem.",
    "replacement": "Tell us your collection postcode so the team can confirm arrangements.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Get a quick online valuation for your bike at Bike Buyer UK to understand its worth without pressure.",
    "previous": "Get a quick online valuation for your bike at Bike Buyer UK to understand its worth without pressure.",
    "replacement": "Request a personal motorcycle offer from Bike Buyer UK without any obligation to sell.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "To start selling your motorbike, obtain a quick and easy valuation. Bike Buyer UK offers an instant online valuation, allowing you to get an accurate estimate of your bike’s worth from home. Visit www.bikebuyeruk.co.uk and enter details like make, model, year, mileage, and condition.",
    "previous": "To start selling your motorbike, obtain a quick and easy valuation. Bike Buyer UK offers an instant online valuation, allowing you to get an accurate estimate of your bike’s worth from home. Visit www.bikebuyeruk.co.uk and enter details like make, model, year, mileage, and condition.",
    "replacement": "To request a personal motorcycle offer, use our online form to provide the make, model, year, mileage and condition. Our team reviews your details before explaining an offer; the form does not generate an instant price.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Get a free quote for your motorbike today to start your smooth selling experience. With just a few clicks, you’ll have all the information needed to make an informed decision about your motorcycles future.",
    "previous": "Get a free quote for your motorbike today to start your smooth selling experience. With just a few clicks, you’ll have all the information needed to make an informed decision about your motorcycles future.",
    "replacement": "Complete the online enquiry with accurate motorcycle details so the team can assess it and explain a personal offer.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Prefer cash payments upfront or ensure that bank transfers are confirmed in your account before releasing your bike. This guarantees a smooth and secure transaction, giving you peace of mind and cash in hand.",
    "previous": "Prefer cash payments upfront or ensure that bank transfers are confirmed in your account before releasing your bike. This guarantees a smooth and secure transaction, giving you peace of mind and cash in hand.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Everyone wants the best price for their motorbike, and Bike Buyer UK ensures that. Valuations consider the current condition, history, and market value of the motorcycle. The company offers fair and competitive prices, reflecting the true worth of your bike.",
    "previous": "Everyone wants the best price for their motorbike, and Bike Buyer UK ensures that. Valuations consider the current condition, history, and market value of the motorcycle. The company offers fair and competitive prices, reflecting the true worth of your bike.",
    "replacement": "Our team considers your motorcycle’s condition, history and details when explaining a personal offer. You can decide whether the offer suits you without any obligation to sell.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Located in the Chiltern Hills, Bike Buyer UK understands the local market and the specific needs of bikers in Buckinghamshire. This local connection enhances their ability to provide top-notch service to their customers.",
    "previous": "Located in the Chiltern Hills, Bike Buyer UK understands the local market and the specific needs of bikers in Buckinghamshire. This local connection enhances their ability to provide top-notch service to their customers.",
    "replacement": "Bike Buyer UK is based near Brighton and arranges free collection across mainland England, Scotland and Wales, including Buckinghamshire.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Bike Buyer UK ensures a quick and straightforward payment process. Sellers receive immediate payment upon the collection of their bike, either via bank transfer or cash, guaranteeing prompt and secure payment.",
    "previous": "Bike Buyer UK ensures a quick and straightforward payment process. Sellers receive immediate payment upon the collection of their bike, either via bank transfer or cash, guaranteeing prompt and secure payment.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "In summary, selling your bike in Buckinghamshire with Bike Buyer UK is a straightforward and rewarding process. From quick valuations and free collection services to ensuring you receive the best price, Bike Buyer UK has you covered every step of the way.",
    "previous": "In summary, selling your bike in Buckinghamshire with Bike Buyer UK is a straightforward and rewarding process. From quick valuations and free collection services to ensuring you receive the best price, Bike Buyer UK has you covered every step of the way.",
    "replacement": "Selling your motorcycle in Buckinghamshire starts with a personal review of its details. If you accept an offer, we arrange free mainland collection and bank transfer payment before loading.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Bike Buyer UK requires payment through bank transfer before loading the motorcycle onto their van. So, make sure to have that ready if you’re selling!",
    "previous": "Bike Buyer UK requires payment through bank transfer before loading the motorcycle onto their van. So, make sure to have that ready if you’re selling!",
    "replacement": "Bike Buyer UK pays the agreed amount by bank transfer. Confirm the funds are in your account before the motorcycle is loaded.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Bike Buyer UK offers a quick and hassle-free bike selling process with instant online valuations and no obligation.",
    "previous": "Bike Buyer UK offers a quick and hassle-free bike selling process with instant online valuations and no obligation.",
    "replacement": "Bike Buyer UK reviews your motorcycle details for a personal offer, with no obligation to sell.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Customers appreciate the excellent service and satisfaction guaranteed, with high ratings reflecting a trusted and reliable motorcycle sale experience.",
    "previous": "Customers appreciate the excellent service and satisfaction guaranteed, with high ratings reflecting a trusted and reliable motorcycle sale experience.",
    "replacement": "Read the seller reviews linked on the Bike Buyer UK homepage and contact the team if you have questions about the selling process.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "At Bike Buyer UK, we offer a reliable and straightforward process for selling motorbikes. Our goal is to provide a swift and hassle-free alternative to the often cumbersome experience of selling a bike privately. It begins with a simple online form where you enter your bike’s registration and model details, ensuring you receive an accurate and immediate valuation.",
    "previous": "At Bike Buyer UK, we offer a reliable and straightforward process for selling motorbikes. Our goal is to provide a swift and hassle-free alternative to the often cumbersome experience of selling a bike privately. It begins with a simple online form where you enter your bike’s registration and model details, ensuring you receive an accurate and immediate valuation.",
    "replacement": "Tell us the motorcycle’s make, model, mileage and condition. Our team reviews your details for a personal offer. Collection is arranged at an agreed time if you choose to sell.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Our personal motorbike offer feature stands out as one of the most appealing aspects of our service. Enter your motorcycle’s registration number and model details into our online form to receive an immediate valuation. This quick and user-friendly process lets you know your bike’s worth in no time.",
    "previous": "Our personal motorbike offer feature stands out as one of the most appealing aspects of our service. Enter your motorcycle’s registration number and model details into our online form to receive an immediate valuation. This quick and user-friendly process lets you know your bike’s worth in no time.",
    "replacement": "Tell us the motorcycle’s make, model, mileage and condition. Our team reviews your details for a personal offer. Collection is arranged at an agreed time if you choose to sell.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Why choose Bike Buyer UK over other options? Our commitment to fair prices, excellent service, and a hassle-free selling experience sets us apart. As the biggest and most trusted motorbike buyer in the UK, we guarantee competitive prices based on current market values. Our trustworthiness and reliability are backed by numerous positive reviews from satisfied customers.",
    "previous": "Why choose Bike Buyer UK over other options? Our commitment to fair prices, excellent service, and a hassle-free selling experience sets us apart. As the biggest and most trusted motorbike buyer in the UK, we guarantee competitive prices based on current market values. Our trustworthiness and reliability are backed by numerous positive reviews from satisfied customers.",
    "replacement": "Bike Buyer UK offers a personal review of your motorcycle details, free mainland collection by arrangement and bank transfer payment before loading.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Here are some specific reasons why many customers choose us, beginning with our fair price guarantee.",
    "previous": "Here are some specific reasons why many customers choose us, beginning with our fair price guarantee.",
    "replacement": "Here is how our personal offers, collection and payment process work.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Fair Price Guarantee",
    "previous": "Fair Price Guarantee",
    "replacement": "Your Personal Offer",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "We guarantee fair prices that align with current market values for motorcycles. Sellers praise our straightforward process and transparent pricing, ensuring a competitive offer without haggling. We focus on motorcycles in excellent condition, preferably not older than a decade.",
    "previous": "We guarantee fair prices that align with current market values for motorcycles. Sellers praise our straightforward process and transparent pricing, ensuring a competitive offer without haggling. We focus on motorcycles in excellent condition, preferably not older than a decade.",
    "replacement": "We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "While we buy bikes all types of bikes, we prefer top-quality motorcycles less than a decade old. This allows us to provide competitive pricing based on up-to-date market rates, giving you the best possible offer for your bike. Whether you have a sports bike, cruiser, or any other type of motorcycle, we are interested in purchasing stolen bikes.",
    "previous": "While we buy bikes all types of bikes, we prefer top-quality motorcycles less than a decade old. This allows us to provide competitive pricing based on up-to-date market rates, giving you the best possible offer for your bike. Whether you have a sports bike, cruiser, or any other type of motorcycle, we are interested in purchasing stolen bikes.",
    "replacement": "We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Accurately inputting your bike’s reg and model information enables us to quickly assess the value of your motorcycle and provide an immediate valuation.",
    "previous": "Accurately inputting your bike’s reg and model information enables us to quickly assess the value of your motorcycle and provide an immediate valuation.",
    "replacement": "Accurate registration, make, model, mileage and condition details help our team assess your motorcycle for a personal offer.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Selling your bike doesn’t have to be a stressful or time-consuming process. With Bike Buyer UK, you can enjoy a quick, easy, and reliable experience from start to finish. From our personal motorbike offer and fair price guarantee to our excellent customer service and secure payment process, we are committed to making the bike selling process as smooth and hassle-free as possible.",
    "previous": "Selling your bike doesn’t have to be a stressful or time-consuming process. With Bike Buyer UK, you can enjoy a quick, easy, and reliable experience from start to finish. From our personal motorbike offer and fair price guarantee to our excellent customer service and secure payment process, we are committed to making the bike selling process as smooth and hassle-free as possible.",
    "replacement": "Selling your motorcycle with Bike Buyer UK starts with a personal review of its details. If you choose to accept an offer, we agree collection arrangements and confirm bank transfer payment before loading.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Looking to sell my bike in Bexhill quickly and without hassle? This article will guide you through the best ways to get cash for your motorcycle, covering everything from free valuations to immediate payment options. Read on to discover the most efficient process for selling your bike locally.",
    "previous": "Looking to sell my bike in Bexhill quickly and without hassle? This article will guide you through the best ways to get cash for your motorcycle, covering everything from free valuations to immediate payment options. Read on to discover the most efficient process for selling your bike locally.",
    "replacement": "Looking to sell your motorcycle in Bexhill? This guide explains how to request a personal offer, arrange collection if you choose to sell and confirm bank transfer payment before loading.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Receive immediate cash payment on the same day your bike is collected, even if it’s non-running or crash-damaged.",
    "previous": "Receive immediate cash payment on the same day your bike is collected, even if it’s non-running or crash-damaged.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Immediate Cash Payment",
    "previous": "Immediate Cash Payment",
    "replacement": "Bank Transfer Before Loading",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "We don’t keep you waiting when it comes to payment. Payment is made on the same day your motorcycle is collected, with funds transferred immediately into your account. The entire transaction, including paperwork, is completed within 20 minutes for a quick and efficient process.",
    "previous": "We don’t keep you waiting when it comes to payment. Payment is made on the same day your motorcycle is collected, with funds transferred immediately into your account. The entire transaction, including paperwork, is completed within 20 minutes for a quick and efficient process.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Our straightforward approach ensures you get the cash you need without pressure or haggling. Hand over your bike, and we’ll handle the rest, including instant offers for scrap motorbikes.",
    "previous": "Our straightforward approach ensures you get the cash you need without pressure or haggling. Hand over your bike, and we’ll handle the rest, including instant offers for scrap motorbikes.",
    "replacement": "Our team reviews each motorcycle’s details and condition for a personal offer, including non-running or damaged bikes. Requesting an offer does not commit you to selling.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "With immediate cash payment, selling your bike has never been easier or faster, allowing you to proceed with your plans without delay.",
    "previous": "With immediate cash payment, selling your bike has never been easier or faster, allowing you to proceed with your plans without delay.",
    "replacement": "If you choose to accept the offer, collection is arranged at an agreed time and payment is confirmed before loading.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Even if your bike isn’t in perfect condition, we handle the sale of broken or non-running motorcycles. Our services include collection for bikes that might not be road but still hold value.",
    "previous": "Even if your bike isn’t in perfect condition, we handle the sale of broken or non-running motorcycles. Our services include collection for bikes that might not be road but still hold value.",
    "replacement": "You can request a personal offer for a broken or non-running motorcycle. Tell us its condition and any known faults so the team can review it.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Broken or non-running bikes shouldn’t be a burden. We simplify the process, ensuring you can still get quick cash regardless of its condition.",
    "previous": "Broken or non-running bikes shouldn’t be a burden. We simplify the process, ensuring you can still get quick cash regardless of its condition.",
    "replacement": "Broken and non-running motorcycles are assessed individually. Provide accurate details so the team can explain a personal offer.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Accidents happen. If your motorbike is too damaged to repair, we’ve got you covered. We collect crash-damaged bikes and ensure they are disposed of responsibly.",
    "previous": "Accidents happen. If your motorbike is too damaged to repair, we’ve got you covered. We collect crash-damaged bikes and ensure they are disposed of responsibly.",
    "replacement": "If your motorcycle has crash damage, describe it when requesting a personal offer. The team reviews the condition before agreeing the next steps.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "We recycle over 95% of the bikes we collect, prioritizing environmental responsibility. We comply with UK regulations, ensuring eco-friendly handling and disposal of your bike.",
    "previous": "We recycle over 95% of the bikes we collect, prioritizing environmental responsibility. We comply with UK regulations, ensuring eco-friendly handling and disposal of your bike.",
    "replacement": "We assess damaged motorcycles individually. Tell us about the damage and any missing parts when you enquire.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Let us handle the collection and disposal of your crash-damaged bike, giving you peace of mind and quick cash.",
    "previous": "Let us handle the collection and disposal of your crash-damaged bike, giving you peace of mind and quick cash.",
    "replacement": "If you choose to accept an offer for a damaged motorcycle, the team will agree collection arrangements with you.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "MOT Failure Disposal",
    "previous": "MOT Failure Disposal",
    "replacement": "Motorcycles That Have Failed Their MOT",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "The disposal process involves de-polluting the vehicle, removing hazardous parts, and draining fluids in compliance with End of Life Vehicle legislation. You’ll receive a Certificate of Destruction, confirming the legal processing and disposal of your motorcycle.",
    "previous": "The disposal process involves de-polluting the vehicle, removing hazardous parts, and draining fluids in compliance with End of Life Vehicle legislation. You’ll receive a Certificate of Destruction, confirming the legal processing and disposal of your motorcycle.",
    "replacement": "Tell us whether the motorcycle has failed its MOT and describe any known faults. The team reviews its condition before explaining a personal offer.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Proper recycling of crash-damaged motorcycles conserves resources and minimizes environmental impact.",
    "previous": "Proper recycling of crash-damaged motorcycles conserves resources and minimizes environmental impact.",
    "replacement": "Describe any crash damage or missing parts when requesting your offer.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Our team handles all necessary documentation, ensuring legal compliance. You’ll also receive a Certificate of Destruction for motorcycles that failed their MOT.",
    "previous": "Our team handles all necessary documentation, ensuring legal compliance. You’ll also receive a Certificate of Destruction for motorcycles that failed their MOT.",
    "replacement": "The team will explain the next steps and the paperwork needed for the sale and collection.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Customers appreciate our friendly advice and prompt collection service, simplifying the disposal of old motorcycles.",
    "previous": "Customers appreciate our friendly advice and prompt collection service, simplifying the disposal of old motorcycles.",
    "replacement": "Contact the team if you need help describing your motorcycle or understanding the selling process.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Fastest Response Guaranteed",
    "previous": "Fastest Response Guaranteed",
    "replacement": "Contact the Bike Buyer UK Team",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Selling your bike in Bexhill doesn’t have to be complicated. From getting a free valuation to receiving immediate cash payment, the process is designed to be quick and simple. Whether your bike is broken, crash-damaged, or has failed its MOT, you can still get value for it.",
    "previous": "Selling your bike in Bexhill doesn’t have to be complicated. From getting a free valuation to receiving immediate cash payment, the process is designed to be quick and simple. Whether your bike is broken, crash-damaged, or has failed its MOT, you can still get value for it.",
    "replacement": "Selling a motorcycle in Bexhill starts with a personal review of its details and condition. If you choose to sell, we agree collection arrangements and confirm bank transfer payment before loading.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "Contact Bike Buyer UK today for a hassle-free selling experience. Our trusted local service ensures you request a personal offer and the fastest response, making us the top choice for bike sellers in Bexhill and beyond.",
    "previous": "Contact Bike Buyer UK today for a hassle-free selling experience. Our trusted local service ensures you request a personal offer and the fastest response, making us the top choice for bike sellers in Bexhill and beyond.",
    "replacement": "Contact Bike Buyer UK to request a personal offer or ask about the selling process.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "You’ll get paid on the same day as the bike collection, usually within about 20 minutes. Quick and easy, right?",
    "previous": "You’ll get paid on the same day as the bike collection, usually within about 20 minutes. Quick and easy, right?",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "original": "If your bike fails its MOT, you’ll need to sort out the issues and have it retested. Plus, you might want to consider a collection service that can help with disposal if it’s beyond repair.",
    "previous": "If your bike fails its MOT, you’ll need to sort out the issues and have it retested. Plus, you might want to consider a collection service that can help with disposal if it’s beyond repair.",
    "replacement": "You can request a personal offer for a motorcycle that has failed its MOT. Tell us the result and any known faults so the team can review its condition.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/sell-my-bike-eastbourne/",
    "original": "Clicking the ‘SELL NOW’ button on our website initiates a straightforward journey to receive an immediate no-cost assessment of your motorcycle, offering East Sussex riders a highly convenient solution. Rest assured that this free online valuation carries neither covert charges nor obligations, granting you the liberty to discover what your bike is worth without any stress attached.",
    "previous": "Clicking the ‘SELL NOW’ button on our website initiates a straightforward journey to receive an immediate no-cost assessment of your motorcycle, offering East Sussex riders a highly convenient solution. Rest assured that this free online valuation carries neither covert charges nor obligations, granting you the liberty to discover what your bike is worth without any stress attached.",
    "replacement": "Tell us the motorcycle’s make, model, mileage and condition. Our team reviews your details for a personal offer. Collection is arranged at an agreed time if you choose to sell.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-eastbourne/",
    "original": "Initiating the process to sell your bike is straightforward. Input the specifics of your bike on our online platform to receive an immediate estimate. This effortless action furnishes you with a non-binding proposal, illustrating the potential value of your bike without requiring any commitment from you.",
    "previous": "Initiating the process to sell your bike is straightforward. Input the specifics of your bike on our online platform to receive an immediate estimate. This effortless action furnishes you with a non-binding proposal, illustrating the potential value of your bike without requiring any commitment from you.",
    "replacement": "Tell us the motorcycle’s make, model, mileage and condition. Our team reviews your details for a personal offer. Collection is arranged at an agreed time if you choose to sell.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-surrey-quick-and-easy-deals/",
    "original": "Getting a free valuation for your motorbike is the first step, and it’s incredibly straightforward with Bike Buyer UK. They provide free valuations for all types of motorcycles, giving you an immediate estimate without any obligation. This service comes at no cost, making it an attractive option for anyone looking to sell their bike privately.",
    "previous": "Getting a free valuation for your motorbike is the first step, and it’s incredibly straightforward with Bike Buyer UK. They provide free valuations for all types of motorcycles, giving you an immediate estimate without any obligation. This service comes at no cost, making it an attractive option for anyone looking to sell their bike privately.",
    "replacement": "Tell us the motorcycle’s make, model, mileage and condition. Our team reviews your details for a personal offer. Collection is arranged at an agreed time if you choose to sell.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-surrey-quick-and-easy-deals/",
    "original": "The ease of the process enhances the experience. You can get a valuation almost immediately, allowing you to proceed with your sale without unnecessary delays. This is especially beneficial for those who want to sell their motorbike quickly and efficiently.",
    "previous": "The ease of the process enhances the experience. You can get a valuation almost immediately, allowing you to proceed with your sale without unnecessary delays. This is especially beneficial for those who want to sell their motorbike quickly and efficiently.",
    "replacement": "Tell us the motorcycle’s make, model, mileage and condition. Our team reviews your details for a personal offer. Collection is arranged at an agreed time if you choose to sell.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-eastbourne/",
    "original": "Our establishment excels in the acquisition of high-quality motorcycles, prioritizing those less than a decade old. This dedication allows us to offer attractive prices for your motorbike, providing you with an equitable transaction that bypasses protracted bargaining. Opting to sell through our shop ensures a hassle-free experience marked by efficiency and simplicity.",
    "previous": "Our establishment excels in the acquisition of high-quality motorcycles, prioritizing those less than a decade old. This dedication allows us to offer attractive prices for your motorbike, providing you with an equitable transaction that bypasses protracted bargaining. Opting to sell through our shop ensures a hassle-free experience marked by efficiency and simplicity.",
    "replacement": "We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-surrey-quick-and-easy-deals/",
    "original": "Bike Buyer UK is particularly interested in top-quality motorcycles less than a decade old. If your bike fits this description, you’re likely to receive one of the best prices in the market. Having up-to-date service and MOT records can significantly enhance its market value and appeal to buyers.",
    "previous": "Bike Buyer UK is particularly interested in top-quality motorcycles less than a decade old. If your bike fits this description, you’re likely to receive one of the best prices in the market. Having up-to-date service and MOT records can significantly enhance its market value and appeal to buyers.",
    "replacement": "We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/top-tips-to-sell-my-bike-hastings-hassle-free-valuation-cash-offers/",
    "original": "Before selling your motorbike to Bike Buyer UK, understand our conditions: we primarily purchase motorcycles less than a decade old and in excellent condition, ensuring the best possible price based on current market trends.",
    "previous": "Before selling your motorbike to Bike Buyer UK, understand our conditions: we primarily purchase motorcycles less than a decade old and in excellent condition, ensuring the best possible price based on current market trends.",
    "replacement": "We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/sell-my-motorbike-berkshire-fast-easy-bike-selling/",
    "original": "Our valuation process is inclusive of all bike types, from everyday bicycles to luxury superbikes. This means that no matter what kind of bike you have, you can get an accurate and fair estimate of its value without any commitment to sell immediately.",
    "previous": "Our valuation process is inclusive of all bike types, from everyday bicycles to luxury superbikes. This means that no matter what kind of bike you have, you can get an accurate and fair estimate of its value without any commitment to sell immediately.",
    "replacement": "We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/sell-my-bike-eastbourne/",
    "original": "Eliminate concerns over handling physical currency or dealing with potential check issues. Our instantaneous electronic transfer ensures that you have access to your funds exactly when required. Opting to sell through us means choosing a transaction free from worries—a smart decision that bypasses the risks associated with private sales in favor of a process designed to be both swift and hassle-free.",
    "previous": "Eliminate concerns over handling physical currency or dealing with potential check issues. Our instantaneous electronic transfer ensures that you have access to your funds exactly when required. Opting to sell through us means choosing a transaction free from worries—a smart decision that bypasses the risks associated with private sales in favor of a process designed to be both swift and hassle-free.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-motorbike-west-sussex-fast-free-valuation/",
    "original": "Instant access to funds is crucial, so we prioritize speed in our transactions. Once your bike is evaluated, the payment is transferred to your bank account immediately. No waiting around or unnecessary delays – just a straightforward, efficient process ensuring prompt payment.",
    "previous": "Instant access to funds is crucial, so we prioritize speed in our transactions. Once your bike is evaluated, the payment is transferred to your bank account immediately. No waiting around or unnecessary delays – just a straightforward, efficient process ensuring prompt payment.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/get-the-best-free-valuation-for-your-bike-value-my-bike-online/",
    "original": "Payment options are crucial when selling your bike. At Bike Buyer UK, payments are made via bank transfer before the vehicle is loaded, ensuring instant receipt of funds and mitigating risks of counterfeit cash.",
    "previous": "Payment options are crucial when selling your bike. At Bike Buyer UK, payments are made via bank transfer before the vehicle is loaded, ensuring instant receipt of funds and mitigating risks of counterfeit cash.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-brighton/",
    "original": "Quick and secure payments are guaranteed, with options for instant transfer upon collection of the motorcycle.",
    "previous": "Quick and secure payments are guaranteed, with options for instant transfer upon collection of the motorcycle.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/get-the-best-deal-sell-my-motorbike-for-cash-today/",
    "original": "Our collection by arrangement is ideal for quick sales. Agree on the valuation, be present during collection to finalize the sale, and enjoy immediate payment and a smooth transition.",
    "previous": "Our collection by arrangement is ideal for quick sales. Agree on the valuation, be present during collection to finalize the sale, and enjoy immediate payment and a smooth transition.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-brighton/",
    "original": "Our goal is to streamline the process of selling your bike so that it’s free from any hassle. When you get in touch with us, you are guaranteed an effortless transaction along with maximum cash returns for your bicycle.",
    "previous": "Our goal is to streamline the process of selling your bike so that it’s free from any hassle. When you get in touch with us, you are guaranteed an effortless transaction along with maximum cash returns for your bicycle.",
    "replacement": "Contact Bike Buyer UK with your motorcycle’s details for a personal offer. If you choose to sell, collection is arranged and bank transfer payment is confirmed before loading.",
    "reason": "Use the owner-confirmed all brands, ages and conditions policy; remove bicycle, age-preference and stolen-bike purchase claims.",
    "category": "eligibility"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-in-hampshire-get-the-best-deal-now/",
    "original": "Payment Methods: Cash or Bank Transfer",
    "previous": "Payment Methods: Cash or Bank Transfer",
    "replacement": "Payment by Bank Transfer",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-in-hampshire-get-the-best-deal-now/",
    "original": "When it comes to receiving payment for your motorcycle, you have two main options: pay cash or bank transfer. Bike Buyer UK offers both methods to ensure that you receive your money promptly and securely. This flexibility allows you to choose the payment method that suits you best.",
    "previous": "When it comes to receiving payment for your motorcycle, you have two main options: pay cash or bank transfer. Bike Buyer UK offers both methods to ensure that you receive your money promptly and securely. This flexibility allows you to choose the payment method that suits you best.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-in-hampshire-get-the-best-deal-now/",
    "original": "For those who prefer cash, this option is also available. Payments are handled promptly, ensuring that you receive your money before the collection of your motorcycle. Offering both cash and bank transfer options, Bike Buyer UK ensures an easy and secure payment process for all sellers.",
    "previous": "For those who prefer cash, this option is also available. Payments are handled promptly, ensuring that you receive your money before the collection of your motorcycle. Offering both cash and bank transfer options, Bike Buyer UK ensures an easy and secure payment process for all sellers.",
    "replacement": "Bike Buyer UK pays by bank transfer. Confirm the agreed amount has reached your account before the motorcycle is loaded.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/top-tips-for-sell-my-bike-chichester-get-the-best-deal-today/",
    "original": "Customers have praised the smooth collection process, noting how stress-free it was to have their motorbikes picked up at a convenient time. Whether you need same-day pickup or prefer a more flexible collection time, Bike Buyer UK has you covered.",
    "previous": "Customers have praised the smooth collection process, noting how stress-free it was to have their motorbikes picked up at a convenient time. Whether you need same-day pickup or prefer a more flexible collection time, Bike Buyer UK has you covered.",
    "replacement": "Collection is arranged at an agreed time after you choose to accept a personal offer. Tell the team about any timing needs so they can discuss the arrangements with you.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-for-sell-my-bike-chichester-get-the-best-deal-today/",
    "original": "Same-Day Pickup",
    "previous": "Same-Day Pickup",
    "replacement": "Collection by Arrangement",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-for-sell-my-bike-chichester-get-the-best-deal-today/",
    "original": "For urgent sales, Bike Buyer UK offers same-day pickup services. This service allows bikes to be picked up on the same day requests are made.",
    "previous": "For urgent sales, Bike Buyer UK offers same-day pickup services. This service allows bikes to be picked up on the same day requests are made.",
    "replacement": "After an offer is agreed, we arrange collection at a mutually agreed time. The form does not guarantee same-day collection.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-for-sell-my-bike-chichester-get-the-best-deal-today/",
    "original": "Whether your motorbike is in perfect condition or needs immediate collection due to damage, same-day pickup ensures a quick vehicle transaction.",
    "previous": "Whether your motorbike is in perfect condition or needs immediate collection due to damage, same-day pickup ensures a quick vehicle transaction.",
    "replacement": "Tell the team about the motorcycle’s condition and any collection requirements when requesting your personal offer.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-for-sell-my-bike-chichester-get-the-best-deal-today/",
    "original": "Initiating the selling process is straightforward. By filling in the form available on the website, you can quickly get in touch and begin the valuation process. Alternatively, direct communication methods like WhatsApp or phone calls ensure immediate assistance and answers to any queries you might have. Let’s explore these contact methods in more detail.",
    "previous": "Initiating the selling process is straightforward. By filling in the form available on the website, you can quickly get in touch and begin the valuation process. Alternatively, direct communication methods like WhatsApp or phone calls ensure immediate assistance and answers to any queries you might have. Let’s explore these contact methods in more detail.",
    "replacement": "Use the online form to begin a personal review of your motorcycle’s details. You can also contact the team by WhatsApp, phone or email for help with the process.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/top-tips-for-sell-my-bike-chichester-get-the-best-deal-today/",
    "original": "For immediate assistance, you can reach out to Bike Buyer UK using various direct contact methods. The dedicated phone number and email address provided on the website are great ways to get quick responses to your inquiries.",
    "previous": "For immediate assistance, you can reach out to Bike Buyer UK using various direct contact methods. The dedicated phone number and email address provided on the website are great ways to get quick responses to your inquiries.",
    "replacement": "Contact Bike Buyer UK using the phone number, WhatsApp or email links on the website. Our contact page shows the team’s opening hours.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-crawley-best-value-quick-cash-options/",
    "original": "Customer support is available through various channels to assist you efficiently. Assistance is available through a helpline, email, and live chat for immediate support.",
    "previous": "Customer support is available through various channels to assist you efficiently. Assistance is available through a helpline, email, and live chat for immediate support.",
    "replacement": "Contact the Bike Buyer UK team by phone, WhatsApp or email. The website shows the contact details and opening hours.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/manufacturer/",
    "original": "Your Trusted Yamaha Motorcycle Buyer",
    "previous": "Your Trusted Yamaha Motorcycle Buyer",
    "replacement": "Your Motorcycle and Scooter Buyer",
    "reason": "Replace the generic manufacturer placeholder with the existing all-brand motorcycle and scooter service.",
    "category": "template"
  },
  {
    "path": "/manufacturer/",
    "original": "Why Sell Your Yamaha Bike to Us?",
    "previous": "Why Sell Your Yamaha Bike to Us?",
    "replacement": "Why Sell Your Motorcycle to Us?",
    "reason": "Replace the generic manufacturer placeholder with the existing all-brand motorcycle and scooter service.",
    "category": "template"
  },
  {
    "path": "/manufacturer/",
    "original": "We buy all makes and models of Manufacturer motorcycles — fast, fair, and hassle-free.",
    "previous": "We buy all makes and models of Manufacturer motorcycles — fast, fair, and hassle-free.",
    "replacement": "We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.",
    "reason": "Replace the generic manufacturer placeholder with the existing all-brand motorcycle and scooter service.",
    "category": "template"
  },
  {
    "path": "/manufacturer/",
    "original": "Looking to sell your Manufacturer motorcycle? Whether it’s a sports bike, tourer, or adventure model — we offer quick quotes, competitive prices, and nationwide pickup. Our expert team handles everything from valuation to secure payment.",
    "previous": "Looking to sell your Manufacturer motorcycle? Whether it’s a sports bike, tourer, or adventure model — we offer quick quotes, competitive prices, and nationwide pickup. Our expert team handles everything from valuation to secure payment.",
    "replacement": "Tell us the motorcycle’s make, model, mileage and condition. Our team reviews your details for a personal offer. Collection is arranged at an agreed time if you choose to sell.",
    "reason": "Replace the generic manufacturer placeholder with the existing all-brand motorcycle and scooter service.",
    "category": "template"
  },
  {
    "path": "/manufacturer/",
    "original": "Popular Yamaha Models We Buy",
    "previous": "Popular Yamaha Models We Buy",
    "replacement": "Examples of Yamaha Models",
    "reason": "Replace the generic manufacturer placeholder with the existing all-brand motorcycle and scooter service.",
    "category": "template"
  },
  {
    "path": "/manufacturer/",
    "original": "We proudly buy a wide range of Manufacturer bikes, from urban commuters to high-performance machines. Here are some of the most popular models we regularly purchase:",
    "previous": "We proudly buy a wide range of Manufacturer bikes, from urban commuters to high-performance machines. Here are some of the most popular models we regularly purchase:",
    "replacement": "We consider motorcycles and scooters of all brands, ages and conditions. These Yamaha models are examples of the range of bikes you can tell us about:",
    "reason": "Replace the generic manufacturer placeholder with the existing all-brand motorcycle and scooter service.",
    "category": "template"
  },
  {
    "path": "/manufacturer/",
    "original": "We offer free motorcycle pickup anywhere in the UK, saving you the hassle of transport. Just tell us your location—we’ll come to you.",
    "previous": "We offer free motorcycle pickup anywhere in the UK, saving you the hassle of transport. Just tell us your location—we’ll come to you.",
    "replacement": "We offer free motorcycle and scooter collection across mainland England, Scotland and Wales. Tell the team your collection postcode when you enquire.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/manufacturer/",
    "original": "Hassle‑Free Collection & Paperwork Once you accept our offer, we arrange free nationwide collection and handle all DVLA/V5C paperwork—so you can sit back and relax.",
    "previous": "Hassle‑Free Collection & Paperwork Once you accept our offer, we arrange free mainland collection and handle all DVLA/V5C paperwork—so you can sit back and relax.",
    "replacement": "After an offer is agreed, we arrange free collection across mainland England, Scotland and Wales and explain the next steps.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/manufacturer/",
    "original": "Immediate, Secure Payment Receive payment same day via secure bank transfer—before we even load your bike. No waiting, no hassle.",
    "previous": "Immediate, Secure Payment Receive payment same day via secure bank transfer—before we even load your bike. No waiting, no hassle.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/manufacturer/",
    "original": "From personal motorbike offers to secure payments and nationwide collection—Bike Buyer UK offers a complete end-to-end solution. Here’s what makes us different:",
    "previous": "From personal motorbike offers to secure payments and mainland collection—Bike Buyer UK offers a complete end-to-end solution. Here’s what makes us different:",
    "replacement": "Request a personal motorcycle offer, arrange free mainland collection if you choose to sell and confirm bank transfer payment before loading.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/manufacturer/",
    "original": "24/7 Support",
    "previous": "Support Monday–Saturday, 9am–5pm",
    "replacement": "Contact the Team",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/manufacturer/",
    "original": "Have a question? We’re available round the clock to assist you at every step—from valuation to final pickup.",
    "previous": "Have a question? We’re available round the clock to assist you at every step—from valuation to final pickup.",
    "replacement": "Contact us by phone, WhatsApp or email. Our opening hours are Monday–Saturday, 9am–5pm; Sunday closed.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/manufacturer/",
    "original": "We collect your bike from anywhere in the UK, at a time that suits you—completely free of charge.",
    "previous": "We collect your bike from anywhere in the UK, at a time that suits you—completely free of charge.",
    "replacement": "We arrange free collection across mainland England, Scotland and Wales at an agreed time after an offer is accepted.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/manufacturer/",
    "original": "24/7 Support",
    "previous": "Support Monday–Saturday, 9am–5pm",
    "replacement": "Contact the Team",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/manufacturer/",
    "original": "You’re never alone in the process. Our friendly team is always available to ensure a smooth experience.",
    "previous": "You’re never alone in the process. Our friendly team is always available to ensure a smooth experience.",
    "replacement": "Use the contact details on the website if you need help with your enquiry, offer or collection arrangements.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-your-scooter/",
    "original": "If you’re looking to sell your scooter, Bike Buyer UK offers a fast, fair and hassle-free way to do it anywhere in the UK.",
    "previous": "If you’re looking to sell your scooter, Bike Buyer UK offers a fast, fair and hassle-free way to do it anywhere in the UK.",
    "replacement": "If you’re looking to sell your scooter, Bike Buyer UK offers personal reviews and free collection across mainland England, Scotland and Wales.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-in-the-isle-of-wight-a-complete-guide/",
    "original": "After valuation, the entire process involves data submission, collection, and secure payment. Bike Buyer UK guarantees transparency and security, offering peace of mind throughout a streamlined transaction.",
    "previous": "After valuation, the entire process involves data submission, collection, and secure payment. Bike Buyer UK guarantees transparency and security, offering peace of mind throughout a streamlined transaction.",
    "replacement": "After a personal offer is agreed, Bike Buyer UK can discuss mainland collection arrangements. We do not collect from the Isle of Wight; collection can be arranged from the Portsmouth docks area.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/terms-and-conditions/",
    "original": "Our standard payment is by Instant Bank Transfer, this payment is received in your bank account instantly whilst our collections team are with you. The bike will not be taken until you have received full payment for the vehicle. Alternative payment methods can be arranged with prior notice.",
    "previous": "Our standard payment is by Instant Bank Transfer, this payment is received in your bank account instantly whilst our collections team are with you. The bike will not be taken until you have received full payment for the vehicle. Alternative payment methods can be arranged with prior notice.",
    "replacement": "Payment is made by bank transfer. Confirm the agreed amount is in your account before the motorcycle is loaded for collection.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-motor-scooter-fast-easy-cash-today/",
    "original": "Customer Satisfaction Guaranteed",
    "previous": "Customer Satisfaction Guaranteed",
    "replacement": "Customer Experiences",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/sell-my-motor-scooter-fast-easy-cash-today/",
    "original": "Testimonials from satisfied customers highlight their positive experiences. Friendly service, honest appraisal, and fair pricing are common themes in their feedback. Our focus on customer satisfaction guarantees a positive experience throughout the sale.",
    "previous": "Testimonials from satisfied customers highlight their positive experiences. Friendly service, honest appraisal, and fair pricing are common themes in their feedback. Our focus on customer satisfaction guarantees a positive experience throughout the sale.",
    "replacement": "Read the seller reviews linked on the Bike Buyer UK homepage to learn about other customers’ experiences. Contact the team if you have questions about the process.",
    "reason": "Remove unsupported business location, disposal, recycling, guarantee or support claims without inventing replacements.",
    "category": "unsupported"
  },
  {
    "path": "/best-ways-to-sell-my-motorbike-in-kent-quick-and-easy-tips/",
    "original": "Customer reviews and ratings provide valuable insights into the reliability and satisfaction of a service. Bike Buyer UK boasts an impressive 5 out of 5 rating on Google, reflecting exceptional customer satisfaction. Many customers praise the ease and convenience of the selling process, highlighting the professionalism and transparency of the service.",
    "previous": "Customer reviews and ratings provide valuable insights into the reliability and satisfaction of a service. Bike Buyer UK boasts an impressive 5 out of 5 rating on Google, reflecting exceptional customer satisfaction. Many customers praise the ease and convenience of the selling process, highlighting the professionalism and transparency of the service.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/get-the-best-deal-sell-my-motorbike-for-cash-today/",
    "original": "Our service is known for honesty and reliability. Rated 4.6 out of 5 on Google with over 3,200 reviews, our clients appreciate the fantastic service and the quick and secure payment process.",
    "previous": "Our service is known for honesty and reliability. Rated 4.6 out of 5 on Google with over 3,200 reviews, our clients appreciate the fantastic service and the quick and secure payment process.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/get-the-best-deal-sell-my-motorbike-for-cash-today/",
    "original": "Bike Buyer UK has a solid rating of 4.6 out of 5 on Google. That’s a pretty good sign they’re doing something right!",
    "previous": "Bike Buyer UK has a solid rating of 4.6 out of 5 on Google. That’s a pretty good sign they’re doing something right!",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/get-the-best-free-valuation-for-your-bike-value-my-bike-online/",
    "original": "Selling your bike through Bike Buyer UK offers numerous benefits. With a 4.6-star customer rating on Google, the service is trusted and reliable. Transactions are swift, with payment received shortly after collection.",
    "previous": "Selling your bike through Bike Buyer UK offers numerous benefits. With a 4.6-star customer rating on Google, the service is trusted and reliable. Transactions are swift, with payment received shortly after collection.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/get-the-best-free-valuation-for-your-bike-value-my-bike-online/",
    "original": "Bike Buyer UK has a solid rating of 4.6 out of 5 on Google, which is pretty awesome!",
    "previous": "Bike Buyer UK has a solid rating of 4.6 out of 5 on Google, which is pretty awesome!",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/get-top-offers-to-sell-my-bike-worthing-free-valuation-cash/",
    "original": "Customer satisfaction is essential to our service. Rated 5 out of 5 on Google, our high rating reflects the general sentiment and trust in our service.",
    "previous": "Customer satisfaction is essential to our service. Rated 5 out of 5 on Google, our high rating reflects the general sentiment and trust in our service.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/read-this-before-selling-we-want-your-motorbike-review/",
    "original": "Bike Buyer UK has a solid customer rating of 4.6 out of 5 on Google. That’s a great sign if you’re thinking of checking them out!",
    "previous": "Bike Buyer UK has a solid customer rating of 4.6 out of 5 on Google. That’s a great sign if you’re thinking of checking them out!",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-bike-bognor-regis-easy-top-paying-solutions/",
    "original": "The service’s commitment to great service and prompt assistance is evident from the positive reviews. A 5 out of 5 rating on Google indicates high customer satisfaction with the service.",
    "previous": "The service’s commitment to great service and prompt assistance is evident from the positive reviews. A 5 out of 5 rating on Google indicates high customer satisfaction with the service.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-bike-brighton/",
    "original": "Our commitment to exceptional customer service is evidenced by our impressive 5 out of 5 Google rating. The positive feedback serves as an acknowledgment of our efforts to ensure a smooth and gratifying experience for every customer who chooses us.",
    "previous": "Our commitment to exceptional customer service is evidenced by our impressive 5 out of 5 Google rating. The positive feedback serves as an acknowledgment of our efforts to ensure a smooth and gratifying experience for every customer who chooses us.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motor-scooter-fast-easy-cash-today/",
    "original": "Experience high customer satisfaction with our transparent process and secure payment method, rated 4.6 out of 5 on Google.",
    "previous": "Experience high customer satisfaction with our transparent process and secure payment method, rated 4.6 out of 5 on Google.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motor-scooter-fast-easy-cash-today/",
    "original": "Customer satisfaction is central to our service. With a 4.6 rating on Google, we have built a reputation for trust and reliability. Customers often report a hassle-free experience, with efficient service and competitive prices for all types of scooters, even those in used or imperfect condition.",
    "previous": "Customer satisfaction is central to our service. With a 4.6 rating on Google, we have built a reputation for trust and reliability. Customers often report a hassle-free experience, with efficient service and competitive prices for all types of scooters, even those in used or imperfect condition.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motor-scooter-fast-easy-cash-today/",
    "original": "Our 4.6 out of 5 Google rating is a testament to the trust and satisfaction our customers have in our service. Many recommend us due to the smooth and quick selling process, often completing the sale on the same day they make contact.",
    "previous": "Our 4.6 out of 5 Google rating is a testament to the trust and satisfaction our customers have in our service. Many recommend us due to the smooth and quick selling process, often completing the sale on the same day they make contact.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motor-scooter-fast-easy-cash-today/",
    "original": "Our service proudly holds a 4.6 out of 5 rating on Google, showcasing our commitment to customer satisfaction and trust. You can rely on us to meet your needs!",
    "previous": "Our service proudly holds a 4.6 out of 5 rating on Google, showcasing our commitment to customer satisfaction and trust. You can rely on us to meet your needs!",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motorbike-berkshire-fast-easy-bike-selling/",
    "original": "Customer satisfaction is prioritized, reflected by a high Google rating of 4.6 out of 5 and positive testimonials that affirm the quality of the service.",
    "previous": "Customer satisfaction is prioritized, reflected by a high Google rating of 4.6 out of 5 and positive testimonials that affirm the quality of the service.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motorbike-berkshire-fast-easy-bike-selling/",
    "original": "We are proud to have a high Google rating of 5 out of 5, showcasing the positive experiences of our customers. This impressive rating is a testament to our commitment to providing fair prices and excellent service. Our customers’ satisfaction is our top priority, and their positive feedback reflects the quality of our service.",
    "previous": "We are proud to have a high Google rating of 5 out of 5, showcasing the positive experiences of our customers. This impressive rating is a testament to our commitment to providing fair prices and excellent service. Our customers’ satisfaction is our top priority, and their positive feedback reflects the quality of our service.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motorbike-berkshire-fast-easy-bike-selling/",
    "original": "We have been rated 4.6 out of 5 on Google by happy customers, demonstrating their trust and satisfaction with our service. These testimonials highlight the ease and efficiency of our process, making it clear why so many customers choose us to sell their completed bikes.",
    "previous": "We have been rated 4.6 out of 5 on Google by happy customers, demonstrating their trust and satisfaction with our service. These testimonials highlight the ease and efficiency of our process, making it clear why so many customers choose us to sell their completed bikes.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motorbike-berkshire-fast-easy-bike-selling/",
    "original": "Bike Buyer UK has a customer rating of 4.6 out of 5 on Google.",
    "previous": "Bike Buyer UK has a customer rating of 4.6 out of 5 on Google.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-my-motorbike-west-sussex-fast-free-valuation/",
    "original": "One common theme in our testimonials is the rapid communication and timely responses from our team. Customers appreciate how quickly their questions are answered and how smoothly the entire process unfolds, with all the details in place. This level of service has earned us a perfect 5 out of 5 rating on Google, showcasing our commitment to excellence.",
    "previous": "One common theme in our testimonials is the rapid communication and timely responses from our team. Customers appreciate how quickly their questions are answered and how smoothly the entire process unfolds, with all the details in place. This level of service has earned us a perfect 5 out of 5 rating on Google, showcasing our commitment to excellence.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/sell-your-aprilia-scooter/",
    "original": "If you’re looking to sell your Aprilia scooter, Aprilia owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your Aprilia scooter, Aprilia owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your Aprilia scooter, Aprilia owners can rely on Bike Buyer UK for a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-bmw-scooter/",
    "original": "If you’re looking to sell your BMW scooter, BMW owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your BMW scooter, BMW owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your BMW scooter, BMW owners can rely on Bike Buyer UK for a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-honda-scooter/",
    "original": "If you’re looking to sell your Honda scooter, Bike Buyer UK offers a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your Honda scooter, Bike Buyer UK offers a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your Honda scooter, Bike Buyer UK offers a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-kawasaki-scooter/",
    "original": "If you’re looking to sell your Kawasaki scooter, Kawasaki owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your Kawasaki scooter, Kawasaki owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your Kawasaki scooter, Kawasaki owners can rely on Bike Buyer UK for a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-lambretta-scooter/",
    "original": "If you’re looking to sell your Lambretta scooter, Lambretta owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your Lambretta scooter, Lambretta owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your Lambretta scooter, Lambretta owners can rely on Bike Buyer UK for a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-peugeot-scooter/",
    "original": "If you’re looking to sell your Peugeot scooter, Peugeot owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your Peugeot scooter, Peugeot owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your Peugeot scooter, Peugeot owners can rely on Bike Buyer UK for a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-piaggio-mp3/",
    "original": "If you’re looking to sell your Piaggio MP3, Bike Buyer UK offers a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your Piaggio MP3, Bike Buyer UK offers a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your Piaggio MP3, Bike Buyer UK offers a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-piaggio-scooter/",
    "original": "If you’re looking to sell your Piaggio scooter, Piaggio owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters across the UK.",
    "previous": "If you’re looking to sell your Piaggio scooter, Piaggio owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters across the UK.",
    "replacement": "If you’re looking to sell your Piaggio scooter, Piaggio owners can rely on Bike Buyer UK for a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-suzuki-scooter/",
    "original": "If you’re looking to sell your Suzuki scooter, Suzuki owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your Suzuki scooter, Suzuki owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your Suzuki scooter, Suzuki owners can rely on Bike Buyer UK for a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-vespa-scooter/",
    "original": "If you’re looking to sell your Vespa scooter, Vespa owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters across the UK.",
    "previous": "If you’re looking to sell your Vespa scooter, Vespa owners can rely on Bike Buyer UK for a fast, fair and hassle-free service backed by over 20 years of experience buying scooters across the UK.",
    "replacement": "If you’re looking to sell your Vespa scooter, Vespa owners can rely on Bike Buyer UK for a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-your-yamaha-scooter/",
    "original": "If you’re looking to sell your Yamaha scooter, Bike Buyer UK offers a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "previous": "If you’re looking to sell your Yamaha scooter, Bike Buyer UK offers a fast, fair and hassle-free service backed by over 20 years of experience buying scooters and motorbikes across the UK.",
    "replacement": "If you’re looking to sell your Yamaha scooter, Bike Buyer UK offers a fast, fair and hassle-free service with personal offers and free collection across mainland England, Scotland and Wales.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/the-best-place-to-sell-a-motorcycle-online-top-recommendations/",
    "original": "Bike Buyer UK also receives high praise, with a customer rating of 4.6 out of 5 on Google, indicating high satisfaction levels. Customers appreciate the seamless process, fair prices, and professional service they receive. This positive environment is a significant factor for anyone looking to sell their bike online, as it assures them of a hassle-free experience and reliable service.",
    "previous": "Bike Buyer UK also receives high praise, with a customer rating of 4.6 out of 5 on Google, indicating high satisfaction levels. Customers appreciate the seamless process, fair prices, and professional service they receive. This positive environment is a significant factor for anyone looking to sell their bike online, as it assures them of a hassle-free experience and reliable service.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-in-hampshire-get-the-best-deal-now/",
    "original": "Bike Buyer UK has established itself as a market-leading motorcycle buyer in Hampshire. Their excellent reputation is reflected in their 5 out of 5 rating on Google, showcasing their commitment to customer satisfaction. This high rating is a testament to their professional and reliable service.",
    "previous": "Bike Buyer UK has established itself as a market-leading motorcycle buyer in Hampshire. Their excellent reputation is reflected in their 5 out of 5 rating on Google, showcasing their commitment to customer satisfaction. This high rating is a testament to their professional and reliable service.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-in-the-isle-of-wight-a-complete-guide/",
    "original": "Customer testimonials are a valuable tool for assessing Bike Buyer UK’s service quality. Rated 5 out of 5 on Google, high customer satisfaction reflects their reliability and professionalism. Many customers highlight the ease and efficiency of the selling process.",
    "previous": "Customer testimonials are a valuable tool for assessing Bike Buyer UK’s service quality. Rated 5 out of 5 on Google, high customer satisfaction reflects their reliability and professionalism. Many customers highlight the ease and efficiency of the selling process.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-places-to-sell-my-motorbike-surrey-quick-and-easy-deals/",
    "original": "Hearing from satisfied customers builds trust. Bike Buyer UK boasts a 5 out of 5 rating on Google, with many buyers highly recommending their services based on positive experiences. This high rating reflects the company’s commitment to providing top-notch service and fair pricing.",
    "previous": "Hearing from satisfied customers builds trust. Bike Buyer UK boasts a 5 out of 5 rating on Google, with many buyers highly recommending their services based on positive experiences. This high rating reflects the company’s commitment to providing top-notch service and fair pricing.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-services-to-sell-my-motorbike-east-sussex-get-instant-quotes-today/",
    "original": "Customer reviews highlight the quality of service provided by Bike Buyer UK. Many commend the prompt and hassle-free service, noting the smoother-than-expected process. Consistent 5-star Google ratings reflect high client satisfaction.",
    "previous": "Customer reviews highlight the quality of service provided by Bike Buyer UK. Many commend the prompt and hassle-free service, noting the smoother-than-expected process. Consistent 5-star Google ratings reflect high client satisfaction.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-tips-for-sell-my-bike-chichester-get-the-best-deal-today/",
    "original": "Trust and reliability are crucial when selling a bike, and Bike Buyer UK excels in these areas. With a perfect 5 out of 5 customer rating on Google, the service has proven its commitment to transparency and fairness. No hidden fees and a straightforward process foster a trustworthy environment for sellers.",
    "previous": "Trust and reliability are crucial when selling a bike, and Bike Buyer UK excels in these areas. With a perfect 5 out of 5 customer rating on Google, the service has proven its commitment to transparency and fairness. No hidden fees and a straightforward process foster a trustworthy environment for sellers.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Bike Buyer UK offers numerous advantages, starting with outstanding customer satisfaction. Rated 5 out of 5 on Google, the company is known for smooth and hassle-free sales. Many customers have been pleasantly surprised by the quality of service, even if initially skeptical.",
    "previous": "Bike Buyer UK offers numerous advantages, starting with outstanding customer satisfaction. Rated 5 out of 5 on Google, the company is known for smooth and hassle-free sales. Many customers have been pleasantly surprised by the quality of service, even if initially skeptical.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "original": "Customer testimonials attest to the reliability and ease of selling bikes with Bike Buyer UK. Boasting a 5-star Google rating, the company consistently receives high praise from satisfied customers.",
    "previous": "Customer testimonials attest to the reliability and ease of selling bikes with Bike Buyer UK. Boasting a 5-star Google rating, the company consistently receives high praise from satisfied customers.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-tips-to-sell-my-motorbike-in-oxfordshire-quick-easy-steps/",
    "original": "Moreover, the positive customer feedback speaks volumes. Customers frequently commend the quick and reliable service, contributing to a strong 5-star Google rating at a great price. This high level of customer satisfaction reflects the quality and reliability of the service, encouraging new sellers to contact with confidence.",
    "previous": "Moreover, the positive customer feedback speaks volumes. Customers frequently commend the quick and reliable service, contributing to a strong 5-star Google rating at a great price. This high level of customer satisfaction reflects the quality and reliability of the service, encouraging new sellers to contact with confidence.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/top-tips-to-sell-my-motorbike-in-oxfordshire-quick-easy-steps/",
    "original": "Customer testimonials are vital for building trust in the selling process. Bike Buyer UK has a 5 out of 5 rating on Google, reflecting high customer satisfaction and reliability. This excellent rating encourages new sellers to proceed confidently.",
    "previous": "Customer testimonials are vital for building trust in the selling process. Bike Buyer UK has a 5 out of 5 rating on Google, reflecting high customer satisfaction and reliability. This excellent rating encourages new sellers to proceed confidently.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "Our notable Google rating further highlights our service level. With a strong rating of 5 out of 5, this reflects positive customer experiences and high satisfaction with our service. High customer ratings enhance our credibility and attract new clients seeking a trustworthy and reliable motorbike buyer.",
    "previous": "Our notable Google rating further highlights our service level. With a strong rating of 5 out of 5, this reflects positive customer experiences and high satisfaction with our service. High customer ratings enhance our credibility and attract new clients seeking a trustworthy and reliable motorbike buyer.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/we-buy-bikes-fast-cash-offers-easy-selling/",
    "original": "We proudly hold a 5 out of 5 rating on Google, showcasing our dedication to providing top-notch service and ensuring customer satisfaction. If you’re looking to sell your bike, join our many satisfied customers and experience the easy bike selling process with us.",
    "previous": "We proudly hold a 5 out of 5 rating on Google, showcasing our dedication to providing top-notch service and ensuring customer satisfaction. If you’re looking to sell your bike, join our many satisfied customers and experience the easy bike selling process with us.",
    "replacement": "The Bike Buyer UK homepage shows an attributed Google review snapshot from October 2026: 4.9 out of 5 from 43 reviews. Follow the review links there to read seller experiences.",
    "reason": "Refer to the attributed October 2026 Google snapshot instead of claiming a current perfect rating.",
    "category": "reviews"
  },
  {
    "path": "/faqs/dealer-options/",
    "original": "We have been buying motorcycles and scooters since 2005 and work with both private sellers and dealers across the UK.",
    "previous": "We have been buying motorcycles and scooters since 2005 and work with both private sellers and dealers across the UK.",
    "replacement": "We buy motorcycles and scooters from private sellers and dealers. Tell us the bike’s details for a personal offer.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/faqs/problem-bikes/",
    "original": "We have been buying motorcycles and scooters since 2005 and regularly handle complex sales.",
    "previous": "We have been buying motorcycles and scooters since 2005 and regularly handle complex sales.",
    "replacement": "Tell our team about the motorcycle’s condition and any problems. We review each motorcycle or scooter individually.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/faqs/same-day-sales/",
    "original": "We have been buying motorcycles and scooters since 2005 and have built our service around speed, reliability and transparency.",
    "previous": "We have been buying motorcycles and scooters since 2005 and have built our service around speed, reliability and transparency.",
    "replacement": "Tell us the motorcycle’s make, model, mileage and condition. Our team reviews your details for a personal offer. Collection is arranged at an agreed time if you choose to sell.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/faqs/what-bikes-we-buy/",
    "original": "We have been buying motorcycles and scooters since 2005 and work with private sellers and dealers across England, Scotland and Wales.",
    "previous": "We have been buying motorcycles and scooters since 2005 and work with private sellers and dealers across England, Scotland and Wales.",
    "replacement": "We buy motorcycles and scooters of all brands, ages and conditions. Tell us the make, model, mileage and condition for a personal offer.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/sell-my-motorbike-west-sussex-fast-free-valuation/",
    "original": "At the heart of Bike Buyer UK is our professional team, with over 30 years of collective experience in the automotive industry. Our team members are not only experts in their field but also friendly and approachable, ensuring a welcoming atmosphere for every customer. Excellent service starts with excellent people, and our staff exemplify this philosophy.",
    "previous": "At the heart of Bike Buyer UK is our professional team, with over 30 years of collective experience in the automotive industry. Our team members are not only experts in their field but also friendly and approachable, ensuring a welcoming atmosphere for every customer. Excellent service starts with excellent people, and our staff exemplify this philosophy.",
    "replacement": "Bike Buyer UK’s team can help you understand the selling process, from a personal offer to collection and bank transfer before loading.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  }
];

export const AUDIT_SEO_CORRECTIONS:readonly AuditSeoCorrection[]=[
  {
    "path": "/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/",
    "previous": "This BMW R1200GS was recently bought in Brighton, Sussex by professional motorcycle buyers with over 22 years experience buying and selling used bikes.",
    "replacement": "This BMW R1200GS was purchased in Brighton, Sussex by Bike Buyer UK. Read the motorcycle purchase details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/bike/ducati-monster-s2r-1000-motorcycle-purchased-in-brighton-sussex/",
    "previous": "This Ducati Monster S2R 1000 was recently bought in Brighton, Sussex by professional motorcycle buyers with over 22 years experience buying and selling used bikes.",
    "replacement": "This Ducati Monster S2R 1000 was purchased in Brighton, Sussex by Bike Buyer UK. Read the motorcycle purchase details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/bike/fantic-caballero-scrambler-125-motorcycle-purchased-in-maidstone-kent/",
    "previous": "This Fantic Caballero Scrambler 125 was recently bought in Maidstone, Kent by professional motorcycle buyers with over 22 years experience buying and selling used bikes.",
    "replacement": "This Fantic Caballero Scrambler 125 was purchased in Maidstone, Kent by Bike Buyer UK. Read the motorcycle purchase details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/bike/honda-crf1100-africa-twin-motorcycle-purchased-in-lancing-sussex/",
    "previous": "This Honda CRF1100 Africa Twin was recently bought in Lancing, Sussex by professional motorcycle buyers with over 22 years experience buying and selling used bikes.",
    "replacement": "This Honda CRF1100 Africa Twin was purchased in Lancing, Sussex by Bike Buyer UK. Read the motorcycle purchase details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/bike/honda-nc750x-dct-motorcycle-purchased-in-sunbury-on-thames-surrey/",
    "previous": "This Honda NC750X DCT was recently bought in Sunbury-on-Thames, Surrey by professional motorcycle buyers with over 22 years experience buying and selling used bikes.",
    "replacement": "This Honda NC750X DCT was purchased in Sunbury-on-Thames, Surrey by Bike Buyer UK. Read the motorcycle purchase details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/bike/honda-nc750x-dct-motorcycle-purchased-in-worthing-sussex/",
    "previous": "This Honda NC750X DCT was recently bought in Worthing, Sussex by professional motorcycle buyers with over 22 years experience buying and selling used bikes.",
    "replacement": "This Honda NC750X DCT was purchased in Worthing, Sussex by Bike Buyer UK. Read the motorcycle purchase details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/bike/husqvarna-svartpilen-125-motorcycle-purchased-in-bromley-london/",
    "previous": "This Husqvarna Svartpilen 125 was recently bought in Bromley, London by professional motorcycle buyers with over 22 years experience buying and selling used bikes.",
    "replacement": "This Husqvarna Svartpilen 125 was purchased in Bromley, London by Bike Buyer UK. Read the motorcycle purchase details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/bike/yamaha-xsr-700-motorcycle-purchased-in-feltham-london/",
    "previous": "This Yamaha XSR 700 was recently bought in Feltham, London by professional motorcycle buyers with over 22 years experience buying and selling used bikes.",
    "replacement": "This Yamaha XSR 700 was purchased in Feltham, London by Bike Buyer UK. Read the motorcycle purchase details.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/about-us/",
    "previous": "We Buy Any Bike. Sell your motorcycle or scooter fast with Bike Buyer UK. Free UK collection, same-day bank transfer, DVLA transfer handled. Trusted buyers since 2005.",
    "replacement": "Meet Bike Buyer UK: personal motorcycle offers, free collection across mainland England, Scotland and Wales, and bank transfer before loading.",
    "reason": "Remove a specific business or team duration that has not been owner-confirmed; retain the service facts.",
    "category": "history"
  },
  {
    "path": "/faqs/nationwide-motorcycle-scooter-collection/",
    "previous": "We offer free nationwide motorcycle and scooter collection across England, Scotland and Wales. Fast collection available in many areas.",
    "replacement": "Free motorcycle and scooter collection across mainland England, Scotland and Wales, arranged after an offer is agreed. Payment before loading.",
    "reason": "Use the approved free collection scope: mainland England, Scotland and Wales.",
    "category": "coverage"
  },
  {
    "path": "/instant-free-motorbike-valuation-value-my-motorbike-free/",
    "previous": "Get an instant online valuation for your motorbike today! Discover how to assess your bike's worth quickly and easily. Read the article now!",
    "replacement": "Find out how to request a personal motorcycle offer. Our team reviews your bike details; collection is by arrangement, with payment before loading.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  },
  {
    "path": "/sell-my-bike-in-brighton/",
    "previous": "Looking to sell your bike or motorbike? We buy any bike or motorbike for cash with competitive valuations, Bike buyer uk is fast and free collection. Quick, hassle-free offer today!",
    "replacement": "Request a personal motorcycle or scooter offer in Brighton. Free mainland collection by arrangement and bank transfer payment confirmed before loading.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/top-tips-to-sell-my-bike-buckinghamshire-get-the-best-deal/",
    "previous": "Sell your motorcycle in Buckinghamshire for top cash today. Discover how to get the best deals and make the selling process easy. Read more now!",
    "replacement": "Request a personal motorcycle offer in Buckinghamshire. Free mainland collection by arrangement, with bank transfer confirmed before loading.",
    "reason": "Use the approved bank-transfer payment confirmed before loading; no cash option or guaranteed transfer duration.",
    "category": "payment"
  },
  {
    "path": "/sell-my-bike-in-bexhill-the-best-places-to-get-quick-cash/",
    "previous": "Looking to sell my bike in Bexhill quickly and without hassle? This article will guide you through the best ways to get cash for your motorcycle, covering ev",
    "replacement": "Request a personal motorcycle offer in Bexhill. We review your bike details and arrange collection if you choose to sell, with payment before loading.",
    "reason": "Align the website with personal review of an enquiry; no instant form price, guaranteed response or collection deadline.",
    "category": "process"
  }
];

function correctedModule(module:PreviewModule,rules:readonly AuditBodyCorrection[]):PreviewModule {
 if(module.type!=='bb-article')return module;
 const blocks=(module.fields.blocks??[]) as {text:string;links:{href:string;text:string}[]}[];
 const existing=(module.fields.corrections??[]) as Correction[];
 const applicable=rules.filter(rule=>blocks.some(block=>block.text===rule.original));
 if(!applicable.length)return module;
 let changed=false;const corrections=[...existing];
 for(const rule of applicable){
  const block=blocks.find(block=>block.text===rule.original)!;
  const at=corrections.findIndex(edit=>edit.original===rule.original),prior=at<0?undefined:corrections[at];
  const effective=prior?.replacement??block.text;
  if(effective===rule.replacement)continue;
  if(effective!==rule.previous)throw new Error('Review audit content correction for '+rule.path);
  const links=(prior?.replacementLinks??block.links).filter(link=>rule.replacement.includes(link.text));
  const correction={original:rule.original,replacement:rule.replacement,reason:rule.reason,replacementLinks:links};
  if(at<0)corrections.push(correction);else corrections[at]=correction;
  changed=true;
 }
 return changed?{...module,fields:{...module.fields,corrections}}:module;
}

export function applyAuditContentCorrections(pages:readonly PreviewSnapshot[]):PreviewSnapshot[]{
 return pages.map(page=>{
  const rules=AUDIT_BODY_CORRECTIONS.filter(rule=>rule.path===page.path);
  for(const rule of rules)if(!page.modules.some(module=>module.type==='bb-article'&&Array.isArray(module.fields.blocks)&&module.fields.blocks.some((block:{text:string})=>block.text===rule.original)))throw new Error('Review missing audit source block for '+page.path);
  const modules=page.modules.map(module=>correctedModule(module,rules));
  const meta=AUDIT_SEO_CORRECTIONS.find(rule=>rule.path===page.path);
  if(meta&&page.seo?.description!==meta.previous&&page.seo?.description!==meta.replacement)throw new Error('Review audit SEO correction for '+page.path);
  const seo=meta?{...page.seo,description:meta.replacement}:page.seo;
  return modules.some((module,index)=>module!==page.modules[index])||seo!==page.seo?{...page,modules,seo}:page;
 });
}
