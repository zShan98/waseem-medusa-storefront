import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import Divider from "@modules/common/components/divider"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  return (
    <div className="bg-[#f7f5f2] py-10 text-slate-900 md:py-14">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8" data-testid="cart-container">
        {cart?.items?.length ? (
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-500">
              Shopping bag
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-slate-900 md:text-5xl">
              Your cart
            </h1>
          </div>
        ) : null}

        {cart?.items?.length ? (
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.4fr_0.8fr]">
            <div className="flex flex-col gap-y-6">
              {!customer && (
                <>
                  <SignInPrompt />
                  <Divider />
                </>
              )}
              <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                <ItemsTemplate cart={cart} />
              </div>
            </div>

            <div className="relative">
              <div className="sticky top-24">
                {cart && cart.region && (
                  <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                    <Summary cart={cart} />
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <EmptyCartMessage />
          </div>
        )}
      </div>
    </div>
  )
}

export default CartTemplate
