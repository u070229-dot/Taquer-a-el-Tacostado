/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product, Order, OrderStatus } from '../types';
import { Clock, Phone, AlertCircle, ShoppingBag, Eye, CheckCircle2, ChevronRight, RefreshCw, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EmployeeViewProps {
  products: Product[];
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onToggleProductAvailability: (productId: string) => void;
}

export default function EmployeeView({
  products,
  orders,
  onUpdateOrderStatus,
  onToggleProductAvailability
}: EmployeeViewProps) {
  const [activeTab, setActiveTab] = useState<'pendientes' | 'completados' | 'catalogo'>('pendientes');

  // Filter orders
  const pendingOrders = orders.filter(
    o => o.status === 'pendiente' || o.status === 'preparando' || o.status === 'listo'
  );
  
  const completedOrders = orders.filter(
    o => o.status === 'entregado' || o.status === 'cancelado'
  );

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pendiente': return 'border-amber-400 bg-amber-50 text-amber-800';
      case 'preparando': return 'border-orange-400 bg-orange-50 text-orange-950 animate-pulse';
      case 'listo': return 'border-emerald-500 bg-emerald-50 text-emerald-800';
      case 'entregado': return 'border-stone-300 bg-stone-55 text-stone-700';
      case 'cancelado': return 'border-rose-400 bg-rose-50 text-rose-800';
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '--:--';
    }
  };

  return (
    <div className="space-y-6">
      {/* Employee Top Header Bar */}
      <div className="bg-stone-900 text-stone-100 p-5 rounded-3xl border border-stone-850 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-yellow-400 font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-1">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
            </span>
            Consola del Personal / Taqueros & Cajeros
          </span>
          <h2 className="font-sans text-2xl font-black mt-1">Panel de Tareas y Comandas</h2>
        </div>
        
        {/* Nav tabs inside Employee view */}
        <div className="flex bg-stone-800 border border-stone-700 rounded-xl p-1 shrink-0 font-sans text-xs">
          <button
            onClick={() => setActiveTab('pendientes')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              activeTab === 'pendientes'
                ? 'bg-orange-600 text-white shadow-md'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            Comandas por Hacer ({pendingOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('completados')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              activeTab === 'completados'
                ? 'bg-orange-600 text-white shadow-md'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            Historial ({completedOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('catalogo')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              activeTab === 'catalogo'
                ? 'bg-orange-600 text-white shadow-md'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            Disponibilidad de Menú ({products.length})
          </button>
        </div>
      </div>

      {/* ACTIVE / PENDING TICKETS VIEW */}
      {activeTab === 'pendientes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {pendingOrders.map((order) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={order.id}
                className={`bg-white rounded-2xl border-2 ${getStatusColor(order.status)} shadow-sm p-5 flex flex-col justify-between space-y-4`}
              >
                <div>
                  {/* Ticket Header */}
                  <div className="flex justify-between items-center pb-2.5 border-b border-stone-100">
                    <span className="font-mono font-black text-stone-900 bg-stone-100 border border-stone-200.5 px-2.5 py-0.5 rounded text-sm">
                      {order.id}
                    </span>
                    <div className="flex items-center gap-1 text-slate-500 font-mono text-xs">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatDate(order.createdAt)}</span>
                    </div>
                  </div>

                  {/* Customer Information (Datos solicitados) */}
                  <div className="py-2.5 border-b border-stone-100 bg-stone-50/50 p-2 rounded-xl mt-3 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-500 font-semibold">Cliente:</span>
                      <span className="font-sans font-black text-stone-950">{order.customerName}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-500 font-semibold">Celular:</span>
                      <a href={`tel:${order.customerPhone}`} className="text-orange-600 font-mono font-bold hover:underline flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {order.customerPhone}
                      </a>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-500 font-semibold">Servicio:</span>
                      <span className="bg-stone-250 text-stone-900 font-bold px-2 py-0.5 rounded uppercase text-[9px]">
                        {order.serviceType === 'local' ? `En Local • ${order.tableNumber}` : 'Para Llevar 🛍️'}
                      </span>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="mt-3.5 space-y-2">
                    <span className="text-[10px] text-stone-400 font-sans tracking-wide uppercase font-black block">Platillos y Especificaciones:</span>
                    <div className="space-y-1.5">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="text-xs bg-stone-50 border border-stone-150 p-2 rounded-lg">
                          <div className="flex justify-between font-bold text-stone-950">
                            <span>{item.quantity}x {item.name}</span>
                            <span className="font-mono text-stone-605">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                          <p className="text-[10px] text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded-sm mt-1 inline-block font-semibold">
                            🍳 {item.customizationSummary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order level notes */}
                  {order.notes && (
                    <div className="mt-3 bg-red-50 border border-red-150 text-red-800 p-2.5 rounded-xl text-xs space-y-0.5">
                      <span className="font-semibold uppercase tracking-wider text-[10px] block">🚩 NOTA DE COCINA:</span>
                      <p className="italic">"{order.notes}"</p>
                    </div>
                  )}
                </div>

                {/* Real-time actions to update state */}
                <div className="pt-3 border-t border-stone-100 flex flex-col gap-2.5 justify-end">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone-500">Monto total a cobrar:</span>
                    <span className="font-sans font-black text-stone-900 text-sm">${order.total.toFixed(2)} MXN</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {order.status === 'pendiente' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'preparando')}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-stone-950 font-bold text-xs py-2 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>Comenzar a Preparar 🔥</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {order.status === 'preparando' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'listo')}
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs py-2.5 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 animate-pulse"
                      >
                        <span>¡Completado! Marcar Listo 🔔</span>
                      </button>
                    )}

                    {order.status === 'listo' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'entregado')}
                        className="w-full bg-stone-900 hover:bg-stone-800 text-emerald-400 font-bold text-xs py-2 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>Entregado al Cliente ✅</span>
                      </button>
                    )}

                    {/* Quick Cancel helper */}
                    <button
                      onClick={() => {
                        if (confirm(`¿Seguro que deseas rechazar o cancelar la orden ${order.id}?`)) {
                          onUpdateOrderStatus(order.id, 'cancelado');
                        }
                      }}
                      className="w-full text-center text-rose-500 hover:text-rose-700 bg-rose-50 py-1.5 rounded-lg text-[10px] font-bold tracking-wide uppercase transition hover:bg-rose-100 cursor-pointer"
                    >
                      Cancelar Comanda
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {pendingOrders.length === 0 && (
            <div className="col-span-3 text-center py-20 bg-white rounded-3xl border border-dashed border-stone-200 shadow-sm">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
              <h4 className="font-sans font-bold text-stone-700 mt-3">Sin comandas activas</h4>
              <p className="text-stone-400 text-xs max-w-sm mx-auto mt-1">Los taqueros están descansando. En cuanto entra un pedido de un comensal, sonará aquí.</p>
            </div>
          )}
        </div>
      )}

      {/* COMPLETED / ARCHIVE TICKETS VIEW */}
      {activeTab === 'completados' && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
          <div className="p-4 bg-stone-50 border-b border-stone-150 flex justify-between items-center">
            <span className="font-sans font-black text-sm text-stone-900 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-stone-500" />
              Historial de Comandas Cerradas o Canceladas
            </span>
            <span className="bg-stone-200 text-stone-800 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
              Totales: {completedOrders.length}
            </span>
          </div>

          <div className="divide-y divide-stone-150 overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="bg-stone-100 text-[10px] font-mono uppercase text-stone-500">
                <tr>
                  <th className="p-3">ID Comanda</th>
                  <th className="p-3">Cliente</th>
                  <th className="p-3">Contacto</th>
                  <th className="p-3">Servicio</th>
                  <th className="p-3">Detalle Platillo</th>
                  <th className="p-3">Hora de Pedido</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-800">
                {completedOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50 transition font-mono">
                    <td className="p-3 font-bold text-stone-900">{order.id}</td>
                    <td className="p-3 font-sans font-bold">{order.customerName}</td>
                    <td className="p-3">
                      <a href={`tel:${order.customerPhone}`} className="text-orange-600 hover:underline">
                        {order.customerPhone}
                      </a>
                    </td>
                    <td className="p-3 font-sans">
                      {order.serviceType === 'local' ? `Mesa ${order.tableNumber}` : 'Para Llevar 🛍️'}
                    </td>
                    <td className="p-3 font-sans text-[11px] max-w-xs truncate">
                      {order.items.map(it => `${it.quantity}x ${it.name}`).join(', ')}
                    </td>
                    <td className="p-3">{formatDate(order.createdAt)}</td>
                    <td className="p-3 font-bold text-rose-600 font-sans">${order.total.toFixed(2)}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 text-[9px] rounded font-bold uppercase ${
                        order.status === 'entregado' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {completedOrders.length === 0 && (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-stone-400 font-sans">
                      Historial vacío. Las órdenes que se entreguen se guardarán aquí para auditoría.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* READ ONLY MENU (Disponibilidad de Menú) */}
      {activeTab === 'catalogo' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div>
            <h3 className="font-sans font-black text-lg text-stone-900">Control de Existencia de Alimentos</h3>
            <p className="text-stone-500 text-xs mt-1">Desactiva productos del menú si los ingredientes del pastor, cortes o aguas frescas se han agotado durante el turno. Al apagarlo, se quitará del menú del cliente instantáneamente.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((product) => (
              <div 
                key={product.id} 
                className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                  product.isAvailable ? 'bg-stone-50 border-stone-200' : 'bg-rose-50/40 border-rose-150 opacity-75'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-stone-100">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-stone-900">{product.name}</h4>
                    <p className="text-[10px] text-stone-500 capitalize">{product.category} • <span className="font-mono text-rose-600 font-bold">${product.price.toFixed(2)}</span></p>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      product.isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {product.isAvailable ? 'Disponible' : 'Agotado'}
                    </span>
                  </div>
                </div>

                {/* Availability Toggle */}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={product.isAvailable} 
                    onChange={() => onToggleProductAvailability(product.id)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-stone-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
