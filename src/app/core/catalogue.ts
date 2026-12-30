import { ModelSpec } from '../three/specs';

export interface Finish {
  name: string;
  hex: string;
}

export interface Product {
  slug: string;
  name: string;
  summary: string;
  spec: ModelSpec;
  finishes: Finish[];
  sizes: string[];
  details: string[];
  /** In rupees. Leave out to show "Price on enquiry". */
  price?: number;
}

export interface Category {
  slug: 'sofas' | 'chairs' | 'dining-tables' | 'mattresses' | 'curtains' | 'pillows';
  name: string;
  intro: string;
  /** Wall colour behind the pieces. */
  wall: string;
  finishLabel: string;
  /** Labels for the moving part of the 3D model, as [closed, open]. */
  reveal?: [string, string];
  products: Product[];
}

const teal = { name: 'Teal', hex: '#2f6f73' };
const rust = { name: 'Rust', hex: '#b9552f' };
const oat = { name: 'Oat', hex: '#dccfb9' };
const slate = { name: 'Slate', hex: '#56616d' };
const olive = { name: 'Olive', hex: '#6f7446' };
const mustard = { name: 'Mustard', hex: '#d9a02f' };
const wine = { name: 'Wine', hex: '#74283a' };
const navy = { name: 'Navy', hex: '#2b3f63' };
const blush = { name: 'Blush', hex: '#dba9a0' };
const white = { name: 'White', hex: '#f6f3ee' };
const sky = { name: 'Sky', hex: '#a9c2de' };

const sheesham = { name: 'Sheesham', hex: '#8a5230' };
const teak = { name: 'Teak', hex: '#b98046' };
const walnut = { name: 'Walnut', hex: '#5f3f2b' };
const ash = { name: 'Natural ash', hex: '#dcbf94' };

/** Sample range. Edit names, sizes, materials and prices to match the real stock. */
export const categories: Category[] = [
  {
    slug: 'sofas',
    name: 'Sofas',
    intro: 'Two-seaters to corner sofas, upholstered in the colour you choose.',
    wall: '#ecbfb3',
    finishLabel: 'Fabric',
    products: [
      {
        slug: 'aangan',
        name: 'Aangan three-seater',
        summary: 'Square arms, deep seats and loose back cushions.',
        spec: { kind: 'sofa', width: 2.15, seats: 3, arm: 'track', accent: '#e3b04b' },
        finishes: [teal, rust, oat, slate],
        sizes: ['3 seater, 215 cm', '2 seater, 155 cm'],
        details: ['Solid wood frame', 'High-density foam seats', 'Removable cushion covers'],
      },
      {
        slug: 'haveli',
        name: 'Haveli Chesterfield',
        summary: 'Rolled arms and a deep-buttoned back.',
        spec: { kind: 'sofa', width: 2.1, seats: 2, arm: 'roll', tufted: true, accent: '#d8b98a' },
        finishes: [wine, olive, navy, rust],
        sizes: ['3 seater, 210 cm', '2 seater, 165 cm'],
        details: ['Hand-buttoned back', 'Velvet or leatherette', 'Turned wooden feet'],
      },
      {
        slug: 'kona',
        name: 'Kona corner sofa',
        summary: 'A long chaise on one side for stretching out.',
        spec: {
          kind: 'sofa',
          width: 2.55,
          seats: 3,
          arm: 'track',
          chaise: true,
          accent: '#c96f4a',
        },
        finishes: [slate, oat, olive, teal],
        sizes: ['Chaise on the right, 255 cm', 'Chaise on the left, 255 cm'],
        details: ['Solid wood frame', 'Chaise 160 cm deep', 'Removable cushion covers'],
      },
      {
        slug: 'jhula',
        name: 'Jhula two-seater',
        summary: 'An open wooden frame that suits smaller rooms.',
        spec: { kind: 'sofa', width: 1.5, seats: 2, arm: 'wood', accent: '#f0e4cf' },
        finishes: [mustard, teal, blush, slate],
        sizes: ['2 seater, 150 cm', '3 seater, 200 cm'],
        details: ['Exposed wooden frame', 'Lift-off cushions', 'Light enough for two to move'],
      },
    ],
  },
  {
    slug: 'chairs',
    name: 'Chairs',
    intro: 'For the table, the reading corner and the balcony.',
    wall: '#e2dcda',
    finishLabel: 'Seat fabric',
    products: [
      {
        slug: 'katori',
        name: 'Katori tub chair',
        summary: 'A rounded, channelled back that wraps around you.',
        spec: { kind: 'chair', style: 'barrel', wood: '#6b4428' },
        finishes: [rust, teal, wine, oat],
        sizes: ['One size, 76 cm wide'],
        details: ['Channel-stitched back', 'Velvet or cotton blend', 'Splayed wooden legs'],
      },
      {
        slug: 'dopahar',
        name: 'Dopahar lounge chair',
        summary: 'Low, reclined and made for afternoons.',
        spec: { kind: 'chair', style: 'lounge', wood: '#a86f3e' },
        finishes: [olive, navy, white, rust],
        sizes: ['One size, 78 cm wide'],
        details: ['Solid wood frame', 'Lift-off cushions', 'Flat, wide armrests'],
      },
      {
        slug: 'nani',
        name: 'Nani rocking chair',
        summary: 'A spindle-back rocker with a padded seat.',
        spec: { kind: 'chair', style: 'rocker', wood: '#7a4a2a' },
        finishes: [oat, teal, wine, mustard],
        sizes: ['One size, 60 cm wide'],
        details: ['Spindle back', 'Curved wooden runners', 'Tie-on seat cushion'],
      },
      {
        slug: 'saada',
        name: 'Saada dining chair',
        summary: 'A plain, sturdy chair with a curved backrest.',
        spec: { kind: 'chair', style: 'dining', wood: '#8a5230' },
        finishes: [navy, oat, olive, rust],
        sizes: ['Single chair', 'Pair', 'Set of 4', 'Set of 6'],
        details: ['Seat height 46 cm', 'Solid wood frame', 'Padded seat'],
      },
    ],
  },
  {
    slug: 'dining-tables',
    name: 'Dining tables',
    intro: 'Tables for four to six, with chairs to match.',
    wall: '#e2dcda',
    finishLabel: 'Wood',
    reveal: ['Tuck the chairs in', 'Pull the chairs out'],
    products: [
      {
        slug: 'parivar',
        name: 'Parivar six-seater',
        summary: 'A family table on four tapered legs.',
        spec: {
          kind: 'table',
          shape: 'rect',
          width: 1.8,
          depth: 0.92,
          base: 'legs',
          top: 'wood',
          chairs: 6,
          seat: '#e4dccd',
        },
        finishes: [sheesham, teak, walnut, ash],
        sizes: ['Table and 6 chairs', 'Table and 4 chairs', 'Table only'],
        details: ['Top 180 × 92 cm', 'Solid wood', 'Height 75 cm'],
      },
      {
        slug: 'chaupal',
        name: 'Chaupal round table',
        summary: 'A round top on one turned pedestal.',
        spec: {
          kind: 'table',
          shape: 'round',
          width: 1.15,
          depth: 1.15,
          base: 'pedestal',
          top: 'wood',
          chairs: 4,
          seat: '#4f6d66',
        },
        finishes: [teak, sheesham, walnut, ash],
        sizes: ['Table and 4 chairs', 'Table only'],
        details: ['Top 115 cm across', 'Turned solid wood base', 'Height 75 cm'],
      },
      {
        slug: 'sangam',
        name: 'Sangam marble table',
        summary: 'A pale marble top on black metal loops.',
        spec: {
          kind: 'table',
          shape: 'rect',
          width: 1.6,
          depth: 0.88,
          base: 'metal',
          top: 'marble',
          chairs: 4,
          seat: '#8b4a3a',
        },
        finishes: [{ name: 'White marble', hex: '#f4f3f0' }],
        sizes: ['Table and 4 chairs', 'Table only'],
        details: ['Top 160 × 88 cm', 'Powder-coated metal base', 'Wipe-clean surface'],
      },
      {
        slug: 'karigar',
        name: 'Karigar trestle table',
        summary: 'Crossed legs and a long stretcher, workshop style.',
        spec: {
          kind: 'table',
          shape: 'rect',
          width: 1.8,
          depth: 0.9,
          base: 'trestle',
          top: 'wood',
          chairs: 4,
          seat: '#39465a',
        },
        finishes: [ash, teak, sheesham, walnut],
        sizes: ['Table and 4 chairs', 'Table only'],
        details: ['Top 180 × 90 cm', 'Comes apart for moving', 'Height 75 cm'],
      },
    ],
  },
  {
    slug: 'mattresses',
    name: 'Mattresses',
    intro: 'Pull each one apart to see what you would be sleeping on.',
    wall: '#f0b73c',
    finishLabel: 'Cover',
    reveal: ['See the layers', 'Close it up'],
    products: [
      {
        slug: 'neend',
        name: 'Neend pocket spring',
        summary: 'Separate springs under a soft foam layer.',
        spec: {
          kind: 'mattress',
          layers: [
            { kind: 'foam', height: 0.05, color: '#f3dfae' },
            { kind: 'spring', height: 0.13, color: '#c3c8cf' },
            { kind: 'foam', height: 0.03, color: '#a9c4d9' },
          ],
        },
        finishes: [white, sky, blush],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Quilted cover', 'Comfort foam', 'Pocket springs', 'Firm base foam'],
      },
      {
        slug: 'badal',
        name: 'Badal memory foam',
        summary: 'Slow, moulding foam on a supportive core.',
        spec: {
          kind: 'mattress',
          layers: [
            { kind: 'foam', height: 0.06, color: '#cfe3dc' },
            { kind: 'foam', height: 0.05, color: '#8fb8b3' },
            { kind: 'foam', height: 0.09, color: '#5d8790' },
          ],
        },
        finishes: [sky, white, oat],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Quilted cover', 'Memory foam', 'Transition foam', 'Support foam'],
      },
      {
        slug: 'sthir',
        name: 'Sthir coir mattress',
        summary: 'Firm coconut coir with a thin foam top.',
        spec: {
          kind: 'mattress',
          layers: [
            { kind: 'foam', height: 0.03, color: '#efe3c8' },
            { kind: 'coir', height: 0.09, color: '#9a6b3f' },
            { kind: 'foam', height: 0.03, color: '#efe3c8' },
          ],
        },
        finishes: [oat, blush, sky],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Quilted cover', 'Comfort foam', 'Coconut coir', 'Base foam'],
      },
      {
        slug: 'patta',
        name: 'Patta latex mattress',
        summary: 'Springy, dimpled latex that lets air through.',
        spec: {
          kind: 'mattress',
          layers: [
            { kind: 'latex', height: 0.08, color: '#f7efdc' },
            { kind: 'foam', height: 0.1, color: '#c7d3a5' },
          ],
        },
        finishes: [white, oat, sky],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Quilted cover', 'Latex', 'Support foam'],
      },
    ],
  },
  {
    slug: 'curtains',
    name: 'Curtains',
    intro: 'Stitched to your window. Send us the width and drop.',
    wall: '#ecbfb3',
    finishLabel: 'Fabric',
    reveal: ['Open', 'Close'],
    products: [
      {
        slug: 'lehar',
        name: 'Lehar pleated curtains',
        summary: 'Full, even folds that fall to the floor.',
        spec: { kind: 'curtain', style: 'pleat' },
        finishes: [teal, mustard, wine, oat],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Window, 5 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Lined or unlined', 'Hangs on rings'],
      },
      {
        slug: 'malmal',
        name: 'Malmal sheers',
        summary: 'Fine cloth that softens daylight.',
        spec: { kind: 'curtain', style: 'sheer' },
        finishes: [white, sky, blush],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Window, 5 ft drop', 'Made to measure'],
        details: [
          'Sold as a pair',
          'Light, see-through weave',
          'Layers well under heavier curtains',
        ],
      },
      {
        slug: 'mehfil',
        name: 'Mehfil tie-back drapes',
        summary: 'Heavy drapes gathered at the waist.',
        spec: { kind: 'curtain', style: 'tieback' },
        finishes: [wine, navy, olive, rust],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Tie-backs included', 'Velvet or heavy cotton'],
      },
      {
        slug: 'parda',
        name: 'Parda roman blind',
        summary: 'Folds up flat and keeps the sill clear.',
        spec: { kind: 'curtain', style: 'roman' },
        finishes: [oat, slate, olive, blush],
        sizes: ['Up to 4 ft wide', 'Up to 6 ft wide', 'Made to measure'],
        details: ['Side cord control', 'Cotton or linen blend', 'Fits inside or over the frame'],
      },
    ],
  },
  {
    slug: 'pillows',
    name: 'Pillows',
    intro: 'For sleeping, for sofas and for the floor.',
    wall: '#e2dcda',
    finishLabel: 'Cover',
    products: [
      {
        slug: 'rui',
        name: 'Rui bed pillow',
        summary: 'A soft, full pillow for everyday sleep.',
        spec: { kind: 'pillow', shape: 'bed', accent: '#7f93b8' },
        finishes: [white, sky, blush],
        sizes: ['Pair, 27 × 18 in', 'Single, 27 × 18 in'],
        details: ['Microfibre or cotton fill', 'Cotton cover', 'Piped edge'],
      },
      {
        slug: 'dhaari',
        name: 'Dhaari striped cushion',
        summary: 'A striped cushion with a plain partner.',
        spec: { kind: 'pillow', shape: 'square', accent: '#27545a' },
        finishes: [oat, mustard, blush, sky],
        sizes: ['16 × 16 in', '18 × 18 in', '20 × 20 in'],
        details: ['Sold as a pair', 'Hidden zip', 'Removable cover'],
      },
      {
        slug: 'gol',
        name: 'Gol pleated cushion',
        summary: 'Round, pleated and buttoned in the middle.',
        spec: { kind: 'pillow', shape: 'round', accent: '#d9a02f' },
        finishes: [wine, teal, rust, olive],
        sizes: ['16 in across', '20 in across'],
        details: ['Gathered velvet', 'Covered button', 'Fibre fill'],
      },
      {
        slug: 'masnad',
        name: 'Masnad bolster',
        summary: 'A firm bolster for diwans and floor seating.',
        spec: { kind: 'pillow', shape: 'bolster', accent: '#c4933b' },
        finishes: [navy, wine, olive, oat],
        sizes: ['24 × 8 in', '30 × 9 in'],
        details: ['Sold as a pair', 'Firm cotton fill', 'Corded trim'],
      },
    ],
  },
];

export const findCategory = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug);

export const findProduct = (category: string, slug: string): Product | undefined =>
  findCategory(category)?.products.find((p) => p.slug === slug);

export const priceLabel = (price?: number): string =>
  price === undefined ? 'Price on enquiry' : `₹${price.toLocaleString('en-IN')}`;
