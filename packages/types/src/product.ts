export const PRODUCT_CATEGORIES = [
  'Switches',
  'Wireless',
  'Routers',
  'Gateways',
  'Accessories',
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]

export interface Product {
  id: string
  category: ProductCategory
  name: string
  description: string
  imageUrl: string
  createdAt: string
  updatedAt: string
}

export interface CreateProductInput {
  category: ProductCategory
  name: string
  description: string
  imageData?: string // base64 data URL for new upload
  imageFileName?: string
}

export interface UpdateProductInput {
  category?: ProductCategory
  name?: string
  description?: string
  imageData?: string
  imageFileName?: string
}
