import type { IconName } from '@/components/Icons';

type Item = { id: string; icon: IconName; title: string; text: string };

export const categories: Item[] = [
  { id: 'as-built', icon: 'scan', title: 'As-built modeling', text: 'The building as it stands today, measured from your scan. Usually LOD 200 to 300.' },
  { id: 'feasibility', icon: 'grid', title: 'Feasibility modeling', text: 'Blocks and floor areas, to compare options before money goes into design. LOD 100.' },
  { id: 'design', icon: 'design', title: 'Design modeling', text: 'Architecture, structure and MEP, with the sheets to match. LOD 200 to 300.' },
  { id: 'constructability', icon: 'layers', title: 'Constructability modeling', text: 'Every trade in one model, so clashes are found before site work. LOD 350.' },
  { id: 'fabrication', icon: 'pipe', title: 'Fabrication modeling', text: 'Shop-level parts with their real sizes and connections. LOD 400.' },
  { id: 'final-as-built', icon: 'handover', title: 'Final as-built modeling', text: 'What was really built, for the owner to run the building from. LOD 500.' },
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
  ['Clashes get fixed on screen', 'Moving a duct in the model takes minutes. Moving it on site means stopping work.'],
  ['Reviews take less time', 'Plans, sections and model come from one file, so they all say the same thing.'],
  ['Handover is not a hunt for files', 'The owner gets one set, with names and levels that can be followed later.'],
] as const;

export const addons = [
  { id: 'scan-to-bim', art: 'scanToBim', title: 'Scan to BIM', text: 'We trace your point cloud in Revit: walls, floors, openings, structure and visible services.' },
  { id: 'scan-to-plan', art: 'scanToPlan', title: 'Scan to Plan', text: 'Floor plans, sections and elevations drawn from the scan, so nobody has to go back and measure.' },
] as const;

export const industries = [
  { id: 'data-centers', art: 'dataCenters', title: 'Data centers', text: 'Racks, cooling and cable trays in one model, to plan changes around equipment that stays on.' },
  { id: 'education', art: 'education', title: 'Higher education & K12', text: 'Old campus buildings modeled as they are, so a renovation can be priced from drawings.' },
  { id: 'infrastructure', art: 'infrastructure', title: 'Infrastructure', text: 'Bridges, culverts and station works, modeled stage by stage.' },
] as const;

export const faqs = [
  ['What is included in your 3D modeling and drafting service?', 'We make as-built, feasibility, design, coordination and fabrication models, along with the 2D drawings that are taken from them. You can ask for the model, for the drawings, or for both together.'],
  ['How do your models support coordination?', 'Each discipline is modeled separately on one shared set of levels, grids and coordinates. Your team can then overlay the models and settle the clashes before any work starts on site.'],
  ['Can you work from laser scans or existing drawings?', 'Yes. We can work from point clouds, photos, PDFs, older CAD files and hand sketches. Tell us what you have and we will say whether anything is missing.'],
  ['Do you offer partial modeling or help with one phase?', 'Yes. You can ask for a single floor, a single discipline or a single stage of the project, such as DD or CD modeling, and then add to it later on whenever you need more.'],
];

type Link = { id: string; title: string; text?: string };
type Column = { title: string; icon?: IconName; tone?: string; items: Link[] };
type Menu = { label: string; art: 'scanToBim' | 'infrastructure'; card: { title: string; text: string; to: string }; quote?: boolean; columns: Column[] };

export const menus: Menu[] = [
  { label: 'Services', art: 'scanToBim', quote: true, card: { title: 'See how it works', text: 'Six steps from brief to files', to: 'how-it-works' }, columns: [
    { title: 'Scan', icon: 'scan', tone: '#dff73f', items: [
      { id: 'scan-to-bim', title: 'Scan to BIM', text: 'A 3D model made from your point cloud' },
      { id: 'scan-to-plan', title: 'Scan to Plan', text: 'Measured 2D drawings made from a scan' },
    ] },
    { title: 'Model', icon: 'cube', tone: '#01adff', items: [
      { id: 'as-built', title: 'As-built modeling', text: 'The building as it stands today' },
      { id: 'feasibility', title: 'Feasibility modeling', text: 'Quick models to compare options' },
      { id: 'design', title: 'Design modeling', text: 'Models and sheets for SD, DD and CD' },
      { id: 'final-as-built', title: 'Final as-built modeling', text: 'A record model for the owner' },
    ] },
    { title: 'Build', icon: 'pipe', tone: '#99d6ff', items: [
      { id: 'constructability', title: 'Constructability modeling', text: 'Trade coordination before work on site' },
      { id: 'fabrication', title: 'Fabrication modeling', text: 'Shop-level detail for off-site parts' },
      { id: 'step-4', title: '2D sheet production', text: 'Plans, sections and details on your sheets' },
    ] },
  ] },
  { label: 'Industries', art: 'infrastructure', card: { title: 'Tell us about your building', text: 'We reply by email', to: 'form' }, columns: [
    { title: 'Industries', items: industries.map(({ id, title, text }) => ({ id, title, text })) },
  ] },
];
