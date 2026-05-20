/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product, Employee, Order, OrderStatus, UserSession } from './types';
import { INITIAL_PRODUCTS, INITIAL_EMPLOYEES, INITIAL_ORDERS } from './data';
import ClientView from './components/ClientView';
import EmployeeView from './components/EmployeeView';
import AdminView from './components/AdminView';
import GoogleSignIn from './components/GoogleSignIn';
import { ChefHat, UserCircle2, ShieldCheck, HelpCircle, Utensils, Star, Flame, LogOut } from 'lucide-react';
import { motion } from 'motion/react';

type NavigationRole = 'cliente' | 'empleado' | 'administrador';

export default function App() {
  const [currentRole, setCurrentRole] = useState<NavigationRole>('cliente');

  // Google Sign-In Session Management
  const [userSession, setUserSession] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('tacostado_session');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return null;
  });

  // Save session state to localStorage on updates
  useEffect(() => {
    if (userSession) {
      localStorage.setItem('tacostado_session', JSON.stringify(userSession));
    } else {
      localStorage.removeItem('tacostado_session');
    }
  }, [userSession]);

  // Load and synchronize states with LocalStorage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('tacostado_products');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_PRODUCTS;
  });

  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('tacostado_employees');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_EMPLOYEES;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('tacostado_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_ORDERS;
  });

  // Save changes on state update
  useEffect(() => {
    localStorage.setItem('tacostado_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('tacostado_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('tacostado_orders', JSON.stringify(orders));
  }, [orders]);

  // Event handlers for Orders
  const handlePlaceOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  // Event handlers for Products Catalog (Admin actions)
  const handleToggleProductAvailability = (productId: string) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, isAvailable: !p.isAvailable } : p
      )
    );
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => 
      prev.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [...prev, newProduct]);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  // Event handlers for Employees Roster (Admin actions)
  const handleUpdateEmployee = (updatedEmployee: Employee) => {
    setEmployees(prev =>
      prev.map(emp => emp.id === updatedEmployee.id ? updatedEmployee : emp)
    );
  };

  const handleAddEmployee = (newEmployee: Employee) => {
    setEmployees(prev => [...prev, newEmployee]);
  };

  const handleDeleteEmployee = (employeeId: string) => {
    setEmployees(prev => prev.filter(emp => emp.id !== employeeId));
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-850 flex flex-col font-sans transition-all duration-300 antialiased selection:bg-orange-200">
      
      {/* GLOBAL HEADER BAR WITH VIBRANT LATIN FLAVOR */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-250 py-3.5 px-4 md:px-8 shadow-xs shrink-0 select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Logo / Title */}
          <div className="flex items-center gap-2">
            <div className="bg-orange-600 p-2.5 rounded-2xl shadow-md rotate-[-3deg] text-yellow-350 shrink-0 flex items-center justify-center">
              <Flame className="w-5.5 h-5.5 text-yellow-300 animate-pulse fill-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-mono font-bold uppercase text-orange-600 tracking-widest">🌮 Taquería el Tacostado</span>
              </div>
              <h1 className="font-sans font-black text-xl tracking-tight text-stone-900 leading-none">
                Estilo & Sabor Mexicano
              </h1>
            </div>
          </div>

          {/* User Sign In Status */}
          {userSession && (
            <div className="flex items-center gap-2 bg-stone-100 border border-stone-200 pl-2.5 pr-1 py-1 rounded-2xl">
              {userSession.pictureUrl && (
                <img 
                  src={userSession.pictureUrl} 
                  alt={userSession.name} 
                  className="w-7 h-7 rounded-full object-cover border border-stone-300"
                />
              )}
              <div className="text-left leading-tight pr-1">
                <p className="text-[11px] font-black font-sans text-stone-900 leading-none">{userSession.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[8px] bg-stone-300 text-stone-800 font-bold px-1 rounded-sm uppercase tracking-wider">{userSession.role}</span>
                  <span className="text-[9px] font-mono text-stone-500 lowercase">{userSession.email}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setUserSession(null);
                  setCurrentRole('cliente');
                }}
                className="bg-stone-200 hover:bg-stone-350 text-stone-700 p-1.5 rounded-xl transition duration-200 cursor-pointer"
                title="Cerrar sesión de Google"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Core View/Role switch controls (Requisitos pedidos) */}
          <div className="flex bg-stone-150 border border-stone-200 rounded-2xl p-1 gap-1">
            <button
              id="role_switch_client"
              onClick={() => setCurrentRole('cliente')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentRole === 'cliente'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'text-stone-605 hover:bg-stone-200'
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Cliente (Comensal)</span>
            </button>
            <button
              id="role_switch_employee"
              onClick={() => setCurrentRole('empleado')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentRole === 'empleado'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'text-stone-605 hover:bg-stone-200'
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" />
              <span>Empleado (Personal)</span>
            </button>
            <button
              id="role_switch_admin"
              onClick={() => setCurrentRole('administrador')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentRole === 'administrador'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'text-stone-610 hover:bg-stone-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Gerente (Admin)</span>
            </button>
          </div>

        </div>
      </header>

      {/* DYNAMIC SCENE CONTAINER WITH GRACEFUL ANIMATIONS */}
      <main className="flex-1 w-full max-w-7xl mx-auto py-6 md:py-8 px-4 md:px-8">
        <div className="transition-all duration-300">
          {currentRole === 'cliente' && (
            <ClientView 
              products={products}
              onPlaceOrder={handlePlaceOrder}
              activeOrders={orders}
            />
          )}

          {currentRole === 'empleado' && (
            userSession?.role === 'empleado' ? (
              <EmployeeView 
                products={products}
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onToggleProductAvailability={handleToggleProductAvailability}
              />
            ) : (
              <GoogleSignIn 
                requiredRole="empleado" 
                onSignIn={(session) => setUserSession(session)} 
                onCancel={() => setCurrentRole('cliente')}
              />
            )
          )}

          {currentRole === 'administrador' && (
            userSession?.role === 'administrador' ? (
              <AdminView 
                products={products}
                employees={employees}
                onUpdateProduct={handleUpdateProduct}
                onAddProduct={handleAddProduct}
                onDeleteProduct={handleDeleteProduct}
                onUpdateEmployee={handleUpdateEmployee}
                onAddEmployee={handleAddEmployee}
                onDeleteEmployee={handleDeleteEmployee}
              />
            ) : (
              <GoogleSignIn 
                requiredRole="administrador" 
                onSignIn={(session) => setUserSession(session)} 
                onCancel={() => setCurrentRole('cliente')}
              />
            )
          )}
        </div>
      </main>

      {/* HUMBLE APP FOOTER */}
      <footer className="bg-stone-900 border-t border-stone-850 text-stone-400 py-6 text-center text-xs shrink-0 font-mono mt-12">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-stone-300">Taquería el Tacostado © 2026 • Ingredientes Frescos Todos los Días</p>
          <p className="text-zinc-500 text-[10px]">Hecho en México. Salsas picantes de habanero, chipotle y guacamole elaboradas artesanalmente.</p>
        </div>
      </footer>

    </div>
  );
}
