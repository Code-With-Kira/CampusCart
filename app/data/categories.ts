import type { Category } from '~/types/entities'

const initialCategories: Category[] = [
  { category_id: 1, category_name: 'School Supplies', description: 'Notebooks, paper, writing tools, and daily study essentials.', status: 'active', created_at: '2026-01-08T08:00:00.000Z', updated_at: '2026-01-08T08:00:00.000Z' },
  { category_id: 2, category_name: 'Technology', description: 'Practical devices and accessories for learning and campus work.', status: 'active', created_at: '2026-01-08T08:00:00.000Z', updated_at: '2026-01-08T08:00:00.000Z' },
  { category_id: 3, category_name: 'Campus Gear', description: 'Campus-ready bags, bottles, umbrellas, and everyday merchandise.', status: 'active', created_at: '2026-01-08T08:00:00.000Z', updated_at: '2026-01-08T08:00:00.000Z' },
  { category_id: 4, category_name: 'Books & References', description: 'Reference books and study aids for class preparation.', status: 'active', created_at: '2026-01-08T08:00:00.000Z', updated_at: '2026-01-08T08:00:00.000Z' },
  { category_id: 5, category_name: 'Organization', description: 'Storage and organization products for desks, bags, and lockers.', status: 'active', created_at: '2026-01-08T08:00:00.000Z', updated_at: '2026-01-08T08:00:00.000Z' },
  { category_id: 6, category_name: 'Wellness', description: 'Everyday wellness items for a comfortable campus routine.', status: 'active', created_at: '2026-01-08T08:00:00.000Z', updated_at: '2026-01-08T08:00:00.000Z' }
]

export const seedCategories: Category[] = initialCategories.map(category => ({ ...category }))
export const mockCategories: Category[] = seedCategories.map(category => ({ ...category }))
