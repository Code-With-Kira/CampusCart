import type { Address, Category, InventoryMovement, Order, OrderAddress, OrderItem, OrderStatusHistory, Payment, Product, User } from './entities'
import type { CatalogFilters, CatalogProductPresentation, CartLine, CheckoutAddress, CheckoutPayment } from './commerce'

export type ApiUser = Omit<User, 'password_hash'>

export interface PaginationMetadata {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface ApiMetadata {
  pagination?: PaginationMetadata
  requestId?: string
}

export interface ApiSuccess<T> {
  data: T
  meta?: ApiMetadata
}

export interface ApiFieldError {
  field: string
  message: string
}

export interface ApiFailure {
  error: {
    code: string
    message: string
    fields?: ApiFieldError[]
  }
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegistrationRequest {
  first_name: string
  last_name: string
  email: string
  password: string
}

export type ProfileUpdateRequest = Pick<User, 'first_name' | 'last_name' | 'email'>
export type AddressWriteRequest = Omit<Address, 'address_id' | 'user_id' | 'created_at'> & { address_id?: number }
export type CatalogQuery = Partial<Pick<CatalogFilters, 'search' | 'categoryId' | 'sort' | 'page' | 'pageSize'>>
export type ProductWriteRequest = Omit<Product, 'product_id' | 'created_at' | 'updated_at'> & { product_id?: number }
export type CategoryWriteRequest = Omit<Category, 'category_id' | 'created_at' | 'updated_at'> & { category_id?: number }
export type CartItemWriteRequest = Pick<CartLine, 'product_id' | 'quantity'>
export type CheckoutRequest = {
  address: CheckoutAddress
  payment: CheckoutPayment
}
export type OrderStatusWriteRequest = Pick<Order, 'order_status'> & { remarks?: string }
export type PaymentStatusWriteRequest = Pick<Payment, 'payment_status'>
export interface InventoryAdjustmentRequest {
  product_id: number
  quantity_change: number
}

export interface AuthenticationService {
  login(input: LoginRequest): Promise<ApiUser>
  register(input: RegistrationRequest): Promise<ApiUser>
  logout(): Promise<void>
  currentUser(): Promise<ApiUser | null>
}

export interface CustomerAccountService {
  getProfile(): Promise<ApiUser>
  updateProfile(input: ProfileUpdateRequest): Promise<ApiUser>
  listAddresses(): Promise<Address[]>
  createAddress(input: AddressWriteRequest): Promise<Address>
  updateAddress(addressId: number, input: AddressWriteRequest): Promise<Address>
  deleteAddress(addressId: number): Promise<void>
  setDefaultAddress(addressId: number): Promise<Address>
}

export interface CatalogService {
  listProducts(query?: CatalogQuery): Promise<ApiSuccess<CatalogProductPresentation[]>>
  getProduct(productId: number): Promise<CatalogProductPresentation | null>
}

export interface CategoriesService {
  listCategories(): Promise<Category[]>
}

export interface CartService {
  getCart(): Promise<CartLine[]>
  addItem(input: CartItemWriteRequest): Promise<CartLine[]>
  updateItem(productId: number, quantity: number): Promise<CartLine[]>
  removeItem(productId: number): Promise<CartLine[]>
  clearCart(): Promise<void>
}

export interface CheckoutOrderService {
  validateCheckout(input: CheckoutRequest): Promise<ApiSuccess<{ valid: boolean }>>
  placeOrder(input: CheckoutRequest): Promise<ApiSuccess<{
    order: Order
    items: OrderItem[]
    address: OrderAddress
    payment: Payment
  }>>
  listOrders(): Promise<Order[]>
  getOrder(orderId: number): Promise<{
    order: Order
    items: OrderItem[]
    address: OrderAddress | null
    payment: Payment | null
    history: OrderStatusHistory[]
  } | null>
  getOrderStatusHistory(orderId: number): Promise<OrderStatusHistory[]>
  updateOrderStatus(orderId: number, input: OrderStatusWriteRequest): Promise<Order>
}

export interface PaymentsService {
  listPayments(): Promise<Payment[]>
  getPayment(paymentId: number): Promise<Payment | null>
  updatePaymentStatus(paymentId: number, input: PaymentStatusWriteRequest): Promise<Payment>
}

export interface InventoryService {
  listInventory(query?: CatalogQuery): Promise<ApiSuccess<Product[]>>
  listMovements(productId?: number): Promise<import('./entities').InventoryMovement[]>
  adjustStock(input: InventoryAdjustmentRequest): Promise<Product>
  listAlerts(): Promise<Product[]>
}

export interface AdminManagementService {
  createProduct(input: ProductWriteRequest): Promise<Product>
  updateProduct(productId: number, input: ProductWriteRequest): Promise<Product>
  createCategory(input: CategoryWriteRequest): Promise<Category>
  updateCategory(categoryId: number, input: CategoryWriteRequest): Promise<Category>
}

export interface ReportsService {
  getDashboard(): Promise<DashboardSummary>
  getReports(): Promise<DashboardSummary>
}

export interface DashboardSummary {
  placedOrders: number
  customerCount: number
  pendingOrderCount: number
  revenue: number
  lowStockCount: number
  categoryCount: number
  productCount: number
  outOfStockCount: number
  bestSellingProducts: Array<{ product: Product; quantitySold: number }>
  recentOrders: Order[]
  recentInventoryMovements: InventoryMovement[]
  statusOverview: Record<string, number>
  lowStockProducts: Product[]
}

export interface MockApiReads {
  getCatalog(filters?: Partial<CatalogFilters>): Promise<CatalogProductPresentation[]>
  getCategories(): Promise<Category[]>
  getProduct(productId: number): Promise<CatalogProductPresentation | null>
  getCart(userId?: number): Promise<CartLine[]>
  getUser(userId?: number): Promise<User | undefined>
  getAddresses(userId?: number): Promise<Address[]>
  getOrders(userId?: number): Promise<Order[]>
  getOrder(orderId: number): Promise<{
    order: Order
    items: OrderItem[]
    address: OrderAddress | null
    payment: Payment | null
    history: OrderStatusHistory[]
  } | null>
  getAdminSummary(): Promise<{
    products: Product[]
    categories: Category[]
    orders: Order[]
    payments: Payment[]
    inventoryMovements: import('./entities').InventoryMovement[]
  }>
}

export interface CampusCartServices {
  authentication: AuthenticationService
  account: CustomerAccountService
  catalog: CatalogService
  categories: CategoriesService
  cart: CartService
  orders: CheckoutOrderService
  payments: PaymentsService
  inventory: InventoryService
  administration: AdminManagementService
  reports: ReportsService
}
