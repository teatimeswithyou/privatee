import { LucideCheck } from "lucide-react"

import { stripe } from "@/lib/stripe"
import { toCurrencyFromCent } from "@/utils/currency"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { getActiveProducts } from "../queries/get-active-products"
import { CheckoutSessionForm } from "./checkout-session-form"

type PricesProps = {
  organizationId?: string | null
  productId: string
}

const Prices = async ({ organizationId, productId }: PricesProps) => {
  const prices = await stripe.prices.list({
    active: true,
    product: productId,
  })

  return (
    <div className="flex gap-x-2">
      {prices.data.map((price) => (
        <CheckoutSessionForm
          organizationId={organizationId}
          priceId={price.id}
          key={price.id}
        >
          <span className="text-lg font-bold">
            {toCurrencyFromCent(price.unit_amount || 0, price.currency)}
          </span>
          &nbsp;/&nbsp;<span>{price.recurring?.interval}</span>
        </CheckoutSessionForm>
      ))}
    </div>
  )
}

type ProductsProps = {
  organizationId?: string | null
}

export const Products = async ({ organizationId }: ProductsProps) => {
  const products = await getActiveProducts()
  return (
    <div className="flex flex-1 items-center justify-center gap-x-4">
      {products.data.map((product) => (
        <Card key={product.id}>
          <CardHeader>
            <CardTitle>{product.name}</CardTitle>
            <CardDescription>{product.description}</CardDescription>
          </CardHeader>
          <CardContent>
            {product.marketing_features.map((feature) => (
              <div key={feature.name} className="flex gap-x-2">
                <LucideCheck /> {feature.name}
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Prices organizationId={organizationId} productId={product.id} />
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
