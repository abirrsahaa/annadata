// @ts-ignore
import { Product, Variant, Brand } from '@prisma/client'

export interface ExtendedCartItem {
  id: string
  productId: string
  variantId: string
  quantity: number
  orderType: 'bulk' | 'selective'
  product: Product & { brand?: Brand }
  variant: Variant
}
