"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

const thumbnails = [
  "/product-1.jpeg",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBzVzhWfOt2HYzzYSLyVIWkcORdsxvmdc8VyexoICkppumT-JoVzL8yNxG9GYxaXegO06m5Zn0MqsSxgNnosIhIJCAhQRTjtHKp3cKXbwZFl8XbG71tAnhOk1yCauNId0xN4b7cGMr1MotVu6rFAhMGrfEbwHVlKwWB2WuECKGqprNYUeON7e-QEkHSoC0OJvK7GYLqGSg4L-3U7xnjncLIx9KuvtOz0CIgVcgy27R8TqttZ6YyNTIPRl_th6WAnLf6CBD1Ox0SYXu4",
  null,
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCQOYlNBjwHCfvwQv-W9XNoaxBXUlp6TrK_M9aSr21PhhPVTIJvHyowiJyCdYKvWsSbdh7qQQlEivUnHurE0xD4Jm9ehu6iaihDhVBF4JoxcoA13bcqviTirFV02o8OpmY9FYX8uVP_V1DqF-dFDZYEdj4m5BVjTYI8qhfptsrQX5SeEeegH6P4vR2s7wV9a9lHZJzzPEbrSn5B_EuKFSjXB2D60gGk00n2LR7wv6-eT3N-Smig6k3k22UOXxcuyekU8XQuL_2_omY3",
];

export default function ProductPage() {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleBuyNow = () => {
    const amount = 2499 * 100;
    const options = {
      key: "rzp_test_",
      amount,
      currency: "INR",
      name: "My Brand",
      description: "Alpha Unit - Purchase",
      handler: function () {
        router.push("/checkout");
      },
      prefill: {},
      theme: { color: "#ff1744" },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const colors = [
    { bg: "bg-[#ff1744]", label: "ELECTRIC PINK" },
    { bg: "bg-[#ccff00]", label: "VOLT" },
    { bg: "bg-[#00ffff]", label: "CYAN" },
  ];

  return (
    <div className="bg-black text-white antialiased min-h-screen flex flex-col" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
      {/* Nav */}
      <nav className="bg-black border-b border-white/15 sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-5 md:px-20 h-20 max-w-full mx-auto">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="font-bold tracking-tighter text-white"
              style={{ fontFamily: "Syne, sans-serif", fontSize: "28px", fontWeight: 700 }}
            >
              MY BRAND
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/shop"
              className="text-white border-b-2 border-[#ff1744] pb-1 font-bold text-[12px] tracking-[0.1em] uppercase"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              SHOP
            </Link>
            {["COLLECTIONS", "EDITORIAL", "STORES"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#e2e2e2] text-[12px] tracking-[0.1em] uppercase hover:text-white transition-colors duration-300"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-white hover:text-[#ff1744] transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
            <Link href="/checkout">
              <button className="p-2 text-white hover:text-[#ff1744] transition-colors">
                <span className="material-symbols-outlined">shopping_bag</span>
              </button>
            </Link>
            <button className="p-2 text-white hover:text-[#ff1744] transition-colors hidden md:block">
              <span className="material-symbols-outlined">person</span>
            </button>
            <button className="md:hidden p-2 text-white" onClick={() => setMenuOpen(!menuOpen)}>
              <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-black border-t border-white/15 px-5 py-4 flex flex-col gap-3">
            {["SHOP", "COLLECTIONS", "EDITORIAL", "STORES"].map((item) => (
              <Link
                key={item}
                href={item === "SHOP" ? "/shop" : "#"}
                className="text-[12px] tracking-[0.1em] uppercase text-white"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <main className="flex-grow pb-[160px]">
        {/* Breadcrumbs */}
        <div className="px-5 md:px-20 py-8">
          <div className="flex items-center gap-2 text-[#e2e2e2]" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", fontFamily: "Hanken Grotesk, sans-serif" }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>chevron_right</span>
            <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
            <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>chevron_right</span>
            <span className="text-white">Alpha Unit</span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="px-5 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-16">
          {/* Left: Images */}
          <div className="md:col-span-7 flex flex-col gap-2">
            <div className="w-full aspect-[4/5] bg-[#131313] border border-white/15 relative overflow-hidden flex items-center justify-center group">
              {thumbnails[activeImage] ? (
                <img
                  src={thumbnails[activeImage] as string}
                  alt="Product main"
                  className="object-cover w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-500 mix-blend-luminosity"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-[#131313]">
                  <span className="material-symbols-outlined text-white/50 text-6xl">play_circle</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {thumbnails.map((thumb, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square bg-[#131313] border overflow-hidden transition-opacity ${activeImage === i ? "border-2 border-[#ff1744]" : "border-white/15 opacity-50 hover:opacity-100"}`}
                >
                  {thumb ? (
                    <img src={thumb} alt={`Thumbnail ${i + 1}`} className="object-cover w-full h-full mix-blend-luminosity" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-white/50 text-2xl">play_circle</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="md:col-span-5 flex flex-col pt-8 md:pt-0">
            <div className="mb-6 border-b border-white/15 pb-6">
              <h1
                className="text-white mb-4"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "48px", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: "1.1" }}
              >
                Alpha Unit
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex gap-1 text-[#ff1744]">
                  {[1, 2, 3, 4].map((i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                  <span className="material-symbols-outlined" style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}>star_half</span>
                </div>
                <span className="text-[#e2e2e2]" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", fontFamily: "Hanken Grotesk, sans-serif" }}>
                  4.9 / 5 (128 REVIEWS)
                </span>
              </div>
              <div className="flex items-end gap-4">
                <span className="text-white" style={{ fontFamily: "Syne, sans-serif", fontSize: "28px", fontWeight: 700 }}>₹2,499</span>
                <span className="text-[#e2e2e2] line-through mb-1" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "18px" }}>₹3,999</span>
                <span
                  className="text-[#ff1744] border border-[#ff1744] px-2 py-1 mb-1 bg-[#ff1744]/10 text-[12px] font-semibold tracking-[0.1em]"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  SAVE 37%
                </span>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-[#e2e2e2] mb-6" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "18px", lineHeight: "1.6" }}>
                Precision engineered carbon construct framework.<br />
                The ultimate standard in geometric essentials.
              </p>

              {/* Colors */}
              <div className="mb-6">
                <h3 className="text-white mb-3" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", fontFamily: "Hanken Grotesk, sans-serif" }}>
                  COLOR: <span className="text-[#e2e2e2] ml-2">{colors[selectedColor].label}</span>
                </h3>
                <div className="flex gap-3">
                  {colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`w-10 h-10 ${color.bg} border-2 ${selectedColor === i ? "border-white" : "border-transparent hover:border-white/50"} focus:outline-none`}
                    ></button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex gap-4">
                  <div className="flex items-center border border-white/30 h-14 w-32 justify-between px-4">
                    <button
                      className="text-white hover:text-[#ff1744]"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <span className="text-white" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}>{quantity}</span>
                    <button
                      className="text-white hover:text-[#ff1744]"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <Link href="/checkout" className="flex-grow">
                    <button
                      className="w-full bg-[#ff1744] text-black h-14 hover:bg-white transition-colors duration-300 glow-red"
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}
                    >
                      ADD TO CART
                    </button>
                  </Link>
                </div>
                <button
                  onClick={handleBuyNow}
                  className="w-full border-2 border-white text-white h-14 hover:bg-white hover:text-black transition-colors duration-300"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}
                >
                  BUY NOW
                </button>
              </div>

              {/* Trust */}
              <div className="flex flex-col gap-3 text-[#e2e2e2]" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>local_shipping</span>
                  <span>FREE SHIPPING ABOVE ₹999</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>verified_user</span>
                  <span>LIFETIME WARRANTY</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>eco</span>
                  <span>ECO PACKAGING</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specs & Reviews */}
        <div className="px-5 md:px-20 mt-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Specs */}
            <div>
              <h2
                className="text-white mb-8 border-b border-[#ff1744] pb-4 inline-block"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "28px", fontWeight: 700 }}
              >
                TECHNICAL SPECS
              </h2>
              <div className="flex flex-col border-t border-white/15">
                {[
                  { label: "CAPACITY", value: "500ml" },
                  { label: "MATERIAL", value: "Carbon Construct" },
                  { label: "WEIGHT", value: "240g" },
                  { label: "DIMENSIONS", value: "180mm x 80mm" },
                ].map((spec) => (
                  <div key={spec.label} className="flex justify-between py-4 border-b border-white/15">
                    <span className="text-[#e2e2e2]" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}>{spec.label}</span>
                    <span className="text-white" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}>{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h2
                className="text-white mb-8 border-b border-[#ff1744] pb-4 inline-block"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "28px", fontWeight: 700 }}
              >
                REVIEWS
              </h2>
              <div className="flex flex-col gap-6">
                {[
                  {
                    stars: 5,
                    text: '"Flawless execution. The weight distribution is perfect and the aesthetic is uncompromising."',
                    author: "ALEX M.",
                  },
                  {
                    stars: 4,
                    text: '"Solid build quality. The packaging alone is a work of art."',
                    author: "SARAH T.",
                  },
                ].map((review, i) => (
                  <div key={i} className="bg-[#131313] p-6 border border-white/15 relative pl-8">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#ff1744]"></div>
                    <div className="flex gap-1 text-[#ff1744] mb-3">
                      {[...Array(5)].map((_, si) => (
                        <span
                          key={si}
                          className="material-symbols-outlined"
                          style={{ fontSize: "16px", fontVariationSettings: si < review.stars ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <p className="text-white mb-4" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px", lineHeight: "1.5" }}>{review.text}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[#e2e2e2]" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}>{review.author}</span>
                      <span
                        className="text-[#ff1744] border border-[#ff1744] px-1 bg-[#ff1744]/10"
                        style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.1em" }}
                      >
                        VERIFIED
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/15">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-5 md:px-20 py-8 gap-6">
          <div
            className="text-white font-bold"
            style={{ fontFamily: "Syne, sans-serif", fontSize: "28px", fontWeight: 700 }}
          >
            MY BRAND
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-[#e8bcbb]" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}>
            {["PRIVACY POLICY", "TERMS OF SERVICE", "SHIPPING & RETURNS", "CONTACT"].map((item) => (
              <a key={item} href="#" className="hover:text-white transition-colors duration-300">{item}</a>
            ))}
          </div>
          <div className="text-[#e8bcbb]" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em" }}>
            © 2024 MY BRAND. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}