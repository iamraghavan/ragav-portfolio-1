'use client';

import {useState} from 'react';
import CardSlider from './CardSlider';
import {clients, designSamples} from '../lib/clients';
import './DesignGallery.css';

const names = Object.fromEntries(clients.map(client => [client.slug, client.name]));
const filters = [...new Set(designSamples.map(sample => sample.client))];

export default function DesignGallery() {
  const [filter, setFilter] = useState('all');
  const items = filter === 'all' ? designSamples : designSamples.filter(sample => sample.client === filter);
  return <div className="design-gallery">
    <div className="design-filters" role="group" aria-label="Filter designs by client">
      {['all', ...filters].map(slug => <button type="button" key={slug} aria-pressed={filter === slug} onClick={() => setFilter(slug)}>{slug === 'all' ? 'All clients' : names[slug]}</button>)}
    </div>
    <p className="design-count" aria-live="polite">{items.length} designs{filter === 'all' ? '' : ' for ' + names[filter]}</p>
    <CardSlider key={filter} id="design-slides" label="Client design gallery">
      {items.map((sample, index) => <li key={sample.slug} className="design-slide" style={{'--ratio': sample.width / sample.height} as React.CSSProperties} aria-roledescription="slide" aria-label={(index + 1) + ' of ' + items.length}>
        <a href={'/clients/design/' + sample.slug + '.webp'} target="_blank" rel="noopener noreferrer">
          <span className="design-slide-frame"><img src={'/clients/design/' + sample.slug + '-thumb.webp'} alt={names[sample.client] + ' — ' + sample.title + ' (' + sample.format.toLowerCase() + ')'} width={sample.width} height={sample.height} loading="lazy" decoding="async"/></span>
          <span className="design-slide-caption"><small>{names[sample.client]}</small><strong>{sample.title}</strong><small>{sample.format}</small></span>
        </a>
      </li>)}
    </CardSlider>
  </div>;
}
