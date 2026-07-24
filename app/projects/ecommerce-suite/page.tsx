"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, CheckCircle2, Server, Terminal, Cpu, Database, CreditCard, Tag, Gift, PackageCheck, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface Item {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
}

interface KafkaLog {
  id: number;
  topic: string;
  payload: string;
  timestamp: string;
}

export default function EcommerceSuitePage() {
  const [cart, setCart] = useState<Item[]>([]);
  const [logs, setLogs] = useState<KafkaLog[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [lastOrderReceipt, setLastOrderReceipt] = useState<{ orderId: number; total: number; count: number } | null>(null);

  const [products, setProducts] = useState<Item[]>([
    { id: 1, name: "Mechanical Gaming Keyboard", price: 120, stock: 12, category: "Peripherals" },
    { id: 2, name: "UltraWide 4K Gaming Monitor", price: 450, stock: 6, category: "Displays" },
    { id: 3, name: "Noise Cancelling Headphones", price: 190, stock: 18, category: "Audio" },
    { id: 4, name: "Wireless Ergonomic Mouse", price: 75, stock: 20, category: "Peripherals" },
  ]);

  const addToCart = (item: Item) => {
    if (item.stock <= 0) return;
    setCart((prev) => [...prev, item]);
    setProducts((prev) => prev.map((p) => (p.id === item.id ? { ...p, stock: p.stock - 1 } : p)));
  };

  const clearCart = () => {
    cart.forEach((item) => {
      setProducts((prev) => prev.map((p) => (p.id === item.id ? { ...p, stock: p.stock + 1 } : p)));
    });
    setCart([]);
    setDiscountPercent(0);
    setCouponApplied(false);
    setCouponCode("");
  };

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === "SAVE20") {
      setDiscountPercent(20);
      setCouponApplied(true);
    } else if (couponCode.toUpperCase() === "HALF50") {
      setDiscountPercent(50);
      setCouponApplied(true);
    } else {
      alert("Invalid Code! Try 'SAVE20'");
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalTotal = subtotal - discountAmount;

  const handleCheckout = () => {
    if (cart.length === 0 || isProcessing) return;
    setIsProcessing(true);
    setLogs([]);
    const orderId = Math.floor(10000 + Math.random() * 90000);

    const steps = [
      { topic: "order.created", payload: `Order #${orderId} created for $${finalTotal}. (${cart.length} item(s))` },
      { topic: "inventory.deduct", payload: `Inventory service updated database. Stock levels decremented.` },
      { topic: "payment.charge", payload: `Payment gateway charged $${finalTotal}. Receipt emailed to buyer.` },
      { topic: "logistics.dispatch", payload: `Order #${orderId} queued for shipping & delivery tracking.` },
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        const time = new Date().toLocaleTimeString();
        setLogs((prev) => [...prev, { id: Date.now() + idx, topic: step.topic, payload: step.payload, timestamp: time }]);
        if (idx === steps.length - 1) {
          setIsProcessing(false);
          setLastOrderReceipt({ orderId, total: finalTotal, count: cart.length });
          setCart([]);
          setDiscountPercent(0);
          setCouponApplied(false);
          setCouponCode("");
        }
      }, (idx + 1) * 600);
    });
  };

  return (
    <div className="w-full min-h-screen bg-black text-sky-100 p-4 sm:p-6 selection:bg-sky-500/30">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <Link href="/">
            <Button variant="outline" className="rounded-xl border-white/20 bg-white/10 text-sky-400 hover:bg-white/20 gap-2 font-bold text-xs h-9">
              <ArrowLeft className="h-4 w-4" /> Portfolio
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Badge className="bg-sky-500/20 text-sky-400 border border-sky-500/30 font-bold text-xs px-2.5 py-1">
              Store Active
            </Badge>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-4xl font-black text-white flex items-center gap-2">
            <Server className="h-7 w-7 text-sky-400 shrink-0" /> E-Commerce Store & Kafka Queue
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl">
            Add items to your cart, apply coupons, and complete checkout to watch live event logs stream.
          </p>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card className="border-white/10 bg-white/5 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Database</span>
            <p className="text-xl font-black text-sky-400">PostgreSQL OK</p>
          </Card>
          <Card className="border-white/10 bg-white/5 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Payment</span>
            <p className="text-xl font-black text-emerald-400">Stripe Ready</p>
          </Card>
          <Card className="border-white/10 bg-white/5 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Broker</span>
            <p className="text-xl font-black text-purple-400">Kafka 3 Partitions</p>
          </Card>
          <Card className="border-white/10 bg-white/5 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Promo Code</span>
            <p className="text-xl font-black text-amber-400">Use 'SAVE20'</p>
          </Card>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Catalog (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <Card className="border-white/15 bg-white/5 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-sky-400 flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" /> Store Products
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {products.map((p) => (
                  <div key={p.id} className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex flex-col justify-between space-y-2">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-sky-400"><Tag className="h-2.5 w-2.5 inline mr-0.5" />{p.category}</span>
                      <p className="text-xs font-bold text-white">{p.name}</p>
                      <p className="text-sm font-black text-emerald-400">${p.price}</p>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-white/10">
                      <span className="text-[11px] text-slate-400">Stock: {p.stock}</span>
                      <Button onClick={() => addToCart(p)} disabled={p.stock <= 0} size="sm" className="rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs h-7 px-2.5">
                        {p.stock > 0 ? "+ Add" : "Sold Out"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Cart ({cart.length} items):</span>
                  <span className="text-xl font-black text-emerald-400">${finalTotal}</span>
                </div>

                <form onSubmit={applyCoupon} className="flex gap-2">
                  <Input
                    placeholder="Coupon (e.g. SAVE20)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="bg-black/60 border-white/20 rounded-xl h-8 text-xs text-white"
                  />
                  <Button type="submit" size="sm" variant="outline" className="rounded-xl border-white/20 text-sky-400 h-8 px-3 text-xs">
                    Apply
                  </Button>
                </form>

                <div className="flex gap-2">
                  <Button onClick={clearCart} variant="outline" size="sm" className="w-1/3 rounded-xl border-white/20 text-slate-300 h-9 text-xs">
                    Clear
                  </Button>
                  <Button onClick={handleCheckout} disabled={cart.length === 0 || isProcessing} size="sm" className="w-2/3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs h-9 gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    {isProcessing ? "Processing..." : "Checkout Order"}
                  </Button>
                </div>
              </div>

              {lastOrderReceipt && (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs">
                  <Receipt className="h-3.5 w-3.5 inline mr-1 text-emerald-400" /> Order #{lastOrderReceipt.orderId} Confirmed (${lastOrderReceipt.total}).
                </div>
              )}
            </Card>
          </div>

          {/* Right Kafka Logs (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="border-white/15 bg-black/90 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-xs font-mono font-bold text-sky-400 flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-emerald-400" /> Kafka Event Log
                  </span>
                  <Badge className="bg-sky-500/20 text-sky-400 border border-sky-500/30 text-[9px]">orders</Badge>
                </div>

                {/* --- FIXED HEIGHT SCROLLABLE KAFKA TERMINAL --- */}
                <div className="max-h-[300px] overflow-y-auto custom-scrollbar space-y-2 font-mono text-[11px] pr-1">
                  {logs.length === 0 && !isProcessing && (
                    <p className="text-slate-600 italic py-6 text-center">Place an order to watch live queue events stream.</p>
                  )}
                  {logs.map((log) => (
                    <div key={log.id} className="p-2.5 rounded-xl bg-slate-900 border border-sky-500/30 space-y-0.5">
                      <div className="flex justify-between text-[9px] text-slate-500">
                        <span className="text-sky-400">[{log.topic}]</span>
                        <span>{log.timestamp}</span>
                      </div>
                      <p className="text-slate-200">{log.payload}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 text-[10px] text-slate-500 font-mono text-center">
                <PackageCheck className="h-3.5 w-3.5 text-emerald-400 inline mr-1" /> Logistics Service Active
              </div>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}