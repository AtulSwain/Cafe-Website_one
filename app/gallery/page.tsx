import {GalleryWall} from '@/components/Site'
import type {Metadata} from 'next'
export const metadata:Metadata={title:'Gallery | Maison Verde',description:'A collage of the Maison Verde café, coffee and pastry counter.'}
export default function GalleryPage(){return <main><header className="gallery-page-head"><span className="eyebrow">THE LIGHT · THE TABLE · THE LITTLE THINGS</span><h1 className="display">A closer <i>look.</i></h1><p>A collage from the room and the counter. All photography is original AI-generated portfolio imagery.</p></header><section className="gallery-page-body"><GalleryWall/></section></main>}
