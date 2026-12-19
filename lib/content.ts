import type { IconName } from '@/components/Icons';

type Item = { id: string; icon: IconName; title: string; text: string };

export const categories: Item[] = [
  { id: 'as-built', icon: 'scan', title: 'As-built modeling', text: 'Laser scans become a measured 3D model and matching 2D drawings, so renovation and coordination can start from what is really there in the building.' },
  { id: 'feasibility', icon: 'grid', title: 'Feasibility modeling', text: 'Simple early models let you compare options, test an idea and judge a site before money goes into design.' },
  { id: 'design', icon: 'design', title: 'Design modeling', text: 'Architectural, structural and MEP models with matching sheets, all of them set up to your own standards for the SD, DD and CD project stages.' },
  { id: 'constructability', icon: 'layers', title: 'Constructability modeling', text: 'Models for general contractors that bring the trades together, so that clashes are found before work starts on site.' },
  { id: 'fabrication', icon: 'pipe', title: 'Fabrication modeling', text: 'Shop-level models and installation drawings for parts that are made off site and then fitted only once in place.' },
  { id: 'final-as-built', icon: 'handover', title: 'Final as-built modeling', text: 'A model that records what was really built, ready for the owner to run the building from and to plan all later changes with.' },
];

export const steps: Item[] = [
  { id: 'step-1', icon: 'calendar', title: 'Project onboarding', text: 'We go through your standards, scans and existing drawings with you, then agree what will be modeled and in how much detail.' },
  { id: 'step-2', icon: 'grid', title: 'Model structure setup', text: 'We set up the templates, levels, grids and file names first, so that every model that follows is consistent.' },
  { id: 'step-3', icon: 'cube', title: '3D model creation', text: 'We build each discipline as its own model, to the level of detail that the next stage of your project really needs.' },
  { id: 'step-4', icon: 'sheet', title: '2D sheet production', text: 'We take plans, sections and details from the model and lay them out on sheets that carry your own title block.' },
  { id: 'step-5', icon: 'review', title: 'QA/QC review', text: 'We check the model and the sheets against the source data and the agreed scope before any file reaches you.' },
  { id: 'step-6', icon: 'deliver', title: 'Delivery and updates', text: 'We send the files in the formats you asked for and keep them up to date whenever the project changes later on.' },
];

export const benefits = [
  ['Fewer clashes on site', 'Reliable as-built and design models keep every team aligned and reduce costly clashes on site.'],
  ['Faster reviews', 'Clear 2D drawings make reviews faster, submittals cleaner and the work in the field more efficient.'],
  ['A simpler handover', 'Consistent files improve quality, cut down rework and make the final project handover much simpler.'],
] as const;

export const addons = [
  { id: 'scan-to-bim', art: 'scanToBim', title: 'Scan to BIM', text: 'We turn your point cloud into a 3D Revit model of the building exactly as it stands today, ready for renovation planning, record drawings, and for architectural, structural or MEP coordination.' },
  { id: 'scan-to-plan', art: 'scanToPlan', title: 'Scan to Plan', text: 'We trace laser scan data into measured 2D drawings, so your team can plan changes, price the work and coordinate trades without going back to site to measure.' },
] as const;

export const industries = [
  { id: 'data-centers', art: 'dataCenters', title: 'Data centers', text: 'Detailed models help teams route services, plan capacity and build in phases around equipment that has to keep running.' },
  { id: 'education', art: 'education', title: 'Higher education & K12', text: 'Measured models and drawings of existing buildings make campus renovations easier to plan, easier to price and to maintain.' },
  { id: 'infrastructure', art: 'infrastructure', title: 'Infrastructure', text: 'Models built to agreed standards help teams check how large civil works go together, stage by stage, with far less rework on site later on.' },
] as const;

export const faqs = [
  ['What is included in your 3D modeling and drafting service?', 'We make as-built, feasibility, design, coordination and fabrication models, along with the 2D drawings that are taken from them. You can ask for the model, for the drawings, or for both together.'],
  ['How do your models support coordination?', 'Each discipline is modeled separately on one shared set of levels, grids and coordinates. Your team can then overlay the models and settle the clashes before any work starts on site.'],
  ['Can you work from laser scans or existing drawings?', 'Yes. We can work from point clouds, photos, PDFs, older CAD files and hand sketches. Tell us what you have and we will say whether anything is missing.'],
  ['Do you offer partial modeling or help with one phase?', 'Yes. You can ask for a single floor, a single discipline or a single stage of the project, such as DD or CD modeling, and then add to it later on whenever you need more.'],
];

type Link = { id: string; title: string; text?: string };
type Column = { title: string; icon?: IconName; tone?: string; items: Link[] };
type Menu = { label: string; art: 'scanToBim' | 'infrastructure' | 'intro'; card: { title: string; text: string; to: string }; quote?: boolean; columns: Column[] };

export const menus: Menu[] = [
  { label: 'Services', art: 'scanToBim', quote: true, card: { title: 'See how it works', text: 'Six steps from brief to files', to: 'how-it-works' }, columns: [
    { title: 'Scan', icon: 'scan', tone: '#2fa37c', items: [
      { id: 'scan-to-bim', title: 'Scan to BIM', text: 'A 3D model made from your point cloud' },
      { id: 'scan-to-plan', title: 'Scan to Plan', text: 'Measured 2D drawings made from a scan' },
    ] },
    { title: 'Model', icon: 'cube', tone: '#ffc23d', items: [
      { id: 'as-built', title: 'As-built modeling', text: 'The building as it stands today' },
      { id: 'feasibility', title: 'Feasibility modeling', text: 'Quick models to compare options' },
      { id: 'design', title: 'Design modeling', text: 'Models and sheets for SD, DD and CD' },
      { id: 'final-as-built', title: 'Final as-built modeling', text: 'A record model for the owner' },
    ] },
    { title: 'Build', icon: 'pipe', tone: '#ff5b1f', items: [
      { id: 'constructability', title: 'Constructability modeling', text: 'Trade coordination before work on site' },
      { id: 'fabrication', title: 'Fabrication modeling', text: 'Shop-level detail for off-site parts' },
      { id: 'step-4', title: '2D sheet production', text: 'Plans, sections and details on your sheets' },
    ] },
  ] },
  { label: 'Solutions', art: 'infrastructure', card: { title: 'Tell us about your project', text: 'We reply by email', to: 'form' }, columns: [
    { title: 'Industries', items: industries.map(({ id, title }) => ({ id, title })) },
  ] },
  { label: 'Resources', art: 'intro', card: { title: 'Questions and answers', text: 'What people ask first', to: 'faqs' }, columns: [
    { title: 'Resources', items: [{ id: 'benefits', title: 'Benefits' }, { id: 'categories', title: 'Modeling categories' }, { id: 'how-it-works', title: 'How it works' }, { id: 'faqs', title: 'FAQs' }] },
  ] },
];
