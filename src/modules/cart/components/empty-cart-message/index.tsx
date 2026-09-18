import { Heading, Text } from "@modules/common/components/ui"

import InteractiveLink from "@modules/common/components/interactive-link"

const EmptyCartMessage = () => {
  return (
    <div className="rounded-[30px] border border-slate-200 bg-white px-6 py-16 shadow-sm md:px-10" data-testid="empty-cart-message">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-500">
          Your bag is empty
        </p>
        <Heading
          level="h1"
          className="mt-4 text-3xl font-semibold tracking-[-0.06em] text-slate-900 md:text-5xl"
        >
          Ready for your next upgrade?
        </Heading>
        <Text className="mt-5 text-base leading-7 text-slate-600">
          You don&apos;t have anything in your cart yet. Explore our premium tech essentials and build your ideal setup.
        </Text>
        <div className="mt-8 flex justify-center">
          <InteractiveLink href="/store" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-500">
            Explore products
          </InteractiveLink>
        </div>
      </div>
    </div>
  )
}

export default EmptyCartMessage
