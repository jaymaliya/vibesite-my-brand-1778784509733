"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const products = [
    {
      name: "Alpha Unit",
      category: "CORE ESSENTIAL",
      price: "$240",
      rating: 5,
      image: "/product-1.jpeg",
    },
    {
      name: "Sonic Void",
      category: "AUDIO INTERFACE",
      price: "$380",
      rating: 4,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmkMdRF8EcW7jXK0N4zx49QIHxJUQ5wH9VrWR-E_rwxWcUA2B_LskCwQ695QHXI-RcZs8TgTuNjgCTXbG2uBzMig8NaFV1qpgjI6aPST8dW_099rNuDIYPfpLfyhizEBgm9JB3HtZmyEqLASt3D8H22S1qoskSMxkT2JwiJCG6sIa1OOU-jBPKxENYWUEqBvvREdQzQgz7VvvYbKsCr2jhkoJbp3guH-_8xGbVKAdH23MWbUq-NsLUqr32h4A_fPkaOQpDR08dGpx_",
    },
    {
      name: "Velocity X",
      category: "PERFORMANCE",
      price: "$195",
      rating: 5,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_YVAHZVWdlRhiRZ9vwJUoUaCiiabAJgURNWZPiP__ENspOqo7La6rKsp3MQQ4rGCoWFwkpol05KHTwBno52SBfjri3BBI0-us4UqbkaGCySm4ldFTMeVdr_WkyXJ9Ke1c9nN99nRtJFOakrp1kyKBGKx6sjLgUC03De2LiKj5uFk1t7bG1usPADxgCv72Fk_sfuFew1DAWZd7gmu-hqoGKzea9RR0UIbm3vwz331Fn6f4qKbM1p55_aDzeL96zk9zwIut9GW9Kddc",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#000000] text-white">
      {/* TopNavBar */}
      <nav className="sticky top-0 z-50 bg-[#000000] border-b border-white/15 w-full">
        <div className="flex justify-between items-center w-full px-5 md:px-20 py-2 max-w-[1440px] mx-auto h-[80px]">
          {/* Brand */}
          <Link
            href="/"
            className="text-[32px] font-black tracking-tighter text-white flex-shrink-0"
            style={{ fontFamily: "Syne, sans-serif", lineHeight: "1.2", letterSpacing: "-0.01em" }}
          >
            MY BRAND
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-12">
            {["Shop", "About", "Process", "Story"].map((item) => (
              <Link
                key={item}
                href={item === "Shop" ? "/shop" : "#"}
                className="text-[12px] font-semibold tracking-[0.1em] uppercase text-white hover:text-[#ff1744] transition-colors duration-300"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6 flex-shrink-0">
            <Link href="/checkout">
              <button className="text-white hover:text-[#ff1744] transition-all duration-300 flex items-center justify-center">
                <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>shopping_cart</span>
              </button>
            </Link>
            {/* Hamburger */}
            <button
              className="md:hidden text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#000000] border-t border-white/15 px-5 py-6 flex flex-col gap-4">
            {["Shop", "About", "Process", "Story"].map((item) => (
              <Link
                key={item}
                href={item === "Shop" ? "/shop" : "#"}
                className="text-[12px] font-semibold tracking-[0.1em] uppercase text-white hover:text-[#ff1744] transition-colors"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="w-full min-h-[calc(100vh-80px)] flex flex-col md:flex-row relative overflow-hidden">
          {/* Left Content */}
          <div className="w-full md:w-[40%] px-5 md:px-20 py-20 flex flex-col justify-center z-10 bg-black/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none absolute md:relative h-full">
            <div className="max-w-[400px]">
              <span
                className="text-[12px] font-semibold text-[#ff1744] tracking-[0.2em] uppercase mb-6 block border-l-2 border-[#ff1744] pl-4"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                Exclusive Release
              </span>
              <h1
                className="text-white mb-8 leading-[0.9]"
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontSize: "clamp(48px, 5vw, 80px)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  lineHeight: "1.0",
                }}
              >
                REDEFINE<br />
                YOUR<br />
                AESTHETIC.
              </h1>
              <p
                className="text-[#b4b5b5] mb-12"
                style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "18px", lineHeight: "1.6" }}
              >
                Uncompromising quality meets radical minimalism. Discover the new standard in premium lifestyle essentials.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link href="/shop" className="flex-1">
                  <button
                    className="w-full bg-[#ff1744] text-black px-8 py-5 tracking-[0.15em] uppercase hover:bg-white hover:text-black transition-colors duration-300 glow-red text-center border border-[#ff1744] hover:border-white"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}
                  >
                    Shop Collection
                  </button>
                </Link>
                <button
                  className="flex-1 bg-transparent border border-white/30 text-white px-8 py-5 tracking-[0.15em] uppercase hover:border-white transition-colors duration-300 text-center"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}
                >
                  Our Process
                </button>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-[60%] h-[100vh] md:h-auto relative">
            <img
              src="/product-1.jpeg"
              alt="Hero Product"
              className="w-full h-full object-cover object-center filter grayscale contrast-125 brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-[#ff1744]/10 mix-blend-overlay"></div>
          </div>
        </section>

        {/* Trust Strip */}
        <div className="w-full border-t border-b border-white/10 bg-[#121212] h-16 flex items-center overflow-hidden">
          <div className="w-full max-w-[1440px] mx-auto px-5 md:px-20 flex justify-between items-center whitespace-nowrap overflow-x-auto gap-12">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#ff1744]" style={{ fontSize: "16px" }}>local_shipping</span>
              <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-white" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Free Delivery</span>
            </div>
            <div className="w-1 h-1 bg-white/20"></div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#ff1744]" style={{ fontSize: "16px" }}>keyboard_return</span>
              <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-white" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Easy Returns</span>
            </div>
            <div className="w-1 h-1 bg-white/20"></div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#ff1744]" style={{ fontSize: "16px" }}>lock</span>
              <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-white" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Secure Payment</span>
            </div>
          </div>
        </div>

        {/* The Collection Section */}
        <section className="py-[160px] px-5 md:px-20 max-w-[1440px] mx-auto">
          <div className="flex justify-between items-end mb-16 border-b border-white/15 pb-8">
            <div>
              <h2
                className="text-white"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "48px", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: "1.1" }}
              >
                The Collection
              </h2>
              <p
                className="text-[#b4b5b5] mt-4 max-w-md"
                style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", lineHeight: "1.5" }}
              >
                Curated artifacts designed for performance and aesthetic dominance.
              </p>
            </div>
            <Link
              href="/shop"
              className="hidden md:flex items-center gap-2 text-[#ff1744] hover:text-white transition-colors uppercase tracking-[0.1em]"
              style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600 }}
            >
              View All <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Link href="/product" key={index} className="group cursor-pointer block">
                <div className="relative aspect-[4/5] bg-[#121212] mb-6 border border-white/10 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Rating dots */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 ${i < product.rating ? "bg-[#ff1744]" : "bg-[#353535] border border-[#ff1744]/30"}`}
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3
                      className="text-white mb-2"
                      style={{ fontFamily: "Syne, sans-serif", fontSize: "32px", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: "1.2" }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="text-[#b4b5b5] tracking-[0.1em]"
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600 }}
                    >
                      {product.category}
                    </p>
                  </div>
                  <span
                    className="text-white"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "18px", lineHeight: "1.6" }}
                  >
                    {product.price}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#121212] border-t border-white/15 pt-16 pb-8 px-5 md:px-20 w-full mt-auto">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-white tracking-tighter block mb-4"
              style={{ fontFamily: "Syne, sans-serif", fontSize: "32px", fontWeight: 700 }}
            >
              MY BRAND
            </Link>
            <p
              className="text-[#b4b5b5]"
              style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}
            >
              © 2024 MY BRAND. ALL RIGHTS RESERVED.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            {["Privacy", "Terms", "Shipping", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#b4b5b5] hover:text-white transition-colors uppercase tracking-[0.1em] opacity-80 hover:opacity-100"
                style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600 }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}