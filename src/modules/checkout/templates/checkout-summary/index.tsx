import { Heading } from "@modules/common/components/ui"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import { HttpTypes } from "@medusajs/types"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  return (
    <div className="sticky top-24 flex flex-col gap-y-6 py-8 small:py-0">
      <div className="w-full rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4">
          <Heading
            level="h2"
            className="text-2xl font-semibold tracking-[-0.04em] text-slate-900"
          >
            In your cart
          </Heading>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
            {cart.items?.length ?? 0}
          </span>
        </div>

        <ItemsPreviewTemplate cart={cart} />

        <div className="my-6">
          <Divider />
        </div>

        <CartTotals totals={cart} />

        <div className="mt-6">
          <DiscountCode cart={cart} />
        </div>
      </div>
    </div>
  )
}

export default CheckoutSummary
