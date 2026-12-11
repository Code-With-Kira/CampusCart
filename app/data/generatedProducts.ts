import type { Product } from '~/types/entities'
import type { CatalogProductPresentation } from '~/types/commerce'

interface Family {
  name: string
  description: string
  basePrice: number
  priceStep: number
  sku: string
}

interface CatalogCategorySeed {
  categoryId: number
  count: number
  prefix: string
  image: string
  variants: string[]
  finishes: string[]
  families: Family[]
}

const schoolVariants = ['A6 pocket', 'A5 compact', 'B5 standard', 'A4 large', '80-page', '120-page', '160-page', '200-page', '240-page', '10-piece set']
const technologyVariants = ['USB 2.0', 'USB-C', 'USB-A', 'Bluetooth 5.3', '1-port', '4-port', '7-port', 'Compact', 'Standard', 'Extended']
const gearVariants = ['Small', 'Compact', 'Standard', 'Large', 'Travel', '18-liter', '750-milliliter', 'Lightweight', 'Adjustable', 'Unisex']
const bookVariants = ['Beginner edition', 'Student edition', 'Intermediate edition', 'Advanced edition', 'Practice edition', 'Review edition', 'Paperback', 'Hardbound', 'Illustrated edition', 'Updated edition']
const organizationVariants = ['Personal', 'Desktop', 'Portable', 'A5 size', 'A4 size', 'Letter size', '12-pocket', '24-pocket', 'Lockable', 'Stackable']
const wellnessVariants = ['Personal', 'Pocket', 'Compact', 'Travel', 'Standard', 'Family', 'Washable', 'Reusable', 'Refillable', 'Four-piece set']

const finishes = ['Blue', 'Green', 'Gray', 'Black', 'White', 'Navy', 'Rose']

const categorySeeds: CatalogCategorySeed[] = [
  {
    categoryId: 1,
    count: 831,
    prefix: 'SUP',
    image: '/products/1.jpg',
    variants: schoolVariants,
    finishes,
    families: [
      { name: 'Spiral Notebook', description: 'A ruled spiral notebook for lecture notes, written exercises, and term reviews.', basePrice: 59, priceStep: 7, sku: 'NB' },
      { name: 'Gel Pen', description: 'A smooth-writing gel pen for homework, forms, and everyday class notes.', basePrice: 24, priceStep: 3, sku: 'PEN' },
      { name: 'Ballpoint Pen', description: 'A reliable ballpoint pen with comfortable writing grip for campus use.', basePrice: 18, priceStep: 2, sku: 'BP' },
      { name: 'Filler Paper Pack', description: 'Loose filler sheets for binders, reports, and organized lecture notes.', basePrice: 49, priceStep: 6, sku: 'PAPER' },
      { name: 'Plastic Folder', description: 'A durable document folder for handouts, exams, and active coursework.', basePrice: 29, priceStep: 4, sku: 'FLD' },
      { name: 'Ring Binder', description: 'A sturdy ring binder for separating subjects and archiving class handouts.', basePrice: 99, priceStep: 10, sku: 'BIND' },
      { name: 'Flexible Ruler', description: 'A clear measuring ruler for geometry, drafting, and written assignments.', basePrice: 35, priceStep: 4, sku: 'RULER' },
      { name: 'Scientific Calculator', description: 'A practical scientific calculator for mathematics, science, and engineering exercises.', basePrice: 399, priceStep: 35, sku: 'CALC' },
      { name: 'Colored Marker Set', description: 'A washable marker set for posters, diagrams, and presentation boards.', basePrice: 89, priceStep: 9, sku: 'MARK' },
      { name: 'Stapler', description: 'A compact stapler for reports, assignments, and classroom paperwork.', basePrice: 69, priceStep: 8, sku: 'STPL' },
      { name: 'Correction Tape', description: 'A clean correction tape for editing handwritten or printed classwork.', basePrice: 31, priceStep: 3, sku: 'CORR' },
      { name: 'Index Card Set', description: 'Study cards for vocabulary, formulas, flash review, and class preparation.', basePrice: 45, priceStep: 5, sku: 'INDEX' }
    ]
  },
  {
    categoryId: 2,
    count: 831,
    prefix: 'TEC',
    image: '/products/6.jpg',
    variants: technologyVariants,
    finishes,
    families: [
      { name: 'USB Flash Drive', description: 'A portable flash drive for reports, presentations, backups, and class files.', basePrice: 299, priceStep: 25, sku: 'USB' },
      { name: 'Wireless Mouse', description: 'An ergonomic wireless mouse for laptops, presentations, and study stations.', basePrice: 499, priceStep: 45, sku: 'MOUSE' },
      { name: 'Mechanical Keyboard', description: 'A tactile keyboard suited to coding, writing, and everyday campus work.', basePrice: 899, priceStep: 80, sku: 'KEY' },
      { name: 'USB-C Charging Cable', description: 'A reinforced USB-C cable for charging compatible phones and accessories.', basePrice: 149, priceStep: 18, sku: 'USBC' },
      { name: 'Wall Charger', description: 'A compact wall charger for compatible phones, tablets, and accessories.', basePrice: 329, priceStep: 35, sku: 'CHR' },
      { name: 'Over-Ear Headphones', description: 'Comfortable headphones for online classes, recordings, and focused study.', basePrice: 699, priceStep: 60, sku: 'HP' },
      { name: 'USB Hub', description: 'A multi-port USB hub for keyboards, storage devices, and campus peripherals.', basePrice: 749, priceStep: 55, sku: 'HUB' },
      { name: 'Laptop Stand', description: 'A stable laptop stand that improves viewing position at desks and study tables.', basePrice: 349, priceStep: 35, sku: 'STAND' },
      { name: 'Laptop Sleeve', description: 'A padded laptop sleeve for carrying a device between classes and home.', basePrice: 449, priceStep: 40, sku: 'SLEEVE' },
      { name: 'Webcam Cover', description: 'A privacy cover for laptop and desktop cameras used in online meetings.', basePrice: 79, priceStep: 8, sku: 'CAM' },
      { name: 'Wireless Presenter', description: 'A presentation remote for classroom reports and project demonstrations.', basePrice: 549, priceStep: 50, sku: 'PRES' },
      { name: 'Cable Organizer', description: 'A reusable organizer for keeping chargers and data cables untangled in a bag.', basePrice: 99, priceStep: 10, sku: 'CABLEORG' }
    ]
  },
  {
    categoryId: 3,
    count: 830,
    prefix: 'GEAR',
    image: '/products/9.jpg',
    variants: gearVariants,
    finishes,
    families: [
      { name: 'Campus Backpack', description: 'A practical backpack with organized compartments for books and daily essentials.', basePrice: 1299, priceStep: 120, sku: 'BAG' },
      { name: 'Insulated Tumbler', description: 'A reusable insulated tumbler for water or hot drinks during campus commutes.', basePrice: 349, priceStep: 35, sku: 'TUM' },
      { name: 'Reusable Water Bottle', description: 'A durable reusable bottle for lectures, training, and outdoor campus activities.', basePrice: 299, priceStep: 30, sku: 'BOT' },
      { name: 'Breakaway ID Lanyard', description: 'A breakaway campus lanyard for student IDs, keys, and access cards.', basePrice: 89, priceStep: 10, sku: 'LYRD' },
      { name: 'Clear ID Holder', description: 'A transparent ID holder that protects cards and keeps them easy to display.', basePrice: 49, priceStep: 6, sku: 'ID' },
      { name: 'Campus Cap', description: 'A lightweight adjustable cap for outdoor classes, sports, and campus travel.', basePrice: 299, priceStep: 25, sku: 'CAP' },
      { name: 'Cotton Campus Shirt', description: 'A comfortable cotton shirt for everyday wear and student organization activities.', basePrice: 399, priceStep: 40, sku: 'SHIRT' },
      { name: 'Compact Umbrella', description: 'A folding umbrella for rain showers, campus walks, and bag storage.', basePrice: 349, priceStep: 30, sku: 'UMB' },
      { name: 'Drawstring Bag', description: 'A lightweight drawstring bag for gym clothes, training supplies, or short trips.', basePrice: 249, priceStep: 20, sku: 'DRAW' },
      { name: 'Tote Bag', description: 'A reusable tote bag for notebooks, groceries, and everyday campus errands.', basePrice: 199, priceStep: 18, sku: 'TOTE' },
      { name: 'Shoe Storage Pouch', description: 'A washable storage pouch for shoes and gym footwear in a backpack or locker.', basePrice: 179, priceStep: 15, sku: 'SHOE' },
      { name: 'Travel Pouch', description: 'A compact pouch for toiletries, small cables, and personal travel essentials.', basePrice: 149, priceStep: 12, sku: 'POUCH' }
    ]
  },
  {
    categoryId: 4,
    count: 830,
    prefix: 'BOOK',
    image: '/products/14.jpg',
    variants: bookVariants,
    finishes,
    families: [
      { name: 'English Dictionary', description: 'A reliable dictionary for vocabulary, writing assignments, and reading comprehension.', basePrice: 449, priceStep: 45, sku: 'DICT' },
      { name: 'Academic Writing Guide', description: 'A practical guide to research papers, citations, and structured academic essays.', basePrice: 699, priceStep: 55, sku: 'WRITE' },
      { name: 'Programming Workbook', description: 'A hands-on workbook with exercises for learning programming fundamentals.', basePrice: 599, priceStep: 50, sku: 'CODE' },
      { name: 'Mathematics Reviewer', description: 'A review manual with worked examples and practice exercises for mathematics courses.', basePrice: 399, priceStep: 35, sku: 'MATH' },
      { name: 'Science Reference', description: 'A student reference for key scientific concepts, tables, and study summaries.', basePrice: 529, priceStep: 45, sku: 'SCI' },
      { name: 'Study Skills Handbook', description: 'A practical handbook for time management, note-taking, and exam preparation.', basePrice: 349, priceStep: 30, sku: 'STUDY' },
      { name: 'Research Methods Text', description: 'An accessible research methods text for academic projects and reports.', basePrice: 799, priceStep: 70, sku: 'RES' },
      { name: 'Thesis Writing Handbook', description: 'A structured guide for planning, writing, revising, and presenting a thesis.', basePrice: 749, priceStep: 65, sku: 'THESIS' },
      { name: 'Grammar Reference', description: 'A concise grammar guide for clear academic writing and proofreading.', basePrice: 379, priceStep: 32, sku: 'GRAM' },
      { name: 'Accounting Workbook', description: 'A practice workbook covering accounting entries, statements, and exercises.', basePrice: 649, priceStep: 55, sku: 'ACCT' },
      { name: 'Statistics Review', description: 'A statistics review text with formulas, examples, and practice problems.', basePrice: 579, priceStep: 50, sku: 'STAT' },
      { name: 'Exam Reviewer', description: 'A compact reviewer with summaries, objective questions, and answer explanations.', basePrice: 299, priceStep: 28, sku: 'REVIEW' }
    ]
  },
  {
    categoryId: 5,
    count: 830,
    prefix: 'ORG',
    image: '/products/14.jpg',
    variants: organizationVariants,
    finishes,
    families: [
      { name: 'Academic Planner', description: 'A dated planner for assignments, deadlines, meetings, and weekly study goals.', basePrice: 249, priceStep: 24, sku: 'PLAN' },
      { name: 'Document Organizer', description: 'A labeled organizer for handouts, forms, receipts, and active coursework.', basePrice: 179, priceStep: 18, sku: 'DOC' },
      { name: 'Desktop File Tray', description: 'A stackable tray for incoming papers and current subject materials.', basePrice: 299, priceStep: 28, sku: 'TRAY' },
      { name: 'Binder Set', description: 'A matching set of binders for arranging subjects and completed coursework.', basePrice: 229, priceStep: 22, sku: 'SETBIND' },
      { name: 'Clear Storage Box', description: 'A clear storage box for supplies, devices, art materials, or locker organization.', basePrice: 199, priceStep: 20, sku: 'BOX' },
      { name: 'Desk Drawer Unit', description: 'A compact drawer unit for pens, chargers, sticky notes, and small accessories.', basePrice: 449, priceStep: 40, sku: 'DRAWER' },
      { name: 'Envelope Folder', description: 'A reusable envelope folder for loose papers and important submissions.', basePrice: 89, priceStep: 8, sku: 'ENV' },
      { name: 'Cable Label Set', description: 'Reusable labels for identifying chargers, adapters, and laptop accessories.', basePrice: 79, priceStep: 7, sku: 'LABEL' },
      { name: 'Pen Cup', description: 'A stable desk cup for pens, markers, scissors, and frequently used tools.', basePrice: 129, priceStep: 12, sku: 'PENCUP' },
      { name: 'Magazine File', description: 'A vertical file holder for textbooks, journals, printed guides, and notebooks.', basePrice: 189, priceStep: 16, sku: 'MAG' },
      { name: 'Lockable Storage Case', description: 'A storage case for valuable stationery, small electronics, or exam materials.', basePrice: 349, priceStep: 32, sku: 'CASE' },
      { name: 'Sticky Note Organizer', description: 'A desk organizer for sticky notes, index cards, and small reminders.', basePrice: 109, priceStep: 10, sku: 'NOTESORG' }
    ]
  },
  {
    categoryId: 6,
    count: 830,
    prefix: 'WELL',
    image: '/products/17.jpg',
    variants: wellnessVariants,
    finishes,
    families: [
      { name: 'First-Aid Kit', description: 'A compact first-aid kit for organizing basic personal care supplies at home or on campus.', basePrice: 399, priceStep: 35, sku: 'FAK' },
      { name: 'Pocket Hand Sanitizer', description: 'A portable sanitizer bottle for bags, desks, and campus commutes.', basePrice: 49, priceStep: 5, sku: 'SAN' },
      { name: 'Tissue Pack', description: 'A small tissue pack for keeping in a backpack or personal care kit.', basePrice: 39, priceStep: 4, sku: 'TISSUE' },
      { name: 'Reusable Face Mask', description: 'A washable reusable face covering with a matching storage pouch.', basePrice: 99, priceStep: 9, sku: 'MASK' },
      { name: 'Digital Thermometer', description: 'A personal digital thermometer for basic temperature monitoring at home or in a care kit.', basePrice: 249, priceStep: 20, sku: 'THERM' },
      { name: 'Reusable Cotton Towel', description: 'A washable towel for personal hygiene and everyday campus activities.', basePrice: 79, priceStep: 8, sku: 'TOWEL' },
      { name: 'Personal Care Refill Bottle Set', description: 'Refillable bottles for organizing shampoo, lotion, or other toiletries in a travel pouch.', basePrice: 129, priceStep: 12, sku: 'CARE' },
      { name: 'Cooling Towel', description: 'A reusable cooling towel for warm commutes and outdoor campus activities.', basePrice: 149, priceStep: 14, sku: 'COOL' },
      { name: 'Soft Sleep Mask', description: 'A lightweight sleep mask for rest during travel or quiet study breaks.', basePrice: 119, priceStep: 11, sku: 'MASKSLEEP' },
      { name: 'Reusable Earplug Case', description: 'A small case for keeping reusable earplugs together in a personal kit.', basePrice: 79, priceStep: 7, sku: 'EAR' },
      { name: 'Umbrella Storage Sleeve', description: 'A reusable sleeve for storing a wet umbrella inside a bag or locker.', basePrice: 69, priceStep: 6, sku: 'UMBSLEEVE' },
      { name: 'Emergency Whistle', description: 'A lightweight safety whistle for outdoor activities and campus transport supplies.', basePrice: 59, priceStep: 5, sku: 'WHISTLE' }
    ]
  }
]

const generated: Product[] = []
let nextProductId = 19

for (const category of categorySeeds) {
  let generatedForCategory = 0

  for (const family of category.families) {
    for (let variantIndex = 0; variantIndex < category.variants.length; variantIndex++) {
      for (let finishIndex = 0; finishIndex < category.finishes.length; finishIndex++) {
        if (generatedForCategory >= category.count) break

        const variant = category.variants[variantIndex]!
        const finish = category.finishes[finishIndex]!
        const productId = nextProductId++
        const stockQuantity = productId % 41 === 0
          ? 0
          : ((productId * 19 + finishIndex * 7 + variantIndex * 3) % 70) + 1

        generated.push({
          product_id: productId,
          category_id: category.categoryId,
          sku: `${category.prefix}-${family.sku}-${String(productId).padStart(5, '0')}`,
          product_name: `${family.name} - ${variant} - ${finish}`,
          description: `${family.description} The ${variant.toLowerCase()} option with a ${finish.toLowerCase()} finish is suitable for daily campus use.`,
          price: family.basePrice + variantIndex * family.priceStep + finishIndex * Math.max(1, Math.round(family.priceStep / 9)),
          stock_quantity: stockQuantity,
          status: stockQuantity === 0 ? 'out_of_stock' : 'available',
          created_at: '2026-03-01T08:00:00.000Z',
          updated_at: '2026-03-01T08:00:00.000Z'
        })

        generatedForCategory++
      }
      if (generatedForCategory >= category.count) break
    }
    if (generatedForCategory >= category.count) break
  }
}

export const generatedProducts = generated
export const generatedProductPresentations: CatalogProductPresentation[] = generated.map(product => {
  const category = categorySeeds.find(seed => seed.categoryId === product.category_id)
  return {
    product,
    featured: false,
    image_url: category?.image ?? '/products/1.jpg'
  }
})
