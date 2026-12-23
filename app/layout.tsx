import type {Metadata} from 'next'
import './globals.css'
import {Header,Footer} from '@/components/Site'
export const metadata:Metadata={title:'Maison Verde — Café & Pâtisserie',description:'Specialty coffee, freshly baked pastries and beautiful moments, thoughtfully served.',robots:{index:false,follow:false},openGraph:{title:'Maison Verde — Life tastes better, slowly.',description:'A slower morning, a better cup, and something made by hand.'}}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
