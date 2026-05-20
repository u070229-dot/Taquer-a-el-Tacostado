/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product, CartItem, CartCustomization, Order, OrderItem } from '../types';
import { ShoppingBasket, Flame, Plus, Minus, Check, Clock, X, Phone, User, Store, Tag, HelpCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ClientViewProps {
  products: Product[];
  onPlaceOrder: (order: Order) => void;
  activeOrders: Order[];
}

export default function ClientView({ products, onPlaceOrder, activeOrders }: ClientViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null);
  
  // Customization state
  const [customization, setCustomization] = useState<CartCustomization>({
    noOnion: false,
    noCilantro: false,
    withPineapple: true,
    extraCheese: false,
    notes: ''
  });
  const [customizationQty, setCustomizationQty] = useState<number>(1);

  // Checkout modal states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [serviceType, setServiceType] = useState<'local' | 'llevar'>('local');
  const [tableNumber, setTableNumber] = useState('Mesa 1');
  const [cookingNotes, setCookingNotes] = useState('');

  // Client order history tracking
  const [placedOrderIds, setPlacedOrderIds] = useState<string[]>([]);
  const [successOrder, setSuccessOrder] = useState<Order | null>(null);

  const categories = [
    { id: 'todos', label: 'Todo el Menú', icon: '🌮' },
    { id: 'tacos', label: 'Tacos Genuinos', icon: '🌮' },
    { id: 'quesadillas', label: 'Quesadillas', icon: '🧀' },
    { id: 'bebidas', label: 'Bebidas Heladas', icon: '🥤' },
    { id: 'extras', label: 'Especialidades / Extras', icon: '🔥' }
  ];

  const filteredProducts = products.filter(p => {
    if (selectedCategory === 'todos') return p.isAvailable;
    return p.category === selectedCategory && p.isAvailable;
  });

  const handleOpenCustomization = (product: Product) => {
    setCustomizingProduct(product);
    setCustomization({
      noOnion: false,
      noCilantro: false,
      withPineapple: product.name.toLowerCase().includes('pastor'),
      extraCheese: false,
      notes: ''
    });
    setCustomizationQty(1);
  };

  const handleAddToCart = () => {
    if (!customizingProduct) return;

    // Create unique key based on customizations
    const customKey = [
      customizingProduct.id,
      customization.noOnion ? 'noOnion' : 'onion',
      customization.noCilantro ? 'noCilantro' : 'cilantro',
      customization.withPineapple ? 'pineapple' : 'noPineapple',
      customization.extraCheese ? 'cheese' : 'noCheese',
      customization.notes?.trim() || ''
    ].join('-');

    const existingIndex = cart.findIndex(item => item.id === customKey);

    // Calculate final unit price
    let finalUnitPrice = customizingProduct.price;
    if (customization.extraCheese) {
      finalUnitPrice += 15.0; // 15 pesos extras for cheese
    }

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += customizationQty;
      setCart(updatedCart);
    } else {
      const newProductCopy = { ...customizingProduct, price: finalUnitPrice };
      setCart([
        ...cart,
        {
          id: customKey,
          product: newProductCopy,
          quantity: customizationQty,
          customization: { ...customization }
        }
      ]);
    }

    setCustomizingProduct(null);
  };

  const updateCartQty = (id: string, delta: number) => {
    const updated = cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[];
    setCart(updated);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Por favor introduce tu nombre y número de teléfono.');
      return;
    }

    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const orderItems: OrderItem[] = cart.map(item => {
      const custParts: string[] = [];
      if (item.customization.noOnion) custParts.push('Sin cebolla');
      if (item.customization.noCilantro) custParts.push('Sin cilantro');
      if (item.customization.withPineapple === false && item.product.name.toLowerCase().includes('pastor')) {
        custParts.push('Sin piña');
      }
      if (item.customization.extraCheese) custParts.push('Extra queso escarchado (+15)');
      if (item.customization.notes?.trim()) custParts.push(`"${item.customization.notes}"`);

      return {
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        category: item.product.category,
        customizationSummary: custParts.length > 0 ? custParts.join(', ') : 'Con todo'
      };
    });

    const newOrder: Order = {
      id: orderId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      serviceType,
      tableNumber: serviceType === 'local' ? tableNumber : undefined,
      notes: cookingNotes.trim() || undefined,
      items: orderItems,
      total: getCartTotal(),
      status: 'pendiente',
      createdAt: new Date().toISOString()
    };

    onPlaceOrder(newOrder);
    setPlacedOrderIds([...placedOrderIds, orderId]);
    setSuccessOrder(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
    
    // Clear checkout form
    setCustomerName('');
    setCustomerPhone('');
    setCookingNotes('');
  };

  // Filter client's placed orders from the live global active state to see real-time updates
  const clientActiveOrders = activeOrders.filter(o => placedOrderIds.includes(o.id));

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pendiente': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'preparando': return 'bg-orange-100 text-orange-850 border-orange-300 animate-pulse';
      case 'listo': return 'bg-emerald-100 text-emerald-800 border-emerald-300 ring-2 ring-emerald-400';
      case 'entregado': return 'bg-slate-100 text-slate-700 border-slate-300';
      case 'cancelado': return 'bg-rose-100 text-rose-800 border-rose-300';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pendiente': return 'Recibido (En Fila)';
      case 'preparando': return '¡En la Plancha / Trompo!';
      case 'listo': return '¡Listo para retirar!';
      case 'entregado': return 'Entregado y disfrutando';
      case 'cancelado': return 'Cancelado';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Banner & Promos */}
      <div className="col-span-12 rounded-3xl overflow-hidden shadow-xl border border-orange-150 relative bg-stone-900 text-white min-h-[220px] md:min-h-[300px] flex flex-col justify-end p-6 md:p-8">
        <img 
          src="/src/assets/images/hero_tacos_1779294204489.png" 
          alt="Taquería el Tacostado Banner" 
          className="absolute inset-0 w-full h-full object-cover opacity-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        <div className="relative z-10 max-w-xl">
          <span className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold uppercase tracking-wider text-xs px-3 py-1 rounded-full shadow-md">
            🔥 Especiales de Trompo al Carbón
          </span>
          <h1 id="taqueria_titulo_hero" className="font-sans text-3xl md:text-5xl font-black mt-3 tracking-tight text-white drop-shadow-sm">
            Taquería el Tacostado
          </h1>
          <p className="text-stone-200 mt-2 text-sm md:text-base leading-relaxed font-sans drop-shadow-md">
            ¡Sabor norteño y sazón casero! Tacos calientitos al pastor, gringas monumentales y quesadillas doradas al punto exacto.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-amber-200 font-mono">
            <span>🕒 Abierto 12:00 PM - 2:00 AM</span>
            <span>•</span>
            <span>📍 Av. de la Tortilla 115, Col. El Trompo</span>
          </div>
        </div>
      </div>

      {/* TRACKING AND CURRENT CLIENT ORDERS (Shows up top if client has active orders) */}
      {clientActiveOrders.length > 0 && (
        <div className="col-span-12 bg-white rounded-2xl p-6 border-l-4 border-emerald-500 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <h3 className="font-sans font-bold text-lg text-stone-900">Seguimiento de tu pedido en Vivo</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clientActiveOrders.map(order => (
              <motion.div 
                layout 
                key={order.id} 
                className="bg-stone-50 border border-stone-200 p-4 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-mono text-stone-800 font-bold text-sm bg-stone-200 px-2 py-0.5 rounded">
                      {order.id}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 font-mono">Para: {order.customerName} | {order.serviceType === 'local' ? `Mesa: ${order.tableNumber}` : 'Para llevar'}</p>
                  
                  <div className="mt-2 space-y-1 py-2 border-y border-stone-100">
                    {order.items.map((it, idx) => (
                      <p key={idx} className="text-xs text-stone-700 flex justify-between">
                        <span>{it.quantity}x {it.name} <span className="text-stone-400 text-[10px] block pl-2">({it.customizationSummary})</span></span>
                        <span className="font-mono">${(it.price * it.quantity).toFixed(2)}</span>
                      </p>
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex justify-between items-center pt-2">
                  <span className="text-xs text-stone-500">Total pagado:</span>
                  <span className="font-sans font-black text-rose-600">${order.total.toFixed(2)} MXN</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Main menu content */}
      <div className="col-span-12 lg:col-span-8 space-y-6">
        {/* Category switcher */}
        <div className="flex overflow-x-auto pb-2 scrollbar-none gap-2 -mx-1 px-1">
          {categories.map((cat) => (
            <button
              id={`cat-btn-${cat.id}`}
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shrink-0 select-none ${
                selectedCategory === cat.id
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30 font-bold'
                  : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredProducts.map((product) => (
            <div 
              id={`prod-card-${product.id}`}
              key={product.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-stone-200 flex flex-col justify-between"
            >
              <div className="relative h-44 w-full bg-stone-100">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 right-3 bg-stone-900/95 text-yellow-400 font-mono font-bold text-sm px-2.5 py-1 rounded-full shadow-md">
                  ${product.price.toFixed(2)}
                </span>
                <span className="absolute bottom-3 left-3 bg-stone-900/80 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md backdrop-blur-xs uppercase tracking-wider">
                  {product.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans font-bold text-lg text-stone-900 tracking-tight">
                    {product.name}
                  </h3>
                  <p className="text-stone-500 text-xs mt-1.5 leading-relaxed">
                    {product.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-[11px] text-stone-400 uppercase font-mono tracking-wider">Listo al instante</span>
                  <button
                    id={`add-btn-${product.id}`}
                    onClick={() => handleOpenCustomization(product)}
                    className="flex items-center gap-1 text-xs bg-orange-50 hover:bg-orange-100 hover:text-orange-700 text-orange-600 font-bold py-2 px-3.5 rounded-xl transition duration-200 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Agregar</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <div className="col-span-2 py-12 text-center bg-stone-50 border border-dashed rounded-2xl">
              <AlertCircle className="w-8 h-8 text-stone-400 mx-auto" />
              <p className="text-stone-500 font-semibold mt-2">No hay productos disponibles por ahora</p>
            </div>
          )}
        </div>
      </div>

      {/* Cart & Summary Panel */}
      <div className="col-span-12 lg:col-span-4 lg:sticky lg:top-4 bg-white rounded-2xl p-5 border border-stone-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <ShoppingBasket className="w-5 h-5 text-orange-600" />
            <h2 className="font-sans font-black text-lg text-stone-900">Tu Orden</h2>
          </div>
          <span className="bg-orange-100 text-orange-850 font-bold px-2 py-0.5 rounded-full text-xs">
            {cart.reduce((sum, item) => sum + item.quantity, 0)} items
          </span>
        </div>

        {cart.length === 0 ? (
          <div className="py-12 text-center text-stone-400 space-y-2">
            <Flame className="w-12 h-12 text-stone-300 mx-auto animate-bounce" />
            <p className="text-sm font-semibold text-stone-500">¿Qué te vas a empacar hoy?</p>
            <p className="text-xs text-stone-400 max-w-xs mx-auto">Selecciona tus tacos o quesadillas favoritos y personalízalos como más te gusten.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Cart list scrollable */}
            <div className="max-h-[350px] overflow-y-auto pr-1 space-y-3 scrollbar-thin">
              {cart.map((item) => (
                <div key={item.id} className="bg-stone-50 p-3 rounded-xl border border-stone-150 flex justify-between gap-2">
                  <div className="space-y-1 flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-sans font-bold text-sm text-stone-950 pr-2">{item.product.name}</h4>
                      <span className="font-mono text-semibold text-xs text-rose-600 shrink-0 font-bold">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    {/* Render specs */}
                    <div className="flex flex-wrap gap-1">
                      {item.customization.noOnion && (
                        <span className="bg-red-50 text-red-700 text-[9px] px-1.5 py-0.5 rounded font-medium border border-red-200">Sin Cebolla</span>
                      )}
                      {item.customization.noCilantro && (
                        <span className="bg-red-50 text-red-700 text-[9px] px-1.5 py-0.5 rounded font-medium border border-red-200">Sin Cilantro</span>
                      )}
                      {item.product.name.toLowerCase().includes('pastor') && !item.customization.withPineapple && (
                        <span className="bg-red-50 text-red-700 text-[9px] px-1.5 py-0.5 rounded font-medium border border-red-200">Sin Piña</span>
                      )}
                      {item.customization.extraCheese && (
                        <span className="bg-yellow-50 text-yellow-800 text-[9px] px-1.5 py-0.5 rounded font-medium border border-yellow-200">Extra Queso</span>
                      )}
                      {item.customization.notes && (
                        <span className="bg-stone-200 text-stone-700 text-[9px] px-1.5 py-0.5 rounded italic block truncate max-w-[200px]">
                          "{item.customization.notes}"
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Actions Qty */}
                  <div className="flex flex-col items-center justify-between shrink-0 pl-1 border-l border-stone-200">
                    <button
                      onClick={() => updateCartQty(item.id, 1)}
                      className="text-stone-500 hover:text-orange-600 hover:bg-stone-200 p-0.5 rounded transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono font-bold text-xs text-stone-800">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQty(item.id, -1)}
                      className="text-stone-500 hover:text-rose-600 hover:bg-stone-200 p-0.5 rounded transition cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Sums */}
            <div className="pt-3 border-t border-stone-200 space-y-2">
              <div className="flex justify-between text-xs text-stone-500">
                <span>Subtotal</span>
                <span>${getCartTotal().toFixed(2)} MXN</span>
              </div>
              <div className="flex justify-between text-xs text-stone-500">
                <span>Salsas y Limones</span>
                <span className="text-emerald-600 uppercase font-mono font-bold text-[10px]">¡Gratis de la barra!</span>
              </div>
              <div className="flex justify-between items-center text-sm font-sans font-black text-stone-900 pt-1 border-t border-stone-100">
                <span>Total Estimado</span>
                <span className="text-xl text-rose-600">${getCartTotal().toFixed(2)} MXN</span>
              </div>
            </div>

            <button
              id="checkout_peticion_boton"
              onClick={() => setIsCheckoutOpen(true)}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-sans text-sm font-bold py-3 px-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer text-center block"
            >
              Completar Datos del Pedido
            </button>
          </div>
        )}
      </div>

      {/* POPUP MODAL: CUSTOMIZATION DIALOG */}
      <AnimatePresence>
        {customizingProduct && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-stone-100 flex flex-col"
            >
              <div className="relative h-44 bg-stone-100 shrink-0">
                <img 
                  src={customizingProduct.imageUrl} 
                  alt={customizingProduct.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setCustomizingProduct(null)}
                  className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full backdrop-blur-md transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-3 bg-stone-950/90 text-white text-sm font-bold font-mono px-3 py-1 rounded">
                  ${customizingProduct.price.toFixed(2)} MXN
                </div>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
                <div>
                  <h3 className="font-sans font-black text-xl text-stone-900">{customizingProduct.name}</h3>
                  <p className="text-xs text-stone-500 leading-relaxed mt-1">{customizingProduct.description}</p>
                </div>

                {/* Conditionally show customizations for foods */}
                {customizingProduct.category !== 'bebidas' && (
                  <div className="space-y-3 py-3 border-y border-stone-100">
                    <h4 className="font-sans font-bold text-xs text-stone-700 tracking-wider uppercase">Preparación personalizada:</h4>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <label className="flex items-center gap-2 p-2.5 rounded-xl border border-stone-200 bg-stone-50 cursor-pointer hover:bg-stone-100 select-none text-xs">
                        <input
                          type="checkbox"
                          checked={customization.noOnion}
                          onChange={(e) => setCustomization({ ...customization, noOnion: e.target.checked })}
                          className="w-4 h-4 text-orange-600 focus:ring-orange-500 border-stone-300 rounded"
                        />
                        <span>Sin Cebolla 🧅</span>
                      </label>

                      <label className="flex items-center gap-2 p-2.5 rounded-xl border border-stone-200 bg-stone-50 cursor-pointer hover:bg-stone-100 select-none text-xs">
                        <input
                          type="checkbox"
                          checked={customization.noCilantro}
                          onChange={(e) => setCustomization({ ...customization, noCilantro: e.target.checked })}
                          className="w-4 h-4 text-orange-600 focus:ring-orange-500 border-stone-300 rounded"
                        />
                        <span>Sin Cilantro 🌿</span>
                      </label>
                      
                      {customizingProduct.name.toLowerCase().includes('pastor') && (
                        <label className="col-span-2 flex items-center gap-2 p-2.5 rounded-xl border border-stone-200 bg-stone-50 cursor-pointer hover:bg-teal-50 hover:border-teal-300 select-none text-xs">
                          <input
                            type="checkbox"
                            checked={customization.withPineapple}
                            onChange={(e) => setCustomization({ ...customization, withPineapple: e.target.checked })}
                            className="w-4 h-4 text-orange-600 focus:ring-orange-500 border-stone-300 rounded"
                          />
                          <span>¡Con Piña! 🍍 (Recomendado)</span>
                        </label>
                      )}

                      <label className="col-span-2 flex items-center justify-between p-2.5 rounded-xl border border-amber-200 bg-amber-50 cursor-pointer hover:bg-amber-100 select-none text-xs">
                        <span className="flex items-center gap-2 font-semibold">
                          <input
                            type="checkbox"
                            checked={customization.extraCheese}
                            onChange={(e) => setCustomization({ ...customization, extraCheese: e.target.checked })}
                            className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-amber-300 rounded"
                          />
                          <span>Gratinado con Queso Oaxaca extra 🧀</span>
                        </span>
                        <span className="font-mono text-stone-600 font-bold">+$15.00</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Notes/Specifications */}
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-stone-700">Instrucciones Especiales:</span>
                  <input
                    type="text"
                    value={customization.notes}
                    onChange={(e) => setCustomization({ ...customization, notes: e.target.value })}
                    placeholder="Eje: Bien dorado, doble piña, etc..."
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                  <div className="space-y-1">
                    <span className="text-xs text-stone-500 block">Cantidad:</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setCustomizationQty(Math.max(1, customizationQty - 1))}
                        className="bg-stone-100 text-stone-800 p-1 rounded hover:bg-stone-200 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono font-bold text-sm text-stone-800">{customizationQty}</span>
                      <button
                        onClick={() => setCustomizationQty(customizationQty + 1)}
                        className="bg-stone-100 text-stone-800 p-1 rounded hover:bg-stone-200 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-stone-400 block font-mono">Precio Final</span>
                    <span className="font-sans font-black text-rose-600 text-lg">
                      ${((customizingProduct.price + (customization.extraCheese ? 15.0 : 0)) * customizationQty).toFixed(2)} MXN
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setCustomizingProduct(null)}
                    className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-2.5 rounded-xl text-xs cursor-pointer transition"
                  >
                    Regresar
                  </button>
                  <button
                    id="add_to_cart_confirm"
                    onClick={handleAddToCart}
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer shadow-md shadow-orange-600/10 transition"
                  >
                    Agregar al Taco-Carrito
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* POPUP MODAL: CHECKOUT FORM */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-stone-100 p-6 space-y-4"
            >
              <div className="flex justify-between items-center pb-3 border-b border-stone-100">
                <h3 className="font-sans font-black text-lg text-stone-900">Finalizar mi Comanda</h3>
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="text-stone-400 hover:text-stone-600 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleConfirmOrder} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-stone-500" />
                    <span>Tu Nombre o Apodo:</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Eje: Juan Perez"
                    className="w-full p-2.5 text-xs rounded-xl border border-stone-300 focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-stone-500" />
                    <span>Número Celular (10 dígitos):</span>
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Eje: 5512345678"
                    className="w-full p-2.5 text-xs rounded-xl border border-stone-300 focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-stone-700 flex items-center gap-1.5">
                    <Store className="w-3.5 h-3.5 text-stone-500" />
                    <span>Tipo de Servicio:</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setServiceType('local')}
                      className={`py-2 px-3 rounded-xl border text-center transition font-semibold cursor-pointer ${
                        serviceType === 'local'
                          ? 'bg-rose-50 border-rose-350 text-rose-700 font-bold'
                          : 'bg-stone-50 border-stone-200 text-stone-600'
                      }`}
                    >
                      Comer Aquí 🍽️
                    </button>
                    <button
                      type="button"
                      onClick={() => setServiceType('llevar')}
                      className={`py-2 px-3 rounded-xl border text-center transition font-semibold cursor-pointer ${
                        serviceType === 'llevar'
                          ? 'bg-orange-50 border-orange-355 text-orange-700 font-bold'
                          : 'bg-stone-50 border-stone-200 text-stone-600'
                      }`}
                    >
                      Para Llevar 🛍️
                    </button>
                  </div>
                </div>

                {serviceType === 'local' && (
                  <div className="space-y-1">
                    <label className="font-semibold text-stone-700">Asigna tu número de Mesa o Barra:</label>
                    <select
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border border-stone-300 bg-white cursor-pointer"
                    >
                      <option value="Mesa 1">Mesa 1</option>
                      <option value="Mesa 2">Mesa 2</option>
                      <option value="Mesa 3">Mesa 3</option>
                      <option value="Mesa 4">Mesa 4</option>
                      <option value="Mesa 5">Mesa 5</option>
                      <option value="Barra 1">Barra 1</option>
                      <option value="Barra 2">Barra 2</option>
                    </select>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="font-semibold text-stone-700">Indicaciones para caja/despacho (Opcional):</label>
                  <textarea
                    rows={2}
                    value={cookingNotes}
                    onChange={(e) => setCookingNotes(e.target.value)}
                    placeholder="Doble de cada salsa, pagaré con tarjeta bancaria, etc..."
                    className="w-full p-2 rounded-xl border border-stone-300 resize-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-stone-900 font-black">
                  <span>Pagar en Caja / Mesa:</span>
                  <span className="text-rose-600 font-bold text-base font-mono">${getCartTotal().toFixed(2)} MXN</span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCheckoutOpen(false)}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-700 py-3 rounded-xl font-bold transition text-xs cursor-pointer"
                  >
                    Atrás
                  </button>
                  <button
                    id="submit_order_and_process"
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold shadow-md shadow-emerald-600/10 transition text-xs cursor-pointer"
                  >
                    Confirmar y Lanzar Orden
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* POPUP MODAL: SUCCESS FULL ORDER */}
      <AnimatePresence>
        {successOrder && (
          <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl p-6 text-center space-y-4 border border-emerald-100"
            >
              <div className="w-16 h-16 bg-emerald-100 border-2 border-emerald-300 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              
              <div className="space-y-1">
                <h3 className="font-sans font-black text-xl text-stone-900">¡Pedido Enviado Exitosamente!</h3>
                <p className="text-stone-500 text-xs">Cáete con el antojo, tu orden ya está con los taqueros.</p>
              </div>

              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-2">
                <div className="flex justify-between text-[11px] text-stone-500 font-mono">
                  <span>Código de Comanda:</span>
                  <span className="font-bold text-stone-900 bg-stone-200 px-1.5 py-0.5 rounded">{successOrder.id}</span>
                </div>
                <div className="flex justify-between text-[11px] text-stone-500 font-mono">
                  <span>Cliente:</span>
                  <span className="font-bold text-stone-900">{successOrder.customerName}</span>
                </div>
                <div className="flex justify-between text-[11px] text-stone-500 font-mono">
                  <span>Retiro / Entrega:</span>
                  <span className="font-bold text-stone-900">{successOrder.serviceType === 'local' ? `Mesa: ${successOrder.tableNumber}` : 'Para llevar'}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-stone-900 font-black pt-2 border-t border-stone-150">
                  <span>Pagarás al cajero:</span>
                  <span className="text-rose-600 font-bold">${successOrder.total.toFixed(2)} MXN</span>
                </div>
              </div>

              <button
                onClick={() => setSuccessOrder(null)}
                className="w-full bg-stone-900 hover:bg-stone-850 text-white font-sans text-xs font-bold py-3 px-4 rounded-xl shadow-md transition cursor-pointer"
              >
                Seguir Navegando / Ver Estado
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
