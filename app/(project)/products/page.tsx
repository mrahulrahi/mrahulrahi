'use client'

import { useEffect, useState, useMemo } from "react";
import Link from 'next/link';
import Image from 'next/image';
import Hero from "@/app/components/project/Hero";
import { Star, ShoppingBag, ArrowUpRight, Search, Sparkles, BookOpen, Terminal, Layers } from 'lucide-react';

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

const FALLBACK_PRODUCTS: Product[] = [
    {
        id: 1,
        title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
        price: 109.95,
        description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop in the padded sleeve.",
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
        rating: { rate: 3.9, count: 120 }
    },
    {
        id: 2,
        title: "Mens Casual Premium Slim Fit T-Shirts",
        price: 22.3,
        description: "Slim-fitting style, contrast raglan long sleeve, lightweight & soft fabric for comfortable wearing.",
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
        rating: { rate: 4.1, count: 259 }
    },
    {
        id: 3,
        title: "Mens Cotton Lightweight Jacket",
        price: 55.99,
        description: "Great outerwear jacket for versatile weather, hiking, camping, and daily travel.",
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
        rating: { rate: 4.7, count: 500 }
    },
    {
        id: 4,
        title: "WD 2TB Elements Portable External Hard Drive",
        price: 64.0,
        description: "USB 3.0 and USB 2.0 Compatibility, high-speed data transfers, and durable external housing.",
        category: "electronics",
        image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg",
        rating: { rate: 3.3, count: 203 }
    },
    {
        id: 5,
        title: "SanDisk SSD PLUS 1TB Internal Solid State Drive",
        price: 109.0,
        description: "High-performance storage upgrade for rapid bootup, app execution, and responsive workflows.",
        category: "electronics",
        image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg",
        rating: { rate: 2.9, count: 470 }
    },
    {
        id: 6,
        title: "John Hardy Naga Silver Dragon Station Bracelet",
        price: 695.0,
        description: "Mythical water dragon sculpted with refined sterling silver and artisanal detailing.",
        category: "jewelery",
        image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
        rating: { rate: 4.6, count: 400 }
    }
];

export default function ProductsPage() {
    const navCards = [
        {
            title: 'Technical Blog',
            desc: 'Developer tutorials & architecture writeups',
            href: '/blog',
            icon: <BookOpen className="w-5 h-5 text-emerald-400" />
        },
        {
            title: 'Code Academy',
            desc: 'Interactive sorting & hook playgrounds',
            href: '/code-blocks',
            icon: <Terminal className="w-5 h-5 text-teal-400" />
        },
        {
            title: 'UI Sandbox',
            desc: '33+ Modular React component widgets',
            href: '/workspace/ui-sandbox',
            icon: <Layers className="w-5 h-5 text-cyan-400" />
        },
    ];

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    useEffect(() => {
        let isMounted = true;
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const res = await fetch('https://fakestoreapi.com/products');
                if (!res.ok) throw new Error('Network error');
                const productsData = await res.json();
                if (isMounted && Array.isArray(productsData) && productsData.length > 0) {
                    setProducts(productsData);
                }
            } catch (err) {
                console.warn('Using fallback products data:', err);
                if (isMounted) {
                    setProducts(FALLBACK_PRODUCTS);
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };
        fetchProducts();
        return () => {
            isMounted = false;
        };
    }, []);

    // Unique categories
    const categories = useMemo(() => {
        const unique = Array.from(new Set(products.map(p => p.category))).filter(Boolean);
        return ['all', ...unique];
    }, [products]);

    // Filtered products based on search and category
    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchesCategory = selectedCategory === 'all' || p.category.toLowerCase() === selectedCategory.toLowerCase();
            const matchesSearch =
                p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.category.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [products, selectedCategory, searchQuery]);

    return (
        <div className="min-h-screen text-zinc-100 font-sans pb-16 selection:bg-emerald-500/30 selection:text-emerald-200">
            {/* Hero Section */}
            <Hero
                bgImg="https://picsum.photos/1920/1000"
                title="Curated Products Catalog"
                subTitle="ECOMMERCE SHOWCASE"
                content="Explore a responsive full-stack store interface featuring live product catalogs, dynamic category filtering, and micro-interactions."
            />

            {/* Quick Navigation Cards */}
            <div className="py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                        {navCards.map((card, index) => (
                            <Link
                                key={index}
                                href={card.href}
                                className="group p-5 bg-zinc-900/60 border border-white/10 hover:border-emerald-500/40 rounded-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-emerald-500/5 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3.5">
                                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-white/5 group-hover:scale-105 transition-transform">
                                        {card.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                                            {card.title}
                                        </h3>
                                        <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                                            {card.desc}
                                        </p>
                                    </div>
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Products Main Section */}
            <div className="pb-16" id="products">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    {/* Header, Search & Filter Controls */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900/60 border border-white/10 p-5 rounded-2xl backdrop-blur-xl">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Digital Showcase</span>
                            </div>
                            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                                Featured Inventory
                            </h2>
                        </div>

                        {/* Search Bar */}
                        <div className="relative w-full md:w-72">
                            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 rounded-xl bg-zinc-950/80 border border-white/10 text-zinc-200 placeholder-zinc-500 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 text-xs sm:text-sm transition-all"
                            />
                        </div>
                    </div>

                    {/* Category Tabs */}
                    {categories.length > 1 && (
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider capitalize whitespace-nowrap transition-all cursor-pointer ${
                                        selectedCategory === cat
                                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]'
                                            : 'bg-zinc-900/40 text-zinc-400 hover:text-white border border-white/5 hover:border-white/10'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Products Grid */}
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="h-96 rounded-2xl bg-zinc-900/40 border border-white/5 p-5 animate-pulse flex flex-col justify-between"
                                >
                                    <div className="w-full h-48 bg-zinc-800/50 rounded-xl" />
                                    <div className="space-y-2 mt-4">
                                        <div className="h-4 bg-zinc-800/50 rounded w-1/3" />
                                        <div className="h-5 bg-zinc-800/50 rounded w-3/4" />
                                        <div className="h-3 bg-zinc-800/50 rounded w-full" />
                                    </div>
                                    <div className="h-8 bg-zinc-800/50 rounded-lg w-full mt-4" />
                                </div>
                            ))}
                        </div>
                    ) : filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <div className="w-full" key={product.id}>
                                    <Link
                                        className="group flex flex-col h-full bg-zinc-900/50 hover:bg-zinc-800/50 border border-white/10 hover:border-emerald-500/40 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 shadow-xl hover:shadow-emerald-500/5 overflow-hidden backdrop-blur-xl relative"
                                        href={`/products/${product.id}`}
                                    >
                                        {/* Product Image Frame */}
                                        <div className="relative w-full h-52 mb-4 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center p-4">
                                            <Image
                                                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                                src={product.image}
                                                alt={product.title}
                                                fill
                                                unoptimized
                                            />
                                            {product.rating && (
                                                <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-zinc-950/80 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/10 text-[10px] font-mono text-amber-400">
                                                    <Star className="w-3 h-3 fill-amber-400" />
                                                    <span>{product.rating.rate}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Product Details */}
                                        <div className="flex flex-col grow">
                                            <div className="flex items-center justify-between gap-2 mb-3">
                                                <span className="text-[10px] font-mono font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 capitalize truncate max-w-[140px]">
                                                    {product.category}
                                                </span>
                                                <span className="text-sm font-mono font-bold text-white">
                                                    ${product.price.toFixed(2)}
                                                </span>
                                            </div>

                                            <div className="mt-auto">
                                                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                                                    {product.title}
                                                </h3>
                                                <p className="text-xs text-zinc-400 line-clamp-2 mt-2 mb-4 leading-relaxed">
                                                    {product.description}
                                                </p>

                                                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400 group-hover:text-emerald-400 transition-colors">
                                                    <span>View Product Details</span>
                                                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-zinc-900/40 border border-white/10 rounded-2xl p-10">
                            <ShoppingBag className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                            <h3 className="text-base font-bold text-zinc-200">No matching products found</h3>
                            <p className="text-xs text-zinc-500 mt-1">Try refining your search keyword or clearing the category filter.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
