import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {clientLogos} from '../lib/clients';
import TestimonialSlider from './TestimonialSlider';
import './ClientStrip.css';

const featured = clientLogos.slice(0, 12);

export default function ClientStrip() {
  return <section id="clients" className="section client-strip" aria-labelledby="client-strip-title">
    <div className="section-heading"><div><p className="overline">Freelance clients</p><h2 id="client-strip-title">Brands I’ve worked with.<br/><em>Beyond my day job.</em></h2></div><p>Design and digital work for builders, clinics, <br/>restaurants and growing businesses.</p></div>
    <ul className="client-strip-logos">{featured.map(client => <li key={client.slug}><img src={'/clients/logos/' + client.slug + '.webp'} alt={client.name} width={client.logo!.width} height={client.logo!.height} loading="lazy" decoding="async"/></li>)}</ul>
    <div className="client-strip-feedback"><h3>In their words.</h3><TestimonialSlider id="home-testimonial-slides"/></div>
    <Link href="/clients" className="client-strip-link">See all {clientLogos.length} clients, design work and testimonials <ArrowUpRight size={17}/></Link>
  </section>;
}
