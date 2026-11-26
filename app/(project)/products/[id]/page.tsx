import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Hero from '@/app/components/project/Hero';
import { 
  ArrowLeft, 
  ShoppingCart, 
  Zap, 
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Sparkles,
  CheckCircle2,
  Share2
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
}

const FALLBACK_PRODUCTS: Record<string, Product> = {
  '1': {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop in the padded sleeve. Built with robust G-1000 HeavyDuty Eco fabric.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    rating: { rate: 3.9, count: 120 }
  },
  '2': {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    description: "Slim-fitting style, contrast raglan long sleeve, lightweight & soft fabric for breathable and comfortable wearing.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
    rating: { rate: 4.1, count: 259 }
  },
  '3': {
    id: 3,
    title: "Mens Cotton Lightweight Jacket",
    price: 55.99,
    description: "Great outerwear jacket for versatile weather, hiking, camping, and daily travel.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
    rating: { rate: 4.7, count: 500 }
  },
  '4': {
    id: 4,
    title: "WD 2TB Elements Portable External Hard Drive",
    price: 64.0,
    description: "USB 3.0 and USB 2.0 Compatibility, high-speed data transfers, and durable external housing.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg",
    rating: { rate: 3.3, count: 203 }
  },
  '5': {
    id: 5,
    title: "SanDisk SSD PLUS 1TB Internal Solid State Drive",
    price: 109.0,
    description: "High-performance storage upgrade for rapid bootup, app execution, and responsive workflows.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg",
    rating: { rate: 2.9, count: 470 }
  },
  '6': {
    id: 6,
    title: "John Hardy Naga Silver Dragon Station Bracelet",
    price: 695.0,
    description: "Mythical water dragon sculpted with refined sterling silver and artisanal detailing.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
    rating: { rate: 4.6, count: 400 }
  }
};

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
      next: { revalidate: 3600 }
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn(`Falling back for product id ${id}:`, err);
  }
  return FALLBACK_PRODUCTS[id] || null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: 'Product Details | Store Showcase',
      description: 'Explore our curated product showcase.'
    };
  }

  return {
    title: `${product.title} | Store Showcase`,
    description: product.description.slice(0, 160)
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <div className="min-h-screen text-zinc-100 font-sans pb-20">
        <Hero 
          title="Product Not Found" 
          subTitle="STORE DIRECTORY" 
          gradientColor={{ backgroundImage: 'linear-gradient(to right, #ef4444, #f87171)' }}
        />
        <div className="py-20 text-center max-w-xl mx-auto px-4">
          <p className="text-zinc-400 mb-6 font-mono text-sm">The requested item could not be retrieved from the catalog.</p>
          <Link 
            href="/products" 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-zinc-100 font-sans pb-20 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Hero 
        title={product.title} 
        subTitle={`CATEGORY // ${product.category.toUpperCase()}`} 
        gradientColor={{ backgroundImage: 'linear-gradient(to right, #10b981, #06b6d4)' }}
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-8">
          <Link 
            href="/products" 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/10 text-xs font-mono transition-all group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform text-emerald-400" />
            <span>Back to Inventory</span>
          </Link>

          <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
            ITEM_ID: #{product.id.toString().padStart(4, '0')}
          </span>
        </div>

        {/* Product Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Product Image Frame */}
          <div className="lg:col-span-5 bg-zinc-900/60 p-6 sm:p-10 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl flex justify-center items-center h-[380px] sm:h-[450px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent pointer-events-none" />
            <div className="w-full h-full relative p-4 flex items-center justify-center">
              <Image 
                className="object-contain transition-transform duration-500 group-hover:scale-105" 
                src={product.image} 
                alt={product.title} 
                fill 
                unoptimized 
                priority
              />
            </div>
          </div>

          {/* Right Column: Details Pane */}
          <div className="lg:col-span-7 bg-zinc-900/50 border border-white/10 p-6 sm:p-8 rounded-3xl backdrop-blur-xl shadow-2xl space-y-6">
            <div className="flex flex-wrap gap-2.5 items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full font-semibold">
                {product.category}
              </span>

              {product.rating && (
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-zinc-950/80 px-3 py-1 rounded-full border border-white/10">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-amber-300 font-bold">{product.rating.rate}</span>
                  <span className="text-zinc-500">({product.rating.count} reviews)</span>
                </div>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight">
              {product.title}
            </h1>

            {/* Price Header */}
            <div className="flex items-baseline gap-3 pb-2 border-b border-white/10">
              <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 font-mono">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xs font-mono text-emerald-400/90 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                IN STOCK
              </span>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-zinc-400 font-mono text-xs uppercase tracking-widest">
                Overview & Specifications
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2.5 py-4 border-y border-white/10 text-[11px] font-mono text-zinc-400">
              <div className="flex flex-col items-center sm:flex-row sm:gap-2 text-center sm:text-left p-2 rounded-xl bg-zinc-950/50 border border-white/5">
                <Truck className="w-4 h-4 text-emerald-400 shrink-0 mb-1 sm:mb-0" />
                <span className="leading-tight">Free Express Shipping</span>
              </div>
              <div className="flex flex-col items-center sm:flex-row sm:gap-2 text-center sm:text-left p-2 rounded-xl bg-zinc-950/50 border border-white/5">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mb-1 sm:mb-0" />
                <span className="leading-tight">2-Year Protection</span>
              </div>
              <div className="flex flex-col items-center sm:flex-row sm:gap-2 text-center sm:text-left p-2 rounded-xl bg-zinc-950/50 border border-white/5">
                <RotateCcw className="w-4 h-4 text-cyan-400 shrink-0 mb-1 sm:mb-0" />
                <span className="leading-tight">30-Day Guarantee</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button 
                type="button"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button 
                type="button"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white border border-white/15 hover:border-emerald-500/40 font-semibold text-sm transition-all cursor-pointer"
              >
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>Instant Checkout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
