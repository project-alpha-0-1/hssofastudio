export interface Finish {
  name: string;
  hex: string;
}

export interface Product {
  /** Also names the photo: public/assets/images/products/<slug>.webp */
  slug: string;
  name: string;
  summary: string;
  /** The first one is the colour in the photo. */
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
  finishLabel: string;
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

const tan = { name: 'Tan', hex: '#b5794a' };
const brown = { name: 'Dark brown', hex: '#43291f' };
const charcoal = { name: 'Charcoal', hex: '#2f2d30' };
const bottle = { name: 'Bottle green', hex: '#1f4a3d' };
const mist = { name: 'Mist', hex: '#b9c6cc' };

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
    finishLabel: 'Upholstery',
    products: [
      {
        slug: 'aangan',
        name: 'Aangan three-seater',
        summary: 'Square arms, deep seats and loose back cushions.',
        finishes: [tan, oat, slate, teal],
        sizes: ['3 seater, 215 cm', '2 seater, 155 cm'],
        details: ['Solid wood frame', 'High-density foam seats', 'Angled wooden legs'],
      },
      {
        slug: 'haveli',
        name: 'Haveli Chesterfield',
        summary: 'Rolled arms and a deep-buttoned back.',
        finishes: [brown, wine, olive, navy],
        sizes: ['3 seater, 210 cm', '2 seater, 165 cm'],
        details: ['Hand-buttoned back', 'Velvet or leatherette', 'Rolled, buttoned arms'],
      },
      {
        slug: 'kona',
        name: 'Kona corner sofa',
        summary: 'A long chaise on one side for stretching out.',
        finishes: [charcoal, slate, oat, olive],
        sizes: ['Chaise on the right, 255 cm', 'Chaise on the left, 255 cm'],
        details: ['Solid wood frame', 'Chaise 160 cm deep', 'Removable cushion covers'],
      },
      {
        slug: 'jhula',
        name: 'Jhula velvet sofa',
        summary: 'Slim arms and tapered legs that suit smaller rooms.',
        finishes: [bottle, teal, mustard, blush],
        sizes: ['2 seater, 150 cm', '3 seater, 200 cm'],
        details: ['Velvet cover', 'Tapered wooden legs', 'Two loose back cushions'],
      },
      {
        slug: 'rangeen',
        name: 'Rangeen leather sofa',
        summary: 'Slim, low arms on a metal base.',
        finishes: [rust, tan, brown, charcoal],
        sizes: ['2 seater', '3 seater', 'Made to measure'],
        details: ['Leather or leatherette', 'Metal base', 'Two wide seats'],
      },
      {
        slug: 'basant',
        name: 'Basant slipcover sofa',
        summary: 'A bright, loose cover you can take off and wash.',
        finishes: [mustard, oat, slate, sky],
        sizes: ['2 seater', '3 seater', 'Made to measure'],
        details: ['Removable cover', 'Wide, square arms', 'Solid wood frame'],
      },
      {
        slug: 'shaam',
        name: 'Shaam classic sofa',
        summary: 'Neat, buttoned back cushions and narrow arms.',
        finishes: [sky, slate, oat, navy],
        sizes: ['2 seater', '3 seater', 'Made to measure'],
        details: ['Buttoned back cushions', 'High-density foam seats', 'Solid wood frame'],
      },
      {
        slug: 'neelam',
        name: 'Neelam corner sofa',
        summary: 'An L-shape that makes the most of a corner.',
        finishes: [navy, teal, slate, oat],
        sizes: ['Left corner', 'Right corner', 'Made to measure'],
        details: ['L-shaped frame', 'Buttoned back', 'Tapered wooden legs'],
      },
    ],
  },
  {
    slug: 'chairs',
    name: 'Chairs',
    intro: 'For the table, the reading corner and the balcony.',
    finishLabel: 'Seat fabric',
    products: [
      {
        slug: 'katori',
        name: 'Katori tub chair',
        summary: 'A rounded back and arms that wrap around you.',
        finishes: [mist, teal, wine, oat],
        sizes: ['One size, 76 cm wide'],
        details: ['Deep, curved seat', 'Velvet or cotton blend', 'Wooden legs'],
      },
      {
        slug: 'dopahar',
        name: 'Dopahar lounge chair',
        summary: 'Low, reclined and made for afternoons.',
        finishes: [bottle, navy, white, rust],
        sizes: ['One size, 78 cm wide'],
        details: ['Solid wood frame', 'Padded seat and back', 'Curved wooden armrests'],
      },
      {
        slug: 'nani',
        name: 'Nani wing chair',
        summary: 'A high, winged back for long evenings of reading.',
        finishes: [mustard, teal, wine, oat],
        sizes: ['Chair only', 'Chair and footstool'],
        details: ['High winged back', 'Padded arms', 'Tapered wooden legs'],
      },
      {
        slug: 'saada',
        name: 'Saada dining chair',
        summary: 'A tall, padded chair with a curved backrest.',
        finishes: [slate, oat, olive, navy],
        sizes: ['Single chair', 'Pair', 'Set of 4', 'Set of 6'],
        details: ['Padded seat and back', 'Seat height 46 cm', 'Solid wood legs'],
      },
      {
        slug: 'chakri',
        name: 'Chakri swivel chair',
        summary: 'A wide, padded seat that turns on a wooden base.',
        finishes: [oat, slate, olive, navy],
        sizes: ['One size'],
        details: ['Turns all the way round', 'Wooden star base', 'Padded seat and back'],
      },
      {
        slug: 'nawab',
        name: 'Nawab carved armchair',
        summary: 'A traditional armchair with a carved wooden frame.',
        finishes: [wine, bottle, navy, oat],
        sizes: ['Single chair', 'Pair'],
        details: ['Carved wooden frame', 'Rolled arms', 'Velvet cover'],
      },
      {
        slug: 'sona',
        name: 'Sona armchair',
        summary: 'A neat armchair for a corner or beside the sofa.',
        finishes: [mustard, teal, slate, rust],
        sizes: ['Single chair', 'Pair'],
        details: ['Padded arms', 'Slim wooden legs', 'Solid wood frame'],
      },
      {
        slug: 'oonchi',
        name: 'Oonchi bar chair',
        summary: 'A tall chair for a kitchen counter or a cafe.',
        finishes: [charcoal, white, slate],
        sizes: ['Single chair', 'Pair', 'Set of 4'],
        details: ['Moulded seat', 'Wooden legs', 'Metal footrest'],
      },
    ],
  },
  {
    slug: 'dining-tables',
    name: 'Dining tables',
    intro: 'Tables for four to six, with chairs to match.',
    finishLabel: 'Wood',
    products: [
      {
        slug: 'parivar',
        name: 'Parivar six-seater',
        summary: 'A long family table on broad wooden legs.',
        finishes: [walnut, sheesham, teak, ash],
        sizes: ['Table and 6 chairs', 'Table and 4 chairs', 'Table only'],
        details: ['Top 180 × 92 cm', 'Solid wood', 'Height 75 cm'],
      },
      {
        slug: 'chaupal',
        name: 'Chaupal round table',
        summary: 'A round wooden top on a single central base.',
        finishes: [teak, sheesham, walnut, ash],
        sizes: ['Table and 4 chairs', 'Table only'],
        details: ['Top 115 cm across', 'Black metal base', 'Height 75 cm'],
      },
      {
        slug: 'sangam',
        name: 'Sangam white table',
        summary: 'A round white top that keeps a small room bright.',
        finishes: [white],
        sizes: ['Table and 4 chairs', 'Table only'],
        details: ['Round white top', 'Central wooden base', 'Wipe-clean surface'],
      },
      {
        slug: 'karigar',
        name: 'Karigar trestle table',
        summary: 'A thick plank top on angled legs, workshop style.',
        finishes: [sheesham, teak, walnut, ash],
        sizes: ['Table and 4 chairs', 'Table only'],
        details: ['Top 180 × 90 cm', 'Angled wooden legs', 'Height 75 cm'],
      },
      {
        slug: 'dawat',
        name: 'Dawat dining set',
        summary: 'A long table with velvet chairs, for big family meals.',
        finishes: [white],
        sizes: ['Table and 6 chairs', 'Table and 4 chairs', 'Table only'],
        details: ['Seats six to eight', 'Velvet chairs', 'Slim metal legs'],
      },
      {
        slug: 'subah',
        name: 'Subah breakfast table',
        summary: 'A pale top on splayed wooden legs, for small kitchens.',
        finishes: [white, ash],
        sizes: ['Table and 4 chairs', 'Table only'],
        details: ['Wipe-clean top', 'Splayed wooden legs', 'Seats four'],
      },
      {
        slug: 'raatrani',
        name: 'Raatrani black table',
        summary: 'A slim black table with curved grey chairs.',
        finishes: [charcoal, walnut],
        sizes: ['Table and 6 chairs', 'Table and 4 chairs', 'Table only'],
        details: ['Dark, matt finish', 'Slim legs', 'Seats six'],
      },
      {
        slug: 'milan',
        name: 'Milan compact set',
        summary: 'Chairs that tuck right in under a rounded top.',
        finishes: [teak, walnut, ash],
        sizes: ['Table and 4 chairs', 'Table only'],
        details: ['Rounded corners', 'Solid wood legs', 'Chairs with padded seats'],
      },
    ],
  },
  {
    slug: 'mattresses',
    name: 'Mattresses',
    intro: 'Spring, foam, coir and latex in standard bed sizes. Beds and bedding are not included.',
    finishLabel: 'Cover',
    products: [
      {
        slug: 'neend',
        name: 'Neend pocket spring',
        summary: 'Separate springs under a soft foam layer.',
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
        finishes: [white, sky, oat],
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
        finishes: [white, oat, sky],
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
        finishes: [white, oat, sky],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Quilted cover', 'Latex', 'Support foam'],
      },
      {
        slug: 'aaram',
        name: 'Aaram bonnell spring',
        summary: 'Linked springs with a firm, bouncy feel.',
        finishes: [white, sky, oat],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Quilted cover', 'Comfort foam', 'Bonnell springs', 'Felt pad'],
      },
      {
        slug: 'chandni',
        name: 'Chandni hybrid',
        summary: 'Pocket springs topped with a layer of latex.',
        finishes: [white, oat, sky],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Quilted cover', 'Latex', 'Pocket springs', 'Base foam'],
      },
      {
        slug: 'raat',
        name: 'Raat firm foam',
        summary: 'Dense bonded foam for people who like a hard bed.',
        finishes: [white, oat, sky],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Quilted cover', 'Comfort foam', 'Bonded foam'],
      },
      {
        slug: 'shahi',
        name: 'Shahi pillow-top',
        summary: 'An extra cushioned layer stitched on top.',
        finishes: [white, blush, oat],
        sizes: [
          'Single, 72 × 36 in',
          'Double, 72 × 48 in',
          'Queen, 78 × 60 in',
          'King, 78 × 72 in',
        ],
        details: ['Padded pillow-top', 'Memory foam', 'Pocket springs', 'Base foam'],
      },
    ],
  },
  {
    slug: 'curtains',
    name: 'Curtains',
    intro: 'Stitched to your window. Send us the width and drop.',
    finishLabel: 'Fabric',
    products: [
      {
        slug: 'lehar',
        name: 'Lehar pleated curtains',
        summary: 'Heavy, even folds that keep the light out.',
        finishes: [charcoal, teal, wine, oat],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Window, 5 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Lined or unlined', 'Hangs on a rod'],
      },
      {
        slug: 'malmal',
        name: 'Malmal sheers',
        summary: 'Fine cloth that softens daylight.',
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
        finishes: [olive, wine, navy, rust],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Tie-backs included', 'Velvet or heavy cotton'],
      },
      {
        slug: 'parda',
        name: 'Parda ceiling-to-floor curtains',
        summary: 'Long, soft folds that make a room look taller.',
        finishes: [slate, oat, olive, blush],
        sizes: ['Long door, 9 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Hangs from a ceiling track', 'Cotton or linen blend'],
      },
      {
        slug: 'savera',
        name: 'Savera wide sheers',
        summary: 'Floor-length sheers for wide windows and balconies.',
        finishes: [white, oat, sky],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Window, 5 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Light, see-through weave', 'Hangs from a ceiling track'],
      },
      {
        slug: 'bhor',
        name: 'Bhor cotton curtains',
        summary: 'Plain, pale cotton that lets the morning in.',
        finishes: [white, oat, blush],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Window, 5 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Light cotton', 'Tie-backs on request'],
      },
      {
        slug: 'mitti',
        name: 'Mitti linen curtains',
        summary: 'Earthy, medium-weight curtains for a warm room.',
        finishes: [brown, rust, oat, olive],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Window, 5 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Linen blend', 'Lined or unlined'],
      },
      {
        slug: 'dhundh',
        name: 'Dhundh voile curtains',
        summary: 'Misty voile on a slim rod, to frame a window.',
        finishes: [mist, white, sky],
        sizes: ['Door, 7 ft drop', 'Long door, 9 ft drop', 'Window, 5 ft drop', 'Made to measure'],
        details: ['Sold as a pair', 'Soft voile', 'Hangs on a rod'],
      },
    ],
  },
  {
    slug: 'pillows',
    name: 'Pillows',
    intro: 'For sleeping and for sofas.',
    finishLabel: 'Cover',
    products: [
      {
        slug: 'rui',
        name: 'Rui bed pillow',
        summary: 'A soft, full pillow for everyday sleep.',
        finishes: [white, sky, blush],
        sizes: ['Pair, 27 × 18 in', 'Single, 27 × 18 in'],
        details: ['Microfibre or cotton fill', 'Cotton cover', 'Piped edge'],
      },
      {
        slug: 'dhaari',
        name: 'Dhaari striped cushion',
        summary: 'A striped cushion with a plain partner.',
        finishes: [rust, mustard, blush, sky],
        sizes: ['16 × 16 in', '18 × 18 in', '20 × 20 in'],
        details: ['Sold as a pair', 'Hidden zip', 'Removable cover'],
      },
      {
        slug: 'gol',
        name: 'Gol plain cushion',
        summary: 'A plain cushion that goes with any sofa.',
        finishes: [white, wine, teal, olive],
        sizes: ['16 × 16 in', '18 × 18 in', '20 × 20 in'],
        details: ['Hidden zip', 'Removable cover', 'Fibre fill'],
      },
      {
        slug: 'masnad',
        name: 'Masnad cushion set',
        summary: 'Three cushions in textures that sit well together.',
        finishes: [mustard, navy, wine, olive],
        sizes: ['Set of 3, 16 × 16 in', 'Set of 3, 18 × 18 in'],
        details: ['Sold as a set of three', 'One woven, two plain', 'Removable covers'],
      },
      {
        slug: 'phundna',
        name: 'Phundna tasselled cushion',
        summary: 'A textured cushion with tassels at the corners.',
        finishes: [white, navy, rust],
        sizes: ['16 × 16 in', '18 × 18 in', '20 × 20 in'],
        details: ['Corner tassels', 'Hidden zip', 'Removable cover'],
      },
      {
        slug: 'gulab',
        name: 'Gulab soft cushion',
        summary: 'A soft pink cushion to brighten a plain sofa.',
        finishes: [blush, mustard, teal, white],
        sizes: ['16 × 16 in', '18 × 18 in', '20 × 20 in'],
        details: ['Hidden zip', 'Removable cover', 'Fibre fill'],
      },
      {
        slug: 'jaali',
        name: 'Jaali patterned cushion',
        summary: 'A geometric, lattice-style print.',
        finishes: [navy, teal, slate],
        sizes: ['16 × 16 in', '18 × 18 in', '20 × 20 in'],
        details: ['Printed front', 'Plain back', 'Removable cover'],
      },
      {
        slug: 'neel',
        name: 'Neel cushion set',
        summary: 'Blues, stripes and prints chosen to go together.',
        finishes: [sky, navy, white],
        sizes: ['Set of 3', 'Set of 5'],
        details: ['Mixed plain and patterned', 'Hidden zips', 'Removable covers'],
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

export const photo = (product: Product): string => `assets/images/products/${product.slug}.webp`;

/** Shown on the home page, in this order. */
const featuredSlugs = [
  'kona',
  'nawab',
  'parivar',
  'mehfil',
  'neelam',
  'dopahar',
  'dawat',
  'phundna',
];

export const featured: { category: Category; product: Product }[] = featuredSlugs.flatMap((slug) =>
  categories.flatMap((category) =>
    category.products.filter((p) => p.slug === slug).map((product) => ({ category, product })),
  ),
);
