import { posts } from "@modules/home/data"

export default function LatestPosts() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {posts.map((post) => (
        <article key={post.title} className="min-w-0">
          <div className="relative overflow-hidden rounded-[4px] bg-slate-100">
            <img src={post.image} alt="" loading="lazy" className="aspect-[1.7/1] w-full object-cover" />
            <time className="absolute left-2 top-2 rounded-[3px] bg-white px-2 py-1 text-center text-[9px] font-bold leading-tight text-slate-800">{post.date}</time>
          </div>
          <p className="mt-2 text-[8px] font-bold uppercase text-[#4546e8]">{post.category}</p>
          <h3 className="mt-1 text-xs font-semibold text-slate-900">{post.title}</h3>
          <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-slate-500">{post.excerpt}</p>
          <a href="/blog" className="mt-2 inline-block text-[10px] font-semibold text-[#4546e8] underline underline-offset-2">Continue Reading</a>
        </article>
      ))}
    </div>
  )
}
