import { Metadata } from "next"

import HomePage from "@modules/home/templates/home-page"

export const metadata: Metadata = {
  title: "Porto Tech Store",
  description:
    "Premium tech accessories storefront inspired by a modern electronics retail demo.",
}

export default async function Page() {
  return <HomePage />
}
