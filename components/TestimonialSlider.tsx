import {Quote} from 'lucide-react';
import CardSlider from './CardSlider';
import {testimonials} from '../lib/clients';
import './TestimonialSlider.css';

export default function TestimonialSlider({id}: {id: string}) {
  return <CardSlider id={id} label="Client feedback" className="testimonial-slider">
    {testimonials.map((item, index) => <li key={item.name} className="testimonial-card" aria-roledescription="slide" aria-label={(index + 1) + ' of ' + testimonials.length}><figure>
      <Quote size={22} aria-hidden="true"/>
      <blockquote><p>{item.quote}</p></blockquote>
      <figcaption><strong>{item.name}</strong><span>{item.company} · {item.location}</span></figcaption>
    </figure></li>)}
  </CardSlider>;
}
