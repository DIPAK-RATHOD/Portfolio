import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Dipak Rathod | AI, ML & Software Engineering',description:'Portfolio of Dipak Rathod — B.Tech AI & Data Science undergraduate, former SWAN Lab (IIT Kharagpur) research intern, and software developer.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
