import { LucideBadgeCheck, LucideCheck } from "lucide-react"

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
import { getStripeCustomerByOrganization } from "../queries/get-stripe-customer"
import { CheckoutSessionForm } from "./checkout-session-form"

type PricesProps = {
  productId: string

  organizationId?: string | null
  activePriceId?: string | null
}

const Prices = async ({
  organizationId,
  productId,
  activePriceId,
}: PricesProps) => {
  const prices = await stripe.prices.list({
    active: true,
    product: productId,
  })

  return (
    <div className="flex gap-x-2">
      {prices.data.map((price) => (
        <CheckoutSessionForm
          activePriceId={activePriceId}
          organizationId={organizationId}
          priceId={price.id}
          key={price.id}
        >
          <span className="text-lg font-bold">
            {toCurrencyFromCent(price.unit_amount || 0, price.currency)}
            &nbsp;/&nbsp;<span>{price.recurring?.interval}</span>
          </span>
        </CheckoutSessionForm>
      ))}
    </div>
  )
}

type ProductsProps = {
  organizationId?: string | null
}

export const Products = async ({ organizationId }: ProductsProps) => {
  const [stripeCustomer, products] = await Promise.all([
    getStripeCustomerByOrganization(organizationId),
    getActiveProducts(),
  ])

  const subscriptionStatus = stripeCustomer?.subscriptionStatus
  const activeSubscription = subscriptionStatus === "active"
  const activeProductId = activeSubscription ? stripeCustomer?.productId : null
  const activePriceId = activeSubscription ? stripeCustomer?.priceId : null

  return (
    <div className="flex flex-1 items-center justify-center gap-x-4">
      {products.data.map((product) => (
        <Card key={product.id}>
          <CardHeader>
            <CardTitle className="flex justify-between">
              {product.name}
              {activeProductId === product.id ? <LucideBadgeCheck /> : null}
            </CardTitle>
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
            <Prices
              organizationId={organizationId}
              productId={product.id}
              activePriceId={activePriceId}
            />
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
