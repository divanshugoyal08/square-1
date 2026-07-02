import { PaymentForm, CreditCard } from "react-square-web-payments-sdk"
import { HttpTypes } from "@medusajs/types"
import { initiatePaymentSession } from "@lib/data/cart"

const PAYMENT_PROVIDER_SQUARE = "pp_square_square";

interface SquareConfig {
  application_id: string
  location_id: string
  currency: string
}

export function SquareCheckout({ config , cart }: { config: SquareConfig , cart: HttpTypes.StoreCart }) {
  return (
    <PaymentForm
      applicationId={config.application_id}
      locationId={config.location_id}
      cardTokenizeResponseReceived={async (token, buyer) => {
        await initiatePaymentSession(cart, {
          provider_id: PAYMENT_PROVIDER_SQUARE,
          data: { token, buyer, cart_id: cart?.id },
        });
      }}
      createPaymentRequest={() => {
        // Payment request configuration
        return {
          requestShippingAddress: false,
          requestBillingInfo: true,
          currencyCode: config.currency,
          countryCode:"US", // Store Country Code
          total: {
            label: "My Store",
            amount: cart.total.toString(),
          },
        };
      }}
    >
      <CreditCard />
    </PaymentForm>
  )
}