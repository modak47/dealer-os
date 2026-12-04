import type {Metadata} from 'next';
import {siteIndexable,siteCanonicalOrigin} from '@/content/site-deployment';
import {bikeBuyerIcons} from '@/content/bike-buyer-icons';
import {FloatingContact} from '@/components/bike-buyer/FloatingContact';
import contactStyles from '@/components/bike-buyer/floating-contact.module.css';
import './globals.css';
import './bike-buyer.css';

export const metadata:Metadata={metadataBase:new URL(siteCanonicalOrigin()),title:{default:'Bike Buyer UK',template:'%s | Bike Buyer UK'},robots:{index:siteIndexable(),follow:true},icons:bikeBuyerIcons};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-GB"><head><link rel="preload" href="/bike-buyer/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body className={contactStyles.page}>{children}<FloatingContact/></body></html>;}
