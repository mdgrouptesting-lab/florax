/** What FlowRax makes, from the company's own size list. Prices are given on request. */
export interface CatalogItem {
  id: string;
  name: string;
  use: string;
  description: string;
  option: 'size' | 'layer'; // what the customer chooses
  sizes: string[];
  capacities?: string[]; // tanks only
  range: string;
  image: { src: string; width: number; height: number };
}

const mm = (...sizes: number[]) => sizes.map((s) => `${s} mm`);

export const PIPES: CatalogItem[] = [
  {
    id: 'pvc-conduit',
    name: 'PVC Conduit Pipe',
    use: 'Electrical wiring',
    description: 'Carries and protects electrical wiring in walls, ceilings and floors.',
    option: 'size',
    sizes: mm(20, 25, 32),
    range: '20 to 32 mm',
    image: { src: '/brand/pipes-conduit.webp', width: 170, height: 592 },
  },
  {
    id: 'upvc-plumbing',
    name: 'UPVC Plumbing Pipe',
    use: 'Home and building plumbing',
    description: 'Schedule 40 (Sch-40) pipe for water lines in homes and buildings.',
    option: 'size',
    sizes: ['1/2"', '3/4"', '1"', '1 1/4"', '1 1/2"', '2"'],
    range: '1/2" to 2", Sch-40',
    image: { src: '/brand/pipes-plumbing.webp', width: 400, height: 808 },
  },
  {
    id: 'agri-pvc-6kg',
    name: 'Agri PVC Pipe, 6 kg',
    use: 'Farming and irrigation',
    description: 'The 6 kg pressure class, for farm water lines that run at higher pressure.',
    option: 'size',
    sizes: mm(50, 63, 75, 90, 110, 140, 160, 180, 200),
    range: '50 to 200 mm',
    image: { src: '/brand/pipes-agri-6.webp', width: 248, height: 808 },
  },
  {
    id: 'agri-pvc-4kg',
    name: 'Agri PVC Pipe, 4 kg',
    use: 'Farming and irrigation',
    description: 'The 4 kg pressure class, for farm water lines that run at lower pressure.',
    option: 'size',
    sizes: mm(63, 75, 90, 110, 140, 160, 200),
    range: '63 to 200 mm',
    image: { src: '/brand/pipes-agri-4.webp', width: 198, height: 704 },
  },
];

export const TANK: CatalogItem = {
  id: 'water-tanks',
  name: 'Multi-Layer Water Tank',
  use: 'Water storage',
  description: 'Water storage tanks for homes and buildings, from 500 to 2,000 litres and in up to 10 layers.',
  option: 'layer',
  sizes: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `${n} layer`),
  capacities: ['500 litre', '1,000 litre', '2,000 litre'],
  range: 'Up to 10 layers',
  image: { src: '/brand/tank.webp', width: 820, height: 660 },
};

export interface RangeItem {
  name: string;
  body: string;
  image: CatalogItem['image'];
  href?: string; // set when the product has its own options to choose from
}

export const RANGE: RangeItem[] = [
  { name: 'Multi-layer water tanks', body: '500 to 2,000 litre tanks for homes and buildings, in up to 10 layers.', image: TANK.image, href: `/products#${TANK.id}` },
  { name: 'Pipe fittings', body: 'Elbows, tees, couplers and brass-threaded fittings.', image: { src: '/brand/fittings.webp', width: 426, height: 666 } },
  { name: 'PVC solvent cement', body: 'For joining PVC pipes and fittings.', image: { src: '/brand/cement.webp', width: 390, height: 450 } },
];
