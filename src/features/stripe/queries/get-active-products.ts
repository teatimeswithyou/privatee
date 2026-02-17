import { stripe } from "@/lib/stripe"

export const getActiveProducts = async () => {
  return await stripe.products.list({
    active: true,
  })
}
