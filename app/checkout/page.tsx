"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  phone?: string;
}

export default function CheckoutPage() {
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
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

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Valid email is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.zip.trim()) newErrors.zip = "Zip code is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInput = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const shippingCost = shippingMethod === "express" ? 99 : 0;
  const subtotal = 2499;
  const total = subtotal + shippingCost;

  const handleContinue = async () => {
    if (!validate()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total, currency: "INR" }),
      });
      const data = await res.json();

      const options = {
        key: "rzp_test_",
        amount: total * 100,
        currency: "INR",
        name: "My Brand",
        description: "Alpha Unit Purchase",
        order_id: data.id,
        handler: function () {
          router.push("/");
        },
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.phone,
        },
        theme: { color: "#ff1744" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch {
      // fallback: open Razorpay without order id
      const options = {
        key: "rzp_test_",
        amount: total * 100,
        currency: "INR",
        name: "My Brand",
        description: "Alpha Unit Purchase",
        handler: function () {
          router.push("/");
        },
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.phone,
        },
        theme: { color: "#ff1744" },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "bg-transparent border-b border-[#333333] pb-2 text-[#e2e2e2] focus:outline-none focus:border-[#FF1744] transition-colors placeholder-[#333333] w-full";
  const labelClass = "text-[12px] font-bold tracking-[0.1em] uppercase text-[#e8bcbb]";

  return (
    <div className="bg-[#000000] text-[#e2e2e2] min-h-screen flex flex-col pt-20" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-center items-center px-5 md:px-20 h-20 bg-[#000000]/80 backdrop-blur-xl border-b border-[#222222]">
        <Link
          href="/"
          className="font-black tracking-tighter text-[#e2e2e2] uppercase"
          style={{ fontFamily: "Syne, sans-serif", fontSize: "24px", fontWeight: 700 }}
        >
          MY BRAND
        </Link>
      </header>

      <main className="flex-grow w-full max-w-7xl mx-auto px-5 md:px-20 py-16">
        {/* Step Indicator */}
        <div className="flex justify-center items-center gap-4 mb-16 text-[14px] font-semibold uppercase tracking-widest text-[#333333]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
          <span className="text-[#FF1744]">1 Shipping</span>
          <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>arrow_forward</span>
          <span>2 Payment</span>
          <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>arrow_forward</span>
          <span>3 Review</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16">
          {/* Left: Form */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            {/* Shipping Info */}
            <section>
              <h1
                className="text-[#e2e2e2] mb-8 uppercase tracking-tight"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, lineHeight: "1.2" }}
              >
                Shipping Information
              </h1>
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className={labelClass}>First Name</label>
                    <input
                      type="text"
                      placeholder="JONATHAN"
                      className={inputClass}
                      value={formData.firstName}
                      onChange={handleInput("firstName")}
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}
                    />
                    {errors.firstName && <span className="text-[#ff1744] text-[11px]">{errors.firstName}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className={labelClass}>Last Name</label>
                    <input
                      type="text"
                      placeholder="DOE"
                      className={inputClass}
                      value={formData.lastName}
                      onChange={handleInput("lastName")}
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}
                    />
                    {errors.lastName && <span className="text-[#ff1744] text-[11px]">{errors.lastName}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    placeholder="JONATHAN@EXAMPLE.COM"
                    className={inputClass}
                    value={formData.email}
                    onChange={handleInput("email")}
                    style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}
                  />
                  {errors.email && <span className="text-[#ff1744] text-[11px]">{errors.email}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label className={labelClass}>Street Address</label>
                  <input
                    type="text"
                    placeholder="123 NEON AVENUE, SUITE 4B"
                    className={inputClass}
                    value={formData.address}
                    onChange={handleInput("address")}
                    style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}
                  />
                  {errors.address && <span className="text-[#ff1744] text-[11px]">{errors.address}</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className={labelClass}>City</label>
                    <input
                      type="text"
                      placeholder="CYBER CITY"
                      className={inputClass}
                      value={formData.city}
                      onChange={handleInput("city")}
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}
                    />
                    {errors.city && <span className="text-[#ff1744] text-[11px]">{errors.city}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className={labelClass}>State</label>
                    <input
                      type="text"
                      placeholder="CC"
                      className={inputClass}
                      value={formData.state}
                      onChange={handleInput("state")}
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}
                    />
                    {errors.state && <span className="text-[#ff1744] text-[11px]">{errors.state}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className={labelClass}>Zip Code</label>
                    <input
                      type="text"
                      placeholder="99000"
                      className={inputClass}
                      value={formData.zip}
                      onChange={handleInput("zip")}
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}
                    />
                    {errors.zip && <span className="text-[#ff1744] text-[11px]">{errors.zip}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className={labelClass}>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    className={inputClass}
                    value={formData.phone}
                    onChange={handleInput("phone")}
                    style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "16px" }}
                  />
                  {errors.phone && <span className="text-[#ff1744] text-[11px]">{errors.phone}</span>}
                </div>
              </form>
            </section>

            {/* Shipping Method */}
            <section>
              <h2
                className="text-[#e2e2e2] mb-6 uppercase tracking-tight"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "24px", fontWeight: 700 }}
              >
                Shipping Method
              </h2>
              <div className="flex flex-col gap-4">
                {[
                  { value: "standard", label: "Standard", sub: "5-7 Business Days", price: "FREE" },
                  { value: "express", label: "Express", sub: "2-3 Business Days", price: "₹99" },
                ].map((method) => (
                  <label key={method.value} className="cursor-pointer relative">
                    <input
                      type="radio"
                      name="shipping"
                      className="sr-only peer"
                      checked={shippingMethod === method.value}
                      onChange={() => setShippingMethod(method.value)}
                    />
                    <div
                      className={`p-6 border bg-[#0A0A0A] flex items-center justify-between transition-all ${
                        shippingMethod === method.value
                          ? "border-[#FF1744]"
                          : "border-[#222222] hover:border-[#444444]"
                      }`}
                      style={{ boxShadow: shippingMethod === method.value ? "0 0 8px #FF1744" : "none" }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                            shippingMethod === method.value ? "border-[#FF1744] bg-[#FF1744]" : "border-[#333333]"
                          }`}
                        >
                          {shippingMethod === method.value && <div className="w-2 h-2 bg-[#000000]"></div>}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[14px] font-semibold text-[#e2e2e2] uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>{method.label}</span>
                          <span className="text-[#e2e2e2]/60 text-[16px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>{method.sub}</span>
                        </div>
                      </div>
                      <span className="text-[14px] font-semibold text-[#e2e2e2] uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>{method.price}</span>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="border border-[#222222] bg-[#0A0A0A] p-8 lg:p-10 sticky top-32">
              <h2
                className="text-[#e2e2e2] mb-8 uppercase tracking-tight"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "24px", fontWeight: 700 }}
              >
                Order Summary
              </h2>

              {/* Product */}
              <div className="flex gap-6 pb-8 border-b border-[#222222] mb-8">
                <div className="w-24 h-24 bg-[#121212] border border-[#222222] flex-shrink-0 overflow-hidden">
                  <img
                    src="/product-1.jpeg"
                    alt="Alpha Unit"
                    className="w-full h-full object-cover grayscale opacity-80"
                  />
                </div>
                <div className="flex flex-col justify-between flex-grow">
                  <div>
                    <h3
                      className="text-[#e2e2e2] uppercase tracking-widest mb-1"
                      style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", fontWeight: 600 }}
                    >
                      Alpha Unit
                    </h3>
                    <p className="text-[#e2e2e2]/60 text-[16px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Variant: Electric Pink</p>
                    <p className="text-[#e2e2e2]/60 text-[16px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Qty: 1</p>
                  </div>
                  <span
                    className="text-[#e2e2e2] uppercase tracking-widest text-right"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "14px", fontWeight: 600 }}
                  >
                    ₹2,499
                  </span>
                </div>
              </div>

              {/* Totals */}
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex justify-between text-[#e2e2e2]/70 text-[16px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#e2e2e2]/70 text-[16px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? "Free" : `₹${shippingCost}`}</span>
                </div>
                <div
                  className="flex justify-between text-[#FF1744] mt-4 pt-4 border-t border-[#222222]"
                  style={{ fontFamily: "Syne, sans-serif", fontSize: "24px", fontWeight: 700 }}
                >
                  <span className="uppercase">Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={handleContinue}
                disabled={loading}
                className="w-full bg-[#FF1744] hover:bg-[#ff4066] text-[#000000] text-[14px] font-semibold uppercase tracking-widest py-5 px-8 flex justify-center items-center gap-2 transition-colors duration-300 mb-6 group disabled:opacity-70"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  <>
                    Continue to Payment
                    <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </>
                )}
              </button>

              {/* Trust Badges */}
              <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-[12px] font-bold uppercase tracking-widest text-[#e2e2e2]/40" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>lock</span>
                  <span>SSL Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>package</span>
                  <span>Easy Returns</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>eco</span>
                  <span>Eco-Friendly</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-16 px-5 md:px-20 flex flex-col md:flex-row justify-between items-center gap-4 bg-[#0e0e0e] border-t border-[#222222]">
        <div
          className="text-[#e2e2e2] uppercase"
          style={{ fontFamily: "Syne, sans-serif", fontSize: "24px", fontWeight: 700 }}
        >
          MY BRAND
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-[12px] font-bold uppercase tracking-widest text-[#454747]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
          {["Secure Checkout", "Privacy Policy", "Terms of Service", "Shipping Info"].map((item) => (
            <a key={item} href="#" className="hover:text-[#ffb3b3] transition-colors duration-200">{item}</a>
          ))}
        </div>
        <div className="text-[12px] font-bold uppercase tracking-widest text-[#454747]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
          © 2024 MY BRAND. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}