// Change the company name, contact details and website address here. Every page uses these.
export const site = {
  name: 'Your Company',
  url: 'https://example.com',
  email: 'hello@example.com',
  phone: '+91 00000 00000',
  address: 'Your office address',
  // Put your own profile links between the quotes. Once live is true, icons without a link are left off.
  social: { facebook: '', instagram: '', linkedin: '', x: '', youtube: '' },
  // Set to true once the details above are your own. Until then search engines are asked to stay away.
  live: false,
};

export const LANDING = '/landing-page/bim-modeling-2d-drawings';

type Photo = { src: string; alt: string } | null;
// To use your own photo, put it in public/photos and name it here:
// intro: { src: '/photos/intro.jpg', alt: 'What the photo shows' }
export const photos: Record<'intro' | 'scanToBim' | 'scanToPlan' | 'showcase' | 'dataCenters' | 'education' | 'infrastructure', Photo> = {
  intro: null, // 506 x 546
  scanToBim: null, // 430 x 216
  scanToPlan: null, // 430 x 216
  showcase: null, // 1385 x 650
  dataCenters: null, // 382 x 436
  education: null, // 382 x 436
  infrastructure: null, // 382 x 436
};

// Only real clients and their own words. While these are empty, sample boxes show in their place;
// once live is true, an empty section is left off the page.
export const clients: { name: string; logo: string }[] = [];
export const testimonials: { quote: string; person: string; company: string }[] = [];

export const interests = [
  { name: 'Scan', detail: 'Scan to BIM, Scan to Plan, Point Cloud Clean-up, Photos and Sketches, Site Records' },
  { name: 'Model', detail: 'As-built Modeling, Feasibility Modeling, Design Modeling, Constructability Modeling, Fabrication Modeling, Final As-built Modeling, Model Updates, Trade Coordination' },
  { name: 'Draw', detail: 'Floor and Ceiling Plans, Sections and Elevations, Installation Drawings' },
];
