"use client";

import { useState } from "react";
import Link from "next/link";

const allProducts = [
  {
    id: 1,
    name: "Alpha Unit",
    description: "Carbon construct framework",
    price: 2499,
    priceDisplay: "₹2,499",
    badge: "LIMITED EDITION",
    badgeBg: "bg-[#ff1744] text-black",
    rating: 5,
    tags: ["Carbon", "Waterproof", "Sustainable"],
    material: "Carbon",
    color: "Electric Pink",
    image: "/product-1.jpeg",
    hoverGlow: "bg-[#ff1744]",
  },
  {
    id: 2,
    name: "Sonic Void",
    description: "Acoustic dampening core",
    price: 3200,
    priceDisplay: "₹3,200",
    badge: "HOT PICK",
    badgeBg: "bg-white text-black",
    rating: 4,
    tags: ["Titanium", "Modular"],
    material: "Titanium",
    color: "Cyan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFO-htzzXZL_tkADPKNBKA6tqP1PU3ZgRRVi3cNJeRRWPHTs9-U2qqJtLhO3ii2Wntl0hWzkUmZTt_nceLHqzltAEziLzeGVATBfZOrccP4_QzeRIcJcbnsnAja46DUWYYMQliWFl-LxFsV_4aUg8vVoK6HYxyy1goA_MhAPaSX6cPI1dGCGrmzxAqGVGXyG6RsJazQPFKK6nrDDIFiJtfK4Q1Ob4jPKG6ksYtmet_c9L6ma8UL2cn_laSi5kxuXwmmLmFsW-apBqc",
    hoverGlow: "bg-[#00e5ff]",
  },
  {
    id: 3,
    name: "Nexus Prism",
    description: "Light-refracting silica",
    price: 1850,
    priceDisplay: "₹1,850",
    badge: null,
    rating: 5,
    tags: ["Silicon", "Compact"],
    material: "Silicon",
    color: "Volt",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDr6jzc45JxGjc6QAsSz_QjV0NhZ50N-rqNpYQf9D1_HThNTo-uuEegcyTzWRS1-CgrNGCdz-IUgkDn27Pyi46k7xbn7dAfs5IYw31USaT0YZ4IV1lsHxjvTE_GgB72AS4QpocL_fXlXZEYYF2XISXnWZegPihXZcPFF87hFXqCOTOGL9SDa_bm8dkt0CvbHExltY3Xyd_bIEnjHNYiCGycMY2F3_6cZW1JZQWCRDxbgKZSKNV8qnBMt1drdnvVlw9WC5JGj5IPmQb",
    hoverGlow: "bg-[#ff1744]",
  },
  {
    id: 4,
    name: "Vector Monolith",
    description: "Dense structural column",
    price: 4500,
    priceDisplay: "₹4,500",
    badge: "RESTOCKED",
    badgeBg: "bg-white text-black",
    rating: 5,
    tags: ["Carbon", "Heavy"],
    material: "Carbon",
    color: "Black",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdx-n24CjnVhjRtdKKCnJJMxMo-rwpBc9Z6oTd5o2w4xv8Y3zAdw4lBF9v8yEv77lXAxiK8vALDi5zOgLFO6T9Ly2uG5q54kWpr2p-utA7fdXAt5ZjDroJDqnMcS_foukLoHmAYJZBVdpAE2WJ3XLgChiDxYUkdvGmqRWvgMfLrOElgVGp8Gn1fCQgMt_AIV0NWo9pCT3OQ5u-KeV3HhLmzC3W2_CCJadPFCD96mL8XknTJjTmFhhi1NQXnnj9XRgDewED0UfzqVLE",
    hoverGlow: "bg-[#ff1744]",
  },
  {
    id: 5,
    name: "Orbit Sphere",
    description: "Perfect geometric balance",
    price: 1200,
    priceDisplay: "₹1,200",
    badge: null,
    rating: 4,
    tags: ["Titanium", "Ergonomic"],
    material: "Titanium",
    color: "Cyan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRPC8yu36HNs4v1s6vVQ5bOsKWsjiOk4wpCVxoxWzdQEGANEaaH26qUaQtbrbAz_Oeyu5hogD1hNAydMd9cK_RafO-bny70WrLOBKv_0XA2sBGRxDZ1UYycdHNZAznNL5QU_dF8JbsecA-ZzhCakt90RdNRsoGLXd4hWTDx04kWL-Z69lnmrEHarW1Iomcxl3EK0oYBYCEaBjqB8zamphzH5UrgpSc6SmOWvnYd3Ctv-cmrOjmYAW4rba-XNtcK1563AICfpE2coTJ",
    hoverGlow: "bg-[#00e5ff]",
  },
  {
    id: 6,
    name: "Echo Grid",
    description: "Interlocking silicon mesh",
    price: 2899,
    priceDisplay: "₹2,899",
    badge: "LIMITED EDITION",
    badgeBg: "bg-[#ff1744] text-black",
    rating: 5,
    tags: ["Silicon", "Breathable"],
    material: "Silicon",
    color: "Electric Pink",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3sGNiJ-KNGriIP8VP3hhD2FCS4pfFd0SrKMo-3E93W2EEJs1050L2VgNLBnNUwOyM0i1gDFr5QkBDhyXqpGuSjPIJij8b-CB2sp6Qfys4xLz630NpBVdhX04ZpwdQESqldCOBb2ye1TNMIkC9YplzsZW3HGOLFiC2rS6i6iPBoxPuJZktnazgth-nABNOiV94D9CMwnEIpX5to4KTtUyIrtkpL_F9PULSXVRQVIoxpo2u-fZIp8ehTAXGn5RFEaypd3hoegNxFds8",
    hoverGlow: "bg-[#ff1744]",
  },
];

export default function ShopPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [filters, setFilters] = useState({
    materials: [] as string[],
    sizes: [] as string[],
    colors: [] as string[],
  });

  const toggleFilter = (category: "materials" | "sizes" | "colors", value: string) => {
    setFilters((prev) => {
      const arr = prev[category];
      return {
        ...prev,
        [category]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  };

  const filteredProducts = allProducts
    .filter((p) => {
      if (filters.materials.length > 0 && !filters.materials.includes(p.material)) return false;
      if (filters.colors.length > 0 && !filters.colors.includes(p.color)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return b.id - a.id;
    });

  return (
    <div className="bg-[#131313] text-[#e2e2e2] antialiased flex min-h-screen" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col gap-6 p-8 bg-[#131313] h-screen w-64 fixed left-0 top-0 border-r border-[#5e3f3e] z-40">
        <div className="mb-8">
          <h2
            className="text-[#e2e2e2] tracking-tighter uppercase"
            style={{ fontFamily: "Syne, sans-serif", fontSize: "32px", fontWeight: 700 }}
          >
            FILTERS
          </h2>
          <p className="text-[#c6c6c7] mt-2" style={{ fontSize: "12px" }}>Refine Collection</p>
        </div>

        <nav className="flex-grow overflow-y-auto space-y-8 pr-4">
          {/* Materials */}
          <div>
            <div className="flex items-center justify-between mb-4 text-[#e2e2e2] cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>texture</span>
                <span className="text-[12px] font-semibold tracking-[0.1em] uppercase">Materials</span>
              </div>
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>expand_more</span>
            </div>
            <div className="space-y-3 pl-6 text-[#c6c6c7]">
              {["Carbon", "Titanium", "Silicon"].map((m) => (
                <label key={m} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="custom-checkbox"
                    checked={filters.materials.includes(m)}
                    onChange={() => toggleFilter("materials", m)}
                  />
                  <span className="group-hover:text-[#e2e2e2] transition-colors text-[12px]">{m}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <div className="flex items-center justify-between mb-4 text-[#e2e2e2] cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>straighten</span>
                <span className="text-[12px] font-semibold tracking-[0.1em] uppercase">Sizes</span>
              </div>
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>expand_more</span>
            </div>
            <div className="space-y-3 pl-6 text-[#c6c6c7]">
              {["Small", "Medium", "Large"].map((s) => (
                <label key={s} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="custom-checkbox"
                    checked={filters.sizes.includes(s)}
                    onChange={() => toggleFilter("sizes", s)}
                  />
                  <span className="group-hover:text-[#e2e2e2] transition-colors text-[12px]">{s}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div>
            <div className="flex items-center justify-between mb-4 text-[#e2e2e2] cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>palette</span>
                <span className="text-[12px] font-semibold tracking-[0.1em] uppercase">Colors</span>
              </div>
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>expand_more</span>
            </div>
            <div className="space-y-3 pl-6 text-[#c6c6c7]">
              {["Electric Pink", "Cyan", "Volt", "Black"].map((c) => (
                <label key={c} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="custom-checkbox"
                    checked={filters.colors.includes(c)}
                    onChange={() => toggleFilter("colors", c)}
                  />
                  <span className="group-hover:text-[#e2e2e2] transition-colors text-[12px]">{c}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex items-center justify-between mb-4 text-[#e2e2e2]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>payments</span>
                <span className="text-[12px] font-semibold tracking-[0.1em] uppercase">Price Range</span>
              </div>
            </div>
            <div className="pl-6 pr-2">
              <input
                type="range"
                min="0"
                max="10000"
                className="w-full h-1 bg-[#353535] appearance-none cursor-pointer accent-[#ff1744]"
              />
              <div className="flex justify-between mt-2 text-[#c6c6c7] text-[12px]">
                <span>₹0</span>
                <span>₹10,000+</span>
              </div>
            </div>
          </div>
        </nav>

        <div className="mt-auto pt-6">
          <button
            className="w-full py-4 bg-[#ff1744] text-black text-[12px] font-semibold tracking-[0.1em] uppercase hover:bg-white transition-colors duration-300"
            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
          >
            Apply Filters
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex justify-between items-center px-5 md:px-20 py-6 w-full top-0 sticky z-30 bg-[#131313] border-b border-[#5e3f3e]">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="text-[#e2e2e2] uppercase tracking-tighter cursor-pointer"
              style={{ fontFamily: "Syne, sans-serif", fontSize: "32px", fontWeight: 700 }}
            >
              MY BRAND
            </Link>
          </div>
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/shop"
              className="text-[#ff525f] font-bold border-b-2 border-[#ff525f] pb-1 text-[12px] tracking-[0.1em] uppercase"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              Shop
            </Link>
            {["About", "Process", "Story"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#e2e2e2] hover:text-[#ff525f] transition-colors duration-300 text-[12px] tracking-[0.1em] uppercase"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-6">
            <button className="text-[#e2e2e2] hover:text-[#ff525f] transition-colors duration-300">
              <span className="material-symbols-outlined">shopping_cart</span>
            </button>
            <button className="text-[#e2e2e2] hover:text-[#ff525f] transition-colors duration-300">
              <span className="material-symbols-outlined">person</span>
            </button>
            <button className="lg:hidden text-[#e2e2e2]" onClick={() => setMenuOpen(!menuOpen)}>
              <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </header>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-[#131313] border-b border-[#5e3f3e] px-5 py-4 flex flex-col gap-3">
            {["Shop", "About", "Process", "Story"].map((item) => (
              <Link
                key={item}
                href={item === "Shop" ? "/shop" : "#"}
                className="text-[12px] tracking-[0.1em] uppercase text-[#e2e2e2]"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        )}

        {/* Collection Header */}
        <section className="px-5 md:px-20 py-20 border-b border-[#5e3f3e] flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1
              className="text-[#e2e2e2] uppercase tracking-tighter max-w-3xl"
              style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(48px, 6vw, 80px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: "1.0" }}
            >
              Shop All Premium Products
            </h1>
            <p
              className="text-[#c6c6c7] mt-6 max-w-xl"
              style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "18px", lineHeight: "1.6" }}
            >
              Discover our uncompromising collection of geometric essentials. Designed for the discerning individual.
            </p>
          </div>
          <div className="flex items-center gap-6 text-[12px] font-semibold tracking-[0.1em]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
            <span className="text-[#c6c6c7] tracking-widest">{filteredProducts.length} ITEMS</span>
            <div className="relative">
              <select
                className="appearance-none bg-transparent border-none text-[#e2e2e2] pr-8 focus:ring-0 cursor-pointer uppercase tracking-widest outline-none text-[12px]"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest" className="bg-[#131313] text-[#e2e2e2]">Sort: Newest</option>
                <option value="price-low" className="bg-[#131313] text-[#e2e2e2]">Price: Low to High</option>
                <option value="price-high" className="bg-[#131313] text-[#e2e2e2]">Price: High to Low</option>
              </select>
              <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" style={{ fontSize: "16px" }}>expand_more</span>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="px-5 md:px-20 py-20 flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
            {filteredProducts.map((product) => (
              <Link href="/product" key={product.id} className="product-card group cursor-pointer relative block">
                <div className={`absolute inset-0 ${product.hoverGlow} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500 z-0`}></div>
                <div className="relative z-10 aspect-[3/4] border border-white/15 bg-[#131313] mb-6 overflow-hidden transition-colors duration-300 group-hover:border-white/30">
                  {product.badge && (
                    <div className={`absolute top-4 left-4 ${product.badgeBg} text-[10px] font-semibold px-2 py-1 uppercase tracking-widest z-20`} style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                      {product.badge}
                    </div>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3
                      className="text-[#e2e2e2] tracking-tight"
                      style={{ fontFamily: "Syne, sans-serif", fontSize: "28px", fontWeight: 700, lineHeight: "1.2" }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="text-[#c6c6c7] mt-1"
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", lineHeight: "1.5" }}
                    >
                      {product.description}
                    </p>
                  </div>
                  <span
                    className="text-[#e2e2e2]"
                    style={{ fontFamily: "Syne, sans-serif", fontSize: "28px", fontWeight: 700 }}
                  >
                    {product.priceDisplay}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`w-3 h-3 ${i < product.rating ? "bg-[#ff1744]" : "bg-[#353535]"}`}
                      ></span>
                    ))}
                  </div>
                  <div className="flex gap-2 text-[#c6c6c7] text-[10px] tracking-widest uppercase" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    {product.tags.map((tag, i) => (
                      <span key={tag}>{i > 0 && <span className="mr-2">•</span>}{tag}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center items-center gap-4">
            <button className="w-10 h-10 border border-[#5e3f3e] flex items-center justify-center text-[#e2e2e2] hover:border-white transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>arrow_back</span>
            </button>
            <div className="flex gap-2">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="w-2 h-2 bg-[#353535] rounded-full cursor-pointer hover:bg-[#c6c6c7] transition-colors"></span>
              <span className="w-2 h-2 bg-[#353535] rounded-full cursor-pointer hover:bg-[#c6c6c7] transition-colors"></span>
              <span className="w-2 h-2 bg-[#353535] rounded-full cursor-pointer hover:bg-[#c6c6c7] transition-colors"></span>
            </div>
            <button className="w-10 h-10 border border-[#5e3f3e] flex items-center justify-center text-[#e2e2e2] hover:border-white transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>arrow_forward</span>
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#131313] text-[12px] font-semibold tracking-[0.1em] w-full mt-auto border-t border-[#5e3f3e] flex flex-col md:flex-row justify-between items-center px-5 md:px-20 py-20 gap-8">
          <div
            className="text-[#e2e2e2] uppercase tracking-tighter"
            style={{ fontFamily: "Syne, sans-serif", fontSize: "32px", fontWeight: 700 }}
          >
            MY BRAND
          </div>
          <nav className="flex gap-8">
            {["Legal", "Privacy", "Terms", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#b4b5b5] hover:text-[#ff525f] transition-colors duration-300"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="text-[#c6c6c7] tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
            © 2024 MY BRAND. ALL RIGHTS RESERVED.
          </div>
        </footer>
      </main>
    </div>
  );
}