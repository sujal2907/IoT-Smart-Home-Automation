import Image from "next/image";
import BannerSlider from "@/components/BannerSlider";

const listings = [
  {
    id: 1,
    title: "Sunny Family House",
    price: "$1,250,000",
    beds: 4,
    baths: 3,
    area: "2,400 sqft",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Modern Glass Villa",
    price: "$2,980,000",
    beds: 5,
    baths: 4,
    area: "4,100 sqft",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Cozy Urban Loft",
    price: "$780,000",
    beds: 2,
    baths: 2,
    area: "1,200 sqft",
    image:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Lakeside Retreat",
    price: "$1,650,000",
    beds: 4,
    baths: 3,
    area: "3,000 sqft",
    image:
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Minimalist Haven",
    price: "$1,050,000",
    beds: 3,
    baths: 2,
    area: "1,650 sqft",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Suburban Charmer",
    price: "$920,000",
    beds: 3,
    baths: 2,
    area: "1,800 sqft",
    image:
      "https://images.unsplash.com/photo-1434082033009-b81d41d32e1c?q=80&w=1974&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <div className="font-sans">
      <BannerSlider />

      <section id="search" className="mx-auto max-w-7xl px-6 -mt-10 relative z-20">
        <div className="rounded-2xl bg-white/90 dark:bg-black/60 backdrop-blur shadow-lg border border-black/10 dark:border-white/10 p-4 sm:p-6">
          <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input className="rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600" placeholder="Location" />
            <input className="rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600" placeholder="Min Price" />
            <input className="rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600" placeholder="Max Price" />
            <input className="rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600" placeholder="Bedrooms" />
            <button className="rounded-md bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700">Search</button>
          </form>
        </div>
      </section>

      <section id="listings" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Featured Listings</h2>
          <a href="#" className="text-sm text-blue-600 hover:underline">View all</a>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item) => (
            <article key={item.id} className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-[16/10]">
                <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{item.title}</h3>
                  <span className="text-blue-600 font-semibold">{item.price}</span>
                </div>
                <div className="mt-2 text-xs text-black/70 dark:text-white/70">
                  {item.beds} beds • {item.baths} baths • {item.area}
                </div>
                <button className="mt-4 w-full rounded-md bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700">View Details</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="agents" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Work with top-rated agents</h2>
          <p className="mt-2 text-white/90 max-w-2xl">Our experienced agents help you navigate neighborhoods, negotiate offers, and close with confidence.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-full bg-white text-blue-700 px-5 py-2 text-sm font-medium hover:bg-white/90">Meet Agents</button>
            <button className="rounded-full border border-white/30 px-5 py-2 text-sm font-medium hover:bg-white/10">Learn More</button>
          </div>
        </div>
      </section>
    </div>
  );
}
