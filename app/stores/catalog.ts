import { defineStore } from 'pinia'
import { mockRepositories } from '~/services/mockRepositories'
import { mockApi } from '~/services/mockApi'
import type { CatalogFilters, CatalogProductPresentation } from '~/types/commerce'
import type { Category, Product } from '~/types/entities'
import { readStoredValue, writeStoredValue } from '~/utils/storage'

const CATALOG_STORAGE_KEY = 'campuscart.catalog.v1'
const mockCategories = mockRepositories.catalog.categories()
const seedCategories = mockRepositories.catalog.seedCategories()
const mockProducts = mockRepositories.catalog.products()
const mockProductPresentations = mockRepositories.catalog.presentations()
const seedPresentations = mockRepositories.catalog.seedPresentations()
const seedProducts = mockRepositories.catalog.seedProducts()
const fallbackImages: Record<number, string> = {
  1: '/products/1.jpg',
  2: '/products/6.jpg',
  3: '/products/9.jpg',
  4: '/products/13.jpg',
  5: '/products/14.jpg',
  6: '/products/17.jpg'
}

function sameRecord<T extends object>(left: T, right: T) {
  return Object.keys(left).every(key =>
    left[key as keyof T] === right[key as keyof T]
  )
}

export const useCatalogStore = defineStore('catalog', () => {
  const products = ref<Product[]>(mockProducts.map(product => ({ ...product })))
  const initialProductsById = new Map(
    products.value.map(product => [product.product_id, product])
  )
  const presentations = ref<CatalogProductPresentation[]>(
    mockProductPresentations.map(item => ({
      featured: item.featured,
      image_url: item.image_url,
      product: initialProductsById.get(item.product.product_id)!
    }))
  )
  const categories = ref<Category[]>(mockCategories.map(category => ({ ...category })))
  const loading = ref(false)
  const error = ref('')
  const filters = reactive<CatalogFilters>({
    search: '',
    categoryId: null,
    sort: 'featured',
    page: 1,
    pageSize: 12
  })

  const filteredProducts = computed(() => {
    let items = presentations.value.map(item => item)

    if (filters.search.trim()) {
      const search = filters.search.trim().toLowerCase()
      items = items.filter(({ product }) =>
        product.product_name.toLowerCase().includes(search)
        || product.description.toLowerCase().includes(search)
        || product.sku.toLowerCase().includes(search)
      )
    }
    if (filters.categoryId !== null) {
      items = items.filter(({ product }) => product.category_id === filters.categoryId)
    }

    if (filters.sort === 'name') {
      items = [...items].sort((a, b) => a.product.product_name.localeCompare(b.product.product_name))
    } else if (filters.sort === 'price-asc') {
      items = [...items].sort((a, b) => a.product.price - b.product.price)
    } else if (filters.sort === 'price-desc') {
      items = [...items].sort((a, b) => b.product.price - a.product.price)
    } else {
      items = [...items].sort((a, b) => Number(b.featured) - Number(a.featured))
    }

    return items
  })

  const paginatedProducts = computed(() => {
    const start = (filters.page - 1) * filters.pageSize
    return filteredProducts.value.slice(start, start + filters.pageSize)
  })

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredProducts.value.length / filters.pageSize))
  )

  function persistCatalog() {
    const seedProductsById = new Map(seedProducts.map(product => [product.product_id, product]))
    const seedCategoriesById = new Map(seedCategories.map(category => [category.category_id, category]))
    const seedPresentationsById = new Map(
      seedPresentations.map(item => [item.product.product_id, item])
    )
    const productOverrides = products.value.filter((product) => {
      const seed = seedProductsById.get(product.product_id)
      return !seed || !sameRecord(product, seed)
    })
    const categoryOverrides = categories.value.filter((category) => {
      const seed = seedCategoriesById.get(category.category_id)
      return !seed || !sameRecord(category, seed)
    })
    const presentationOverrides = presentations.value.filter((item) => {
      const seed = seedPresentationsById.get(item.product.product_id)
      return !seed || item.image_url !== seed.image_url || item.featured !== seed.featured
    })
    writeStoredValue(CATALOG_STORAGE_KEY, {
      products: productOverrides,
      categories: categoryOverrides,
      presentations: presentationOverrides
    })
  }

  function restoreCatalog() {
    const stored = readStoredValue(CATALOG_STORAGE_KEY)
    if (!stored || typeof stored !== 'object') return
    const data = stored as {
      products?: Product[]
      categories?: Category[]
      presentations?: CatalogProductPresentation[]
    }
    if (Array.isArray(data.products)) {
      const mergedProducts = new Map(
        seedProducts.map(product => [product.product_id, { ...product }])
      )
      for (const product of data.products) {
        if (
          product
          && Number.isInteger(product.product_id)
          && Number.isInteger(product.category_id)
          && typeof product.product_name === 'string'
        ) {
          mergedProducts.set(product.product_id, { ...product })
        }
      }
      products.value = [...mergedProducts.values()].sort((a, b) => a.product_id - b.product_id)
      mockProducts.splice(0, mockProducts.length, ...products.value.map(product => ({ ...product })))
    }
    if (Array.isArray(data.categories)) {
      const mergedCategories = new Map(
        seedCategories.map(category => [category.category_id, { ...category }])
      )
      for (const category of data.categories) {
        if (category && Number.isInteger(category.category_id)) {
          mergedCategories.set(category.category_id, { ...category })
        }
      }
      categories.value = [...mergedCategories.values()].sort((a, b) => a.category_id - b.category_id)
      mockCategories.splice(0, mockCategories.length, ...categories.value.map(category => ({ ...category })))
    }
    const storedPresentations = new Map<number, CatalogProductPresentation>()
    if (Array.isArray(data.presentations)) {
      for (const item of data.presentations) {
        if (item?.product && Number.isInteger(item.product.product_id)) {
          storedPresentations.set(item.product.product_id, item)
        }
      }
    }
    const defaultPresentations = new Map(
      seedPresentations.map(item => [item.product.product_id, item])
    )
    const mockProductsById = new Map(
      mockProducts.map(product => [product.product_id, product])
    )
    presentations.value = products.value.map((product) => {
      const saved = storedPresentations.get(product.product_id)
      const baseline = defaultPresentations.get(product.product_id)
      return {
        featured: saved?.featured ?? baseline?.featured ?? false,
        image_url: saved?.image_url ?? baseline?.image_url ?? fallbackImages[product.category_id] ?? '/products/1.jpg',
        product
      }
    })
    mockProductPresentations.splice(
      0,
      mockProductPresentations.length,
      ...presentations.value.map(item => ({
        ...item,
        product: mockProductsById.get(item.product.product_id)!
      }))
    )
  }

  async function loadCatalog() {
    loading.value = true
    error.value = ''
    try {
      restoreCatalog()
      const [categoryItems, catalogItems] = await Promise.all([
        mockApi.getCategories(),
        mockApi.getCatalog()
      ])
      categories.value = categoryItems
      const productsById = new Map(
        products.value.map(product => [product.product_id, product])
      )
      presentations.value = catalogItems.map(item => ({
        ...item,
        product: productsById.get(item.product.product_id) ?? item.product
      }))
      products.value = presentations.value.map(item => item.product)
    } catch {
      error.value = 'The catalog could not be loaded. Please try again.'
    } finally {
      loading.value = false
    }
  }

  function getPresentation(productId: number) {
    return presentations.value.find(item => item.product.product_id === productId) ?? null
  }

  function updateStock(productId: number, quantityChange: number) {
    const product = products.value.find(item => item.product_id === productId)
    if (!product || !Number.isInteger(product.stock_quantity) || !Number.isInteger(quantityChange)) return false
    const nextQuantity = product.stock_quantity + quantityChange
    if (nextQuantity < 0) return false
    product.stock_quantity = nextQuantity
    product.updated_at = new Date().toISOString()
    if (nextQuantity === 0) product.status = 'out_of_stock'
    if (nextQuantity > 0 && product.status === 'out_of_stock') product.status = 'available'
    const centralProduct = mockProducts.find(item => item.product_id === productId)
    if (centralProduct) Object.assign(centralProduct, product)
    persistCatalog()
    return true
  }

  function upsertProduct(product: Product, imageUrl?: string, featured = false) {
    const index = products.value.findIndex(item => item.product_id === product.product_id)
    if (index >= 0) products.value[index] = { ...product }
    else products.value.push({ ...product })

    const presentationIndex = presentations.value.findIndex(
      item => item.product.product_id === product.product_id
    )
    if (presentationIndex >= 0) {
      const existingPresentation = presentations.value[presentationIndex]
      if (existingPresentation) {
        presentations.value[presentationIndex] = {
          product: { ...product },
          image_url: imageUrl ?? existingPresentation.image_url,
          featured
        }
      }
    } else {
      presentations.value.push({
        product: { ...product },
        image_url: imageUrl ?? '',
        featured
      })
    }

    const centralIndex = mockProducts.findIndex(item => item.product_id === product.product_id)
    if (centralIndex >= 0) mockProducts[centralIndex] = { ...product }
    else mockProducts.push({ ...product })

    const presentationCentralIndex = mockProductPresentations.findIndex(
      item => item.product.product_id === product.product_id
    )
    const presentation = presentations.value.find(
      item => item.product.product_id === product.product_id
    )
    if (presentation) {
      if (presentationCentralIndex >= 0) {
        mockProductPresentations[presentationCentralIndex] = {
          ...presentation,
          product: { ...presentation.product }
        }
      } else {
        mockProductPresentations.push({
          ...presentation,
          product: { ...presentation.product }
        })
      }
    }
    persistCatalog()
  }

  function upsertCategory(category: Category) {
    const index = categories.value.findIndex(item => item.category_id === category.category_id)
    if (index >= 0) categories.value[index] = { ...category }
    else categories.value.push({ ...category })

    const centralIndex = mockCategories.findIndex(item => item.category_id === category.category_id)
    if (centralIndex >= 0) mockCategories[centralIndex] = { ...category }
    else mockCategories.push({ ...category })
    persistCatalog()
  }

  return {
    products,
    presentations,
    categories,
    loading,
    error,
    filters,
    filteredProducts,
    paginatedProducts,
    totalPages,
    restoreCatalog,
    loadCatalog,
    getPresentation,
    updateStock,
    upsertProduct,
    upsertCategory
  }
})
