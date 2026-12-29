/** What FlowRax makes, from the company's own size list. Prices are given on request. */
export interface PipeType {
  id: string;
  name: string;
  use: string;
  description: string;
  sizes: string[];
  range: string;
  image: { src: string; width: number; height: number };
}

const mm = (...sizes: number[]) => sizes.map((s) => `${s} mm`);

export const PIPES: PipeType[] = [
  {
    id: 'pvc-conduit',
    name: 'PVC Conduit Pipe',
    use: 'Electrical wiring',
    description: 'Carries and protects electrical wiring in walls, ceilings and floors.',
    sizes: mm(20, 25, 32),
    range: '20 to 32 mm',
    image: { src: '/brand/pipes-conduit.webp', width: 170, height: 592 },
  },
  {
    id: 'upvc-plumbing',
    name: 'UPVC Plumbing Pipe',
    use: 'Home and building plumbing',
    description: 'Schedule 40 (Sch-40) pipe for water lines in homes and buildings.',
    sizes: ['1/2"', '3/4"', '1"', '1 1/4"', '1 1/2"', '2"'],
    range: '1/2" to 2", Sch-40',
    image: { src: '/brand/pipes-plumbing.webp', width: 400, height: 808 },
  },
  {
    id: 'agri-pvc-6kg',
    name: 'Agri PVC Pipe, 6 kg',
    use: 'Farming and irrigation',
    description: 'The 6 kg pressure class, for farm water lines that run at higher pressure.',
    sizes: mm(50, 63, 75, 90, 110, 140, 160, 180, 200),
    range: '50 to 200 mm',
    image: { src: '/brand/pipes-agri-6.webp', width: 248, height: 808 },
  },
  {
    id: 'agri-pvc-4kg',
    name: 'Agri PVC Pipe, 4 kg',
    use: 'Farming and irrigation',
    description: 'The 4 kg pressure class, for farm water lines that run at lower pressure.',
    sizes: mm(63, 75, 90, 110, 140, 160, 200),
    range: '63 to 200 mm',
    image: { src: '/brand/pipes-agri-4.webp', width: 198, height: 704 },
  },
];

export const RANGE = [
  { name: 'Water tanks', body: 'Water storage for homes and buildings.', image: { src: '/brand/tank.webp', width: 820, height: 660 } },
  { name: 'Pipe fittings', body: 'Elbows, tees, couplers and brass-threaded fittings.', image: { src: '/brand/fittings.webp', width: 426, height: 666 } },
  { name: 'PVC solvent cement', body: 'For joining PVC pipes and fittings.', image: { src: '/brand/cement.webp', width: 390, height: 450 } },
];
