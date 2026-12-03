import type {Metadata} from 'next';
import {siteIndexable,siteOrigin} from '@/content/site-deployment';
import {FloatingContact} from '@/components/bike-buyer/FloatingContact';
import contactStyles from '@/components/bike-buyer/floating-contact.module.css';
import './globals.css';
import './bike-buyer.css';

export const metadata:Metadata={metadataBase:new URL(siteOrigin()),title:{default:'Bike Buyer UK',template:'%s | Bike Buyer UK'},robots:{index:siteIndexable(),follow:siteIndexable()}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-GB"><body className={contactStyles.page}>{children}<FloatingContact/></body></html>;}
