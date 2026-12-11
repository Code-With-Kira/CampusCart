import type { Address, User } from '~/types/entities'

export const mockUsers: User[] = [
  { user_id: 1, first_name: 'Mikaela', last_name: 'Santos', email: 'mikaela.santos@example.edu', password_hash: 'demo-only-not-a-real-password', role: 'customer', account_status: 'active', created_at: '2026-01-12T08:00:00.000Z', updated_at: '2026-02-20T08:00:00.000Z' },
  { user_id: 2, first_name: 'Daniel', last_name: 'Reyes', email: 'daniel.reyes@example.edu', password_hash: 'demo-only-not-a-real-password', role: 'customer', account_status: 'active', created_at: '2026-01-15T08:00:00.000Z', updated_at: '2026-02-20T08:00:00.000Z' },
  { user_id: 3, first_name: 'CampusCart', last_name: 'Administrator', email: 'admin@example.edu', password_hash: 'demo-only-not-a-real-password', role: 'administrator', account_status: 'active', created_at: '2026-01-10T08:00:00.000Z', updated_at: '2026-02-20T08:00:00.000Z' }
]

export const mockAddresses: Address[] = [
  { address_id: 1, user_id: 1, address_label: 'Dormitory', recipient_name: 'Mikaela Santos', phone_number: '09171234567', barangay: 'Lourdes', city: 'Cagayan de Oro', is_default: true, created_at: '2026-01-12T09:00:00.000Z' },
  { address_id: 2, user_id: 1, address_label: 'Home', recipient_name: 'Mikaela Santos', phone_number: '09981234567', barangay: 'Bulua', city: 'Cagayan de Oro', is_default: false, created_at: '2026-01-12T09:00:00.000Z' },
  { address_id: 3, user_id: 2, address_label: 'Residence', recipient_name: 'Daniel Reyes', phone_number: '09199876543', barangay: 'Nazareth', city: 'Cagayan de Oro', is_default: true, created_at: '2026-01-15T09:00:00.000Z' }
]
