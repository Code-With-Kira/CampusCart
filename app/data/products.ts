import type { Product } from '~/types/entities'
import type { CatalogProductPresentation } from '~/types/commerce'
import { generatedProductPresentations, generatedProducts } from '~/data/generatedProducts'

const originalProducts: Product[] = [
  { product_id: 1, category_id: 1, sku: 'SUP-NB-A5-001', product_name: 'Campus A5 Spiral Notebook', description: 'A durable 80-page spiral notebook for lecture notes, exercises, and review outlines.', price: 89, stock_quantity: 46, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 2, category_id: 1, sku: 'SUP-PEN-GEL-002', product_name: 'Black Gel Pen 0.5mm', description: 'Smooth-writing gel pen with a comfortable grip for everyday classwork.', price: 35, stock_quantity: 116, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 3, category_id: 1, sku: 'SUP-HIGHLIGHT-003', product_name: 'Pastel Highlighter Set', description: 'A set of four subtle highlighter colors for organized study notes.', price: 149, stock_quantity: 34, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 4, category_id: 1, sku: 'SUP-STICKY-004', product_name: 'Study Sticky Notes', description: 'Compact reminder notes for readings, deadlines, and daily task lists.', price: 79, stock_quantity: 64, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 5, category_id: 2, sku: 'TEC-CABLE-USB-005', product_name: 'Braided USB-C Charging Cable', description: 'A durable 1-meter cable for compatible phones, tablets, and accessories.', price: 299, stock_quantity: 41, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 6, category_id: 2, sku: 'TEC-MOUSE-006', product_name: 'Compact Wireless Mouse', description: 'Quiet wireless mouse with comfortable grip for laptops and study stations.', price: 649, stock_quantity: 27, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 7, category_id: 2, sku: 'TEC-HUB-007', product_name: 'Seven-Port USB Hub', description: 'Desktop USB hub for keyboards, storage devices, mice, and peripherals.', price: 899, stock_quantity: 18, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 8, category_id: 2, sku: 'TEC-LAMP-008', product_name: 'LED Desk Study Lamp', description: 'Adjustable LED lamp with focused light for reading and late-night study sessions.', price: 1299, stock_quantity: 13, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 9, category_id: 3, sku: 'GEAR-BAG-009', product_name: 'Campus Daypack 18L', description: 'Lightweight daypack with padded laptop compartment and organized pockets.', price: 1899, stock_quantity: 21, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 10, category_id: 3, sku: 'GEAR-BOTTLE-010', product_name: 'Insulated Water Bottle', description: 'Reusable 750ml bottle for lectures, gym sessions, and campus travel.', price: 549, stock_quantity: 39, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 11, category_id: 3, sku: 'GEAR-UMBRELLA-011', product_name: 'Compact Campus Umbrella', description: 'Automatic compact umbrella with a sleeve for bags and lockers.', price: 399, stock_quantity: 31, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 12, category_id: 3, sku: 'GEAR-LANYARD-012', product_name: 'Campus ID Lanyard', description: 'Breakaway lanyard with clear ID pouch for daily campus access.', price: 129, stock_quantity: 55, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 13, category_id: 4, sku: 'BOOK-DICT-013', product_name: 'Concise English Dictionary', description: 'Compact dictionary for writing assignments and reading comprehension.', price: 499, stock_quantity: 20, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 14, category_id: 4, sku: 'BOOK-GUIDE-014', product_name: 'Academic Writing Guide', description: 'A practical guide for research papers, citations, and structured essays.', price: 749, stock_quantity: 16, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 15, category_id: 5, sku: 'ORG-TRAY-015', product_name: 'Desktop Document Tray', description: 'Stackable document tray for handouts, notebooks, and active coursework.', price: 329, stock_quantity: 24, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 16, category_id: 5, sku: 'ORG-CASE-016', product_name: 'Clear Stationery Case', description: 'Clear zip case for pens, cables, exam tools, and small accessories.', price: 279, stock_quantity: 38, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 17, category_id: 6, sku: 'WELL-HAND-017', product_name: 'Travel Hand Sanitizer', description: 'Compact hand sanitizer for bags, desks, and campus commutes.', price: 99, stock_quantity: 72, status: 'available', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' },
  { product_id: 18, category_id: 6, sku: 'WELL-MASK-018', product_name: 'Reusable Fabric Mask', description: 'Washable everyday fabric mask with a soft reusable pouch.', price: 149, stock_quantity: 0, status: 'out_of_stock', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-18T08:00:00.000Z' }
]

export const seedProducts: Product[] = [...originalProducts, ...generatedProducts]
export const mockProducts: Product[] = seedProducts.map(product => ({ ...product }))
const seedProductsById = new Map(seedProducts.map(product => [product.product_id, product]))
const mockProductsById = new Map(mockProducts.map(product => [product.product_id, product]))

const originalPresentations: CatalogProductPresentation[] = [
  { product: mockProducts[0]!, featured: true, image_url: '/products/1.jpg' },
  { product: mockProducts[1]!, featured: false, image_url: '/products/2.jpg' },
  { product: mockProducts[2]!, featured: true, image_url: '/products/3.jpg' },
  { product: mockProducts[3]!, featured: false, image_url: '/products/1.jpg' },
  { product: mockProducts[4]!, featured: true, image_url: '/products/6.jpg' },
  { product: mockProducts[5]!, featured: true, image_url: '/products/6.jpg' },
  { product: mockProducts[6]!, featured: false, image_url: '/products/7.jpg' },
  { product: mockProducts[7]!, featured: true, image_url: '/products/8.jpg' },
  { product: mockProducts[8]!, featured: true, image_url: '/products/9.jpg' },
  { product: mockProducts[9]!, featured: false, image_url: '/products/10.jpg' },
  { product: mockProducts[10]!, featured: false, image_url: '/products/10.jpg' },
  { product: mockProducts[11]!, featured: false, image_url: '/products/9.jpg' },
  { product: mockProducts[12]!, featured: false, image_url: '/products/13.jpg' },
  { product: mockProducts[13]!, featured: true, image_url: '/products/14.jpg' },
  { product: mockProducts[14]!, featured: false, image_url: '/products/14.jpg' },
  { product: mockProducts[15]!, featured: false, image_url: '/products/1.jpg' },
  { product: mockProducts[16]!, featured: false, image_url: '/products/17.jpg' },
  { product: mockProducts[17]!, featured: false, image_url: '/products/18.jpg' }
]

export const seedPresentations: CatalogProductPresentation[] = [
  ...originalPresentations.map(item => ({
    ...item,
    product: seedProductsById.get(item.product.product_id)!
  })),
  ...generatedProductPresentations
]

export const mockProductPresentations: CatalogProductPresentation[] = seedPresentations.map(item => ({
  ...item,
  product: mockProductsById.get(item.product.product_id)!
}))
