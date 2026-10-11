export type HomeProduct = {
  name: string
  category: string
  price: string
  oldPrice?: string
  image: string
  badge?: string
  colors?: string[]
}

const image = (id: string, width = 720) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

export const categories = [
  { name: "Cases", count: "11 products", image: image("photo-1511707171634-5f897ff02aa9") },
  { name: "Screen Protectors", count: "4 products", image: image("photo-1511707171634-5f897ff02aa9") },
  { name: "MagSafe", count: "2 products", image: image("photo-1583394838336-acd977736f90") },
  { name: "Cables", count: "5 products", image: image("photo-1558618666-fcd25c85cd64") },
  { name: "Chargers", count: "4 products", image: image("photo-1605236453806-6ff36851218e") },
  { name: "Power Banks", count: "3 products", image: image("photo-1605236453806-6ff36851218e") },
]

export const dealProducts: HomeProduct[] = [
  { name: "Anker 322 USB-C to USB-C Cable", category: "Cables", price: "$8.00", oldPrice: "$15.00", image: image("photo-1558618666-fcd25c85cd64"), colors: ["#20242b", "#0b9fd5", "#f4d34e"] },
  { name: "JBL Tune 720BT", category: "Headphones", price: "$80.00", oldPrice: "$100.00", image: image("photo-1546435770-a3e426bf472b"), colors: ["#222", "#999", "#fff"] },
  { name: "Apple Watch Strap Block", category: "Wearables", price: "$102.00", oldPrice: "$110.00", image: image("photo-1546868871-7041f2a55e12"), badge: "Hot", colors: ["#25252a", "#fff"] },
  { name: "Apple iPhone 13 Pro Leather Case", category: "Cases", price: "$15.00", oldPrice: "$17.00", image: image("photo-1511707171634-5f897ff02aa9"), badge: "Hot", colors: ["#20242b", "#139bd0"] },
]

export const featuredProducts: HomeProduct[] = [
  dealProducts[2],
  dealProducts[3],
  { name: "Samsung Galaxy S22 Plus Protective Case", category: "Cases", price: "$40.00", oldPrice: "$41.00", image: image("photo-1511707171634-5f897ff02aa9"), badge: "Hot", colors: ["#7c6db5", "#009bd5"] },
  { name: "Lenovo Tab M10 HD 2nd Gen Folio Case", category: "Cases", price: "$112.00", oldPrice: "$114.00", image: image("photo-1544244015-0df4b3ffc6b0"), badge: "Hot", colors: ["#139bd0", "#777"] },
]

export const bundleProducts: HomeProduct[] = [
  featuredProducts[3],
  { name: "15W Power Adapter", category: "Chargers", price: "$5.00", oldPrice: "$7.00", image: image("photo-1605236453806-6ff36851218e"), badge: "Hot", colors: ["#222", "#aaa"] },
  { name: "Galaxy S24 Ultra S Pen", category: "Accessories", price: "$3.00", oldPrice: "$4.00", image: image("photo-1511707171634-5f897ff02aa9"), colors: ["#222", "#bbb"] },
]

export const promos = [
  { title: "AirPods Experience", subtitle: "Enjoy immersive sound", image: image("photo-1603351154351-5e2d0600bb77", 1000) },
  { title: "New 3 in 1 Wireless Charger", subtitle: "Save up to 50% on new arrivals", image: image("photo-1583394838336-acd977736f90", 1000) },
]

export const posts = [
  { title: "Must-Have Accessories", category: "Guides", date: "31 Aug", image: image("photo-1605236453806-6ff36851218e"), excerpt: "Discover essential smartphone accessories that elevate your day, from stylish cases to powerful chargers." },
  { title: "Power Banks for Every Device", category: "Guides, Trends", date: "6 Aug", image: image("photo-1605236453806-6ff36851218e"), excerpt: "Your essential smartphone accessory for reliable on-the-go charging. Keep your devices powered anywhere." },
  { title: "Choose the Perfect Phone Case", category: "Deals, Guides", date: "6 Aug", image: image("photo-1511707171634-5f897ff02aa9"), excerpt: "Discover stylish, protective phone cases that suit your everyday life and personal style." },
  { title: "Boost Your Battery Life", category: "Guides", date: "31 Jul", image: image("photo-1558618666-fcd25c85cd64"), excerpt: "Enhance your smartphone's battery life with top-notch accessories and smart power habits." },
]

export const testimonials = [
  { name: "John Doe", date: "November 10, 2023", text: "Love my new case, stylish and sturdy! Perfect fit for my phone. Highly recommend.", image: image("photo-1500648767791-00dcc994a43e", 160) },
  { name: "Jessica Doe", date: "November 10, 2023", text: "The screen protector saved my phone. Great quality and easy to apply. Very satisfied.", image: image("photo-1534528741775-53994a69daeb", 160) },
]

export const instagramImages = [
  image("photo-1511707171634-5f897ff02aa9"),
  image("photo-1511707171634-5f897ff02aa9"),
  image("photo-1546868871-7041f2a55e12"),
  image("photo-1603351154351-5e2d0600bb77"),
  image("photo-1546435770-a3e426bf472b"),
]
