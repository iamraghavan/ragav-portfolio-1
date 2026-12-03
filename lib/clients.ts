// Freelance clients, design samples and client testimonials.
// Only add links and work types the owner has confirmed. Do not infer them.

export type Client = {
  slug: string;
  name: string;
  location?: string;
  logo?: {width: number; height: number};
  links?: {label: string; href: string}[];
  services?: string[];
};

export type DesignSample = {slug: string; client: string; title: string; format: string; width: number; height: number};
export type Testimonial = {quote: string; name: string; company: string; location: string};

export const clients: Client[] = [
  {slug: 'benchmark-builders', name: 'Benchmark Builders', location: 'Guduvancheri, Chennai', logo: {width: 280, height: 200}, links: [{label: 'Instagram', href: 'https://www.instagram.com/bmbuilders.official/'}]},
  {slug: 'spr-properties', name: 'SPR Properties', location: 'West Tambaram, Chennai'},
  {slug: 'sss-chits', name: 'SSS Chits (P) Ltd', location: 'Nagapattinam'},
  {slug: 'madras-briyani', name: 'The Madras Briyani', location: 'Guduvancheri, Chennai'},
  {slug: 'cosmos-clinique', name: 'Cosmos Clinique', location: 'Kolathur, Chennai', logo: {width: 193, height: 193}},
  {slug: 'dreamhome-builders', name: 'Dreamhome Builders', logo: {width: 393, height: 200}},
  {slug: 'nithiya-vibe-exports', name: 'Nithiya Vibe Exports', location: 'Nagapattinam', links: [{label: 'Website', href: 'https://nithiyavibeexport.com/'}]},
  {slug: 'kurudhi', name: 'Kurudhi.com', logo: {width: 400, height: 86}, links: [{label: 'Website', href: 'https://kurudhi.com'}]},
  {slug: 'sri-thiruthani-builders', name: 'Sri Thiruthani Builders & Foundation', location: 'Chennai', logo: {width: 330, height: 200}},
  {slug: 'egspj-international-school', name: 'EGSPJ International School', location: 'Nagapattinam', logo: {width: 400, height: 170}},
  {slug: 'gogreen', name: 'GoGreen LLC', location: 'Denver, USA', logo: {width: 400, height: 131}, links: [{label: 'Website', href: 'https://gogreenllc.org/'}]},
  {slug: 'deva-constructions', name: 'Deva Constructions', location: 'Madurai', logo: {width: 192, height: 200}},
  {slug: 'apex-heart-hospital', name: 'Apex Heart Hospital', location: 'Thanjavur', logo: {width: 400, height: 141}, links: [{label: 'Website', href: 'https://apexhearthospital.com/'}]},
  {slug: 'chandrakumar-technologies', name: 'Chandrakumar Technologies', logo: {width: 255, height: 41}},
  {slug: 'ikon-constructions', name: 'IKON Constructions', logo: {width: 314, height: 200}, links: [{label: 'Website', href: 'https://www.ikonconstructions.com/'}, {label: 'Instagram', href: 'https://www.instagram.com/ikonconstructions/'}]},
  {slug: 'circuits-99', name: 'Circuits 99', logo: {width: 400, height: 104}},
  {slug: 'q3-car-care', name: 'Q3 Car Care', logo: {width: 150, height: 75}},
  {slug: 'waggy-tails', name: 'Waggy Tails', logo: {width: 400, height: 98}},
  {slug: 'aadhithya-builders', name: 'Aadhithya Builders', logo: {width: 400, height: 129}},
  {slug: 'shivan-construction', name: 'Shivan Construction', logo: {width: 400, height: 135}},
  {slug: 'chendura-builder', name: 'Chendura Builder', logo: {width: 238, height: 170}},
  {slug: 'tinybrick-properties', name: 'Tinybrick Properties', logo: {width: 400, height: 80}},
  {slug: 'gravity-space', name: 'Gravity Space', logo: {width: 400, height: 120}},
  {slug: 'padmas-organics', name: 'Padma’s Organics', logo: {width: 199, height: 200}},
  {slug: 'theia', name: 'Theia', logo: {width: 400, height: 110}, links: [{label: 'Theia Fashion Jewelry', href: 'https://www.instagram.com/theia_fashion_jewelry/'}, {label: 'Theia Finanz', href: 'https://www.instagram.com/theia_finanz/'}]},
  {slug: 'harvest-foods', name: 'Harvest Foods', location: 'USA', logo: {width: 128, height: 127}, links: [{label: 'Instagram', href: 'https://www.instagram.com/harvestfoodsusa/'}]},
  {slug: 'istanbul-kitchen', name: 'Istanbul Kitchen', logo: {width: 225, height: 200}},
  {slug: 'starbite', name: 'Starbite', logo: {width: 395, height: 200}},
];

export const clientLogos = clients.filter(client => client.logo);
export const clientDirectory = [...clients].sort((a, b) => Number(!!b.links?.length) - Number(!!a.links?.length));

export const designSamples: DesignSample[] = [
  {slug: 'benchmark-builders-brochure-front', client: 'benchmark-builders', title: 'Apartment brochure', format: 'Brochure · front', width: 452, height: 640},
  {slug: 'benchmark-builders-brochure-back', client: 'benchmark-builders', title: 'Apartment brochure', format: 'Brochure · back', width: 452, height: 640},
  {slug: 'benchmark-builders-pamphlet-front', client: 'benchmark-builders', title: 'Construction packages', format: 'Pamphlet · front', width: 452, height: 640},
  {slug: 'benchmark-builders-pamphlet-back', client: 'benchmark-builders', title: 'Material specification', format: 'Pamphlet · back', width: 452, height: 640},
  {slug: 'benchmark-builders-pamphlet-2024-front', client: 'benchmark-builders', title: 'Construction packages', format: 'Pamphlet · front', width: 452, height: 640},
  {slug: 'benchmark-builders-pamphlet-2024-back', client: 'benchmark-builders', title: 'Material specification', format: 'Pamphlet · back', width: 452, height: 640},
  {slug: 'benchmark-builders-social', client: 'benchmark-builders', title: 'The perfect home', format: 'Social media post', width: 640, height: 640},
  {slug: 'benchmark-builders-referral', client: 'benchmark-builders', title: 'Refer & earn campaign', format: 'Social media post', width: 640, height: 640},
  {slug: 'benchmark-builders-hoarding-8x6', client: 'benchmark-builders', title: 'Build dreams, construct futures', format: 'Outdoor hoarding', width: 640, height: 480},
  {slug: 'benchmark-builders-hoarding-8x6-2025', client: 'benchmark-builders', title: 'Packages and features', format: 'Outdoor hoarding', width: 640, height: 480},
  {slug: 'benchmark-builders-banner-8x2', client: 'benchmark-builders', title: 'Packages from ₹2,499/sq.ft', format: 'Flex banner', width: 640, height: 320},
  {slug: 'benchmark-builders-banner-4x2', client: 'benchmark-builders', title: 'Packages and features', format: 'Flex banner', width: 640, height: 320},
  {slug: 'benchmark-builders-banner-4x2-final', client: 'benchmark-builders', title: 'We build the home of your dreams', format: 'Flex banner', width: 640, height: 320},
  {slug: 'benchmark-builders-banner-18x36', client: 'benchmark-builders', title: 'We build the home of your dreams', format: 'Banner', width: 640, height: 320},
  {slug: 'spr-properties-dream-house', client: 'spr-properties', title: 'Looking for a dream house?', format: 'Social media post', width: 640, height: 640},
  {slug: 'spr-properties-residential-plot', client: 'spr-properties', title: 'Residential plots, Padappai', format: 'Social media post', width: 640, height: 640},
  {slug: 'spr-properties-green-grove', client: 'spr-properties', title: 'Green Grove Farms launch', format: 'Social media post', width: 640, height: 640},
  {slug: 'spr-properties-green-grove-offer', client: 'spr-properties', title: 'Green Grove Farms offer', format: 'Social media post', width: 640, height: 640},
  {slug: 'spr-properties-pamphlet-front', client: 'spr-properties', title: 'Green Grove Farms', format: 'Pamphlet · front', width: 452, height: 640},
  {slug: 'spr-properties-pamphlet-back', client: 'spr-properties', title: 'Plot layout and features', format: 'Pamphlet · back', width: 452, height: 640},
  {slug: 'sss-chits-festival', client: 'sss-chits', title: 'Chit festival', format: 'Social media post', width: 640, height: 640},
  {slug: 'sss-chits-savings-2025-03', client: 'sss-chits', title: 'Savings for farmers', format: 'Social media post', width: 640, height: 640},
  {slug: 'sss-chits-schemes-2025-03', client: 'sss-chits', title: 'Chit schemes from ₹1 lakh', format: 'Social media post', width: 640, height: 640},
  {slug: 'sss-chits-family-schemes', client: 'sss-chits', title: 'Schemes for your family', format: 'Social media post', width: 640, height: 640},
  {slug: 'sss-chits-hiring', client: 'sss-chits', title: 'We are hiring', format: 'Recruitment post', width: 640, height: 640},
  {slug: 'madras-briyani-banner-10x10', client: 'madras-briyani', title: 'Buy two, get one free', format: 'Square banner', width: 640, height: 640},
  {slug: 'madras-briyani-banner-6x6', client: 'madras-briyani', title: 'Buy two, get one free', format: 'Square banner', width: 640, height: 640},
  {slug: 'madras-briyani-christmas', client: 'madras-briyani', title: 'Christmas & New Year offer', format: 'Social media post', width: 640, height: 640},
  {slug: 'madras-briyani-menu-a4', client: 'madras-briyani', title: 'Taste of Madras', format: 'A4 flyer', width: 452, height: 640},
  {slug: 'cosmos-clinique-offer', client: 'cosmos-clinique', title: 'Clear skin offer', format: 'Social media post', width: 640, height: 640},
  {slug: 'cosmos-clinique-new-location', client: 'cosmos-clinique', title: 'New location announcement', format: 'Social media post', width: 640, height: 640},
  {slug: 'dreamhome-modern-home', client: 'dreamhome-builders', title: 'Modern homes for sale', format: 'Social media post', width: 640, height: 640},
  {slug: 'nithiya-vibe-exports-nameboard', client: 'nithiya-vibe-exports', title: 'Business name board', format: 'Name board', width: 640, height: 240},
];

// Quoted exactly as supplied by clients. Testimonials naming another business are intentionally excluded.
export const testimonials: Testimonial[] = [
  {quote: 'Raghavan is a visionary leader with a passion for driving positive change. His strategic insights and commitment to excellence have made a lasting impact in the tech industry.', name: 'Sathish Kotti', company: 'Sri Thiruthani Builders and Foundation', location: 'Chennai'},
  {quote: 'Their digital solutions have been instrumental in modernizing our school’s operations. A truly collaborative and effective team.', name: 'Mr. Karikalan', company: 'EGSPJ International School', location: 'Kadambadi'},
  {quote: 'Thanks to their e-commerce expertise, our online product sales have seen significant growth. We couldn’t be happier.', name: 'Aishwarya', company: 'Thirukumaran Online Product', location: 'Porayar'},
  {quote: 'A reliable technology partner that helped us streamline our export business. Their support is top-notch.', name: 'Nithiya', company: 'Nithiya Vibe Exports', location: 'Nagapattinam'},
  {quote: 'The media and design work they delivered was outstanding. They have a great eye for detail and creativity.', name: 'PappaKannan', company: 'Sri Finance Planner', location: 'Nagapattinam'},
  {quote: 'Excellent media and design services that have elevated our brand’s visual identity. Highly professional.', name: 'Michael Raj', company: 'Harthvik Engineering', location: 'Ambattur'},
  {quote: 'Their design work for our finserv company was both professional and effective, helping us build trust with our clients.', name: 'Prakash', company: 'Easylife Finserv', location: 'Nagapattinam'},
  {quote: 'AF GLOBAL ENTERPRISES has benefited greatly from their IT solutions. They are a key partner in our success.', name: 'Hufaizullah Asifullah', company: 'AF GLOBAL ENTERPRISES', location: 'Chennai'},
];

// Campaign results supplied by the owner from the ad accounts. Never add estimated or sample figures.
// spend is in rupees. The combined row on /clients is calculated from these rows.
export type CampaignResult = {client: string; channel: 'Meta Ads' | 'Google Ads' | 'BTL'; period: string; spend?: number; leads?: number; result?: string};
export const campaignResults: CampaignResult[] = [];
