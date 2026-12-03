import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowUpRight, MapPin} from 'lucide-react';
import {campaignResults, clientDirectory, clientLogos} from '../../lib/clients';
import DesignGallery from '../../components/DesignGallery';
import TestimonialSlider from '../../components/TestimonialSlider';
import CampaignTable from '../../components/CampaignTable';
import {pageMetadata} from '../../lib/site';

const title = 'Freelance clients & graphic design work';
const description = 'Brands J.S. Raghavan has worked with as a freelancer: digital marketing, Meta Ads, BTL activities, graphic design and websites for builders, clinics, restaurants and finance firms in Chennai, Nagapattinam and the USA.';

export const metadata: Metadata = pageMetadata({title, description, path: '/clients'});

const clientServices = ['Digital marketing', 'Meta Ads', 'BTL activities', 'Websites'];

export default function ClientsPage() {
  return <main id="clients-main" className="case-page">
    <div className="case-heading"><p className="overline">Freelance clients</p><h1>Brands I’ve worked with.<br/><em>Work you can see.</em></h1><p>Alongside my in-house marketing role, I’ve worked with builders, clinics, restaurants, finance firms and growing businesses in Tamil Nadu and abroad.</p></div>

    <section className="clients-block" aria-labelledby="clients-logos-title">
      <h2 id="clients-logos-title" className="clients-label">{clientLogos.length} client brands</h2>
      <ul className="client-logos">{clientLogos.map(client => <li key={client.slug}><img src={'/clients/logos/' + client.slug + '.webp'} alt={client.name} width={client.logo!.width} height={client.logo!.height} loading="lazy" decoding="async"/></li>)}</ul>
    </section>

    <section className="clients-block" aria-labelledby="clients-directory-title">
      <div className="clients-section-heading"><p className="overline">Client projects</p><h2 id="clients-directory-title">Who I worked with.<br/><em>What I delivered.</em></h2><p>Freelance work across digital marketing, Meta Ads, BTL activities and websites.</p><ul className="client-services client-services-all" aria-label="Services for clients">{clientServices.map(service => <li key={service}>{service}</li>)}</ul></div>
      <ul className="client-directory">{clientDirectory.map(client => <li key={client.slug}>
        <div><h3>{client.name}</h3>{client.location && <p className="client-location"><MapPin size={14}/> {client.location}</p>}</div>
        {client.services && <ul className="client-services">{client.services.map(service => <li key={service}>{service}</li>)}</ul>}
        {client.links && <p className="client-links">{client.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label + ' — ' + client.name}>{link.label} <ArrowUpRight size={14}/></a>)}</p>}
      </li>)}</ul>
    </section>

    {campaignResults.length > 0 && <section className="clients-block" aria-labelledby="clients-results-title">
      <div className="clients-section-heading"><p className="overline">Campaign results</p><h2 id="clients-results-title">Spend, leads and<br/><em>cost per lead.</em></h2><p>Figures from the client ad accounts I managed. The combined row is calculated from the rows above.</p></div>
      <CampaignTable/>
    </section>}

    <section className="clients-block" aria-labelledby="clients-design-title">
      <div className="clients-section-heading"><p className="overline">Graphic design</p><h2 id="clients-design-title">Print and social.<br/><em>Made to be noticed.</em></h2><p>Brochures, pamphlets, hoardings, banners and social media posts created for client campaigns. Swipe or use the arrows to browse, and select a design to open it at full size.</p></div>
      <DesignGallery/>
    </section>

    <section className="clients-block" aria-labelledby="clients-testimonials-title">
      <div className="clients-section-heading"><p className="overline">Client feedback</p><h2 id="clients-testimonials-title">In their words.</h2><p>Shared by clients and quoted as written. Some refer to the wider team I worked with.</p></div>
      <TestimonialSlider id="clients-testimonial-slides"/>
    </section>

    <section className="case-cta"><div><h2>Need design or marketing support?</h2><p>Tell me about your brand, campaign or project.</p></div><Link href="/#contact" className="button primary">Get in touch <ArrowUpRight size={18}/></Link></section>
  </main>;
}
