import { loadStripe, Stripe } from '@stripe/stripe-js'

let stripePromise: Promise<Stripe | null>
//pravimo fju koja nam pomaze da load stripe i ako imamo subaccount staavicemo taj connectedAccounId
export const getStripe = (connectedAccountId?: string) => {
  if (!stripePromise) {
    stripePromise = loadStripe(
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? '',
      { stripeAccount: connectedAccountId }
    )
  }
  return stripePromise
}
