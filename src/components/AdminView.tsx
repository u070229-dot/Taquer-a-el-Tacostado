/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product, Employee } from '../types';
import { Settings, Users, ClipboardList, Plus, Edit2, Trash2, Check, X, Tag, DollarSign, Image, Briefcase, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminViewProps {
  products: Product[];
  employees: Employee[];
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateEmployee: (employee: Employee) => void;
  onAddEmployee: (employee: Employee) => void;
  onDeleteEmployee: (employeeId: string) => void;
}

export default function AdminView({
  products,
  employees,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  onUpdateEmployee,
  onAddEmployee,
  onDeleteEmployee
}: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<'catalogo' | 'empleados'>('catalogo');

  // Product form states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [productForm, setProductForm] = useState<Omit<Product, 'id'>>({
    name: '',
    description: '',
    price: 35.00,
    category: 'tacos',
    imageUrl: '',
    isAvailable: true
  });

  // Employee form states
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isAddingEmployee, setIsAddingEmployee] = useState(false);
  const [employeeForm, setEmployeeForm] = useState<Omit<Employee, 'id'>>({
    name: '',
    role: '',
    shift: 'Matutino'
  });

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim() || !productForm.imageUrl.trim() || productForm.price <= 0) {
      alert('Por favor introduce un nombre válido, precio mayor a 0 y una URL de imagen válida.');
      return;
    }

    if (editingProduct) {
      onUpdateProduct({
        ...editingProduct,
        ...productForm
      });
      setEditingProduct(null);
    } else {
      const newProduct: Product = {
        id: `prod-${Math.floor(100 + Math.random() * 900)}`,
        ...productForm
      };
      onAddProduct(newProduct);
      setIsAddingProduct(false);
    }

    // Reset Form
    setProductForm({
      name: '',
      description: '',
      price: 35.00,
      category: 'tacos',
      imageUrl: '',
      isAvailable: true
    });
  };

  const handleEditProductClick = (product: Product) => {
    setEditingProduct(product);
    setIsAddingProduct(false);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      isAvailable: product.isAvailable
    });
  };

  const handleSaveEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeForm.name.trim() || !employeeForm.role.trim()) {
      alert('Completa el nombre y el puesto del empleado.');
      return;
    }

    if (editingEmployee) {
      onUpdateEmployee({
        ...editingEmployee,
        ...employeeForm
      });
      setEditingEmployee(null);
    } else {
      const newEmployee: Employee = {
        id: `emp-${Math.floor(100 + Math.random() * 900)}`,
        ...employeeForm
      };
      onAddEmployee(newEmployee);
      setIsAddingEmployee(false);
    }

    setEmployeeForm({
      name: '',
      role: '',
      shift: 'Matutino'
    });
  };

  const handleEditEmployeeClick = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsAddingEmployee(false);
    setEmployeeForm({
      name: employee.name,
      role: employee.role,
      shift: employee.shift
    });
  };

  return (
    <div className="space-y-6">
      {/* Admin Title Banner */}
      <div className="bg-stone-900 border border-stone-850 p-5 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-stone-100">
        <div>
          <span className="text-rose-500 font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5" />
            Control Gerencial / Administrativo
          </span>
          <h2 className="font-sans text-2xl font-black mt-1">Configuración Administrativa</h2>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-stone-800 border border-stone-700 rounded-xl p-1 shrink-0 font-sans text-xs">
          <button
            onClick={() => setActiveTab('catalogo')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'catalogo'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            Editar Catálogo Menú
          </button>
          <button
            onClick={() => setActiveTab('empleados')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'empleados'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Plantilla Empleados
          </button>
        </div>
      </div>

      {/* CORE CATALOGUE CRUD MANAGER */}
      {activeTab === 'catalogo' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          {/* List of current products in a nice clean table */}
          <div className="xl:col-span-2 bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="p-4 bg-stone-50 border-b border-stone-150 flex justify-between items-center">
              <span className="font-sans font-black text-sm text-stone-900">
                Alimentos y Bebidas Ofertadas
              </span>
              <button
                id="admin_add_product_trigger"
                onClick={() => {
                  setEditingProduct(null);
                  setIsAddingProduct(true);
                  setProductForm({
                    name: '',
                    description: '',
                    price: 35.00,
                    category: 'tacos',
                    imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=60',
                    isAvailable: true
                  });
                }}
                className="bg-stone-900 hover:bg-stone-800 text-white font-sans text-xs font-bold py-1.5 px-3 rounded-xl flex items-center gap-1 cursor-pointer transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar Platillo</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[500px]">
                <thead className="bg-stone-100 text-[10px] font-mono uppercase text-stone-500">
                  <tr>
                    <th className="p-3">Miniatura</th>
                    <th className="p-3">Nombre del Producto</th>
                    <th className="p-3">Categoría</th>
                    <th className="p-3">Precio Unitario</th>
                    <th className="p-3">Visibilidad</th>
                    <th className="p-3 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-sans text-stone-850">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-stone-50/75 transition">
                      <td className="p-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-100 border border-stone-200 shrink-0">
                          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                      </td>
                      <td className="p-3">
                        <div>
                          <p className="font-bold text-stone-950 text-sm">{product.name}</p>
                          <p className="text-[10px] text-stone-400 mt-0.5 truncate max-w-xs">{product.description}</p>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold">
                          {product.category}
                        </span>
                      </td>
                      <td className="p-3 font-mono font-bold text-rose-600 text-[13px]">
                        ${product.price.toFixed(2)}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 text-[9px] rounded font-bold uppercase ${
                          product.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {product.isAvailable ? 'Activo' : 'Pausado'}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1.5 shrink-0">
                        <button
                          onClick={() => handleEditProductClick(product)}
                          className="bg-blue-50 text-blue-700 hover:bg-blue-100 p-1.5 rounded-lg transition cursor-pointer"
                          title="Editar precio, nombre e imagen"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`¿Dar de baja definitivamente ${product.name}?`)) {
                              onDeleteProduct(product.id);
                              if (editingProduct?.id === product.id) {
                                setEditingProduct(null);
                              }
                            }
                          }}
                          className="bg-rose-50 text-rose-700 hover:bg-rose-100 p-1.5 rounded-lg transition cursor-pointer"
                          title="Eliminar producto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center p-8 text-stone-400">
                        Catálogo vacío. Añade alimentos para rellenar.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Form Side Drawer for Editing or Adding a Product */}
          <div className="xl:col-span-1">
            <AnimatePresence mode="wait">
              {(isAddingProduct || editingProduct) ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4"
                >
                  <div className="flex justify-between items-center pb-3 border-b border-stone-100">
                    <h3 className="font-sans font-black text-sm text-stone-900 flex items-center gap-1">
                      <Tag className="w-4 h-4 text-rose-600" />
                      <span>{editingProduct ? `Editar: ${editingProduct.name}` : 'Nuevo Platillo'}</span>
                    </h3>
                    <button
                      onClick={() => {
                        setEditingProduct(null);
                        setIsAddingProduct(false);
                      }}
                      className="text-stone-400 hover:text-stone-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-3 text-xs font-sans">
                    <div className="space-y-1">
                      <label className="font-semibold text-stone-700">Nombre del Producto:</label>
                      <input
                        type="text"
                        required
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                        placeholder="Eje: Tacos de Suadero"
                        className="w-full p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-rose-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="font-semibold text-stone-700 flex items-center gap-1">
                          <DollarSign className="w-3.5 h-3.5 text-stone-500" />
                          <span>Precio (MXN):</span>
                        </label>
                        <input
                          type="number"
                          required
                          min="1"
                          step="0.50"
                          value={productForm.price || ''}
                          onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) || 0 })}
                          placeholder="35.00"
                          className="w-full p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-rose-500 font-mono font-bold"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-semibold text-stone-700">Categoría:</label>
                        <select
                          value={productForm.category}
                          onChange={(e) => setProductForm({ ...productForm, category: e.target.value as Product['category'] })}
                          className="w-full p-2 rounded-xl border border-stone-300 bg-white"
                        >
                          <option value="tacos">Tacos</option>
                          <option value="quesadillas">Quesadillas</option>
                          <option value="bebidas">Bebidas</option>
                          <option value="extras">Extras</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-stone-700 flex items-center gap-1">
                        <Image className="w-3.5 h-3.5 text-stone-500" />
                        <span>Enlace de Imagen (URL):</span>
                      </label>
                      <input
                        type="url"
                        required
                        value={productForm.imageUrl}
                        onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                        placeholder="Pegar URL de foto deliciosa..."
                        className="w-full p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-rose-500 font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-stone-700">Descripción detallada (Mouthwatering):</label>
                      <textarea
                        rows={3}
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        placeholder="Agrega adjetivos ricos para provocar antojo al cliente..."
                        className="w-full p-2.5 rounded-xl border border-stone-300 resize-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(null);
                          setIsAddingProduct(false);
                        }}
                        className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-2 px-3 rounded-lg transition"
                      >
                        Cancelar
                      </button>
                      <button
                        id="save_product_action_button"
                        type="submit"
                        className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-3 rounded-lg shadow-md transition"
                      >
                        {editingProduct ? 'Guardar Cambios' : 'Añadir al Menú'}
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <div className="bg-stone-50 border border-dashed border-stone-300 rounded-2xl p-8 text-center text-stone-500 text-xs">
                  <p className="font-semibold">Información del Catálogo</p>
                  <p className="text-stone-400 mt-1">Selecciona un producto presionando el lápiz para actualizar su nombre, precio o foto, o presiona "Agregar Platillo" en el catálogo.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* STAFF / EMPLOYEES CRUD MANAGER */}
      {activeTab === 'empleados' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          {/* Main list of staff */}
          <div className="xl:col-span-2 bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="p-4 bg-stone-50 border-b border-stone-150 flex justify-between items-center">
              <span className="font-sans font-black text-sm text-stone-900">
                Plantilla del Personal Contratado {`(${employees.length})`}
              </span>
              <button
                id="admin_add_employee_trigger"
                onClick={() => {
                  setEditingEmployee(null);
                  setIsAddingEmployee(true);
                  setEmployeeForm({
                    name: '',
                    role: '',
                    shift: 'Matutino'
                  });
                }}
                className="bg-stone-900 hover:bg-stone-800 text-white font-sans text-xs font-bold py-1.5 px-3 rounded-xl flex items-center gap-1 cursor-pointer transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Dar de Alta Colaborador</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[450px]">
                <thead className="bg-stone-100 text-[10px] font-mono uppercase text-stone-500">
                  <tr>
                    <th className="p-3">Nombre Completo</th>
                    <th className="p-3">Cargo / Puesto</th>
                    <th className="p-3">Turno</th>
                    <th className="p-3 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-sans text-stone-850">
                  {employees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-stone-50/75 transition">
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center font-bold font-mono">
                            {emp.name.split(' ').map(n=>n[0]).slice(0, 2).join('')}
                          </div>
                          <span className="font-black text-stone-900 text-sm">{emp.name}</span>
                        </div>
                      </td>
                      <td className="p-3 font-semibold text-stone-700">{emp.role}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                          emp.shift === 'Matutino' ? 'bg-amber-100 text-amber-800' :
                          emp.shift === 'Vespertino' ? 'bg-orange-100 text-orange-850' : 'bg-indigo-100 text-indigo-800'
                        }`}>
                          {emp.shift}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1.5">
                        <button
                          onClick={() => handleEditEmployeeClick(emp)}
                          className="bg-blue-50 text-blue-700 hover:bg-blue-100 p-1.5 rounded-lg transition cursor-pointer"
                          title="Editar colaborador"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`¿Dar de baja de la taquería a ${emp.name}?`)) {
                              onDeleteEmployee(emp.id);
                              if (editingEmployee?.id === emp.id) {
                                setEditingEmployee(null);
                              }
                            }
                          }}
                          className="bg-rose-50 text-rose-700 hover:bg-rose-100 p-1.5 rounded-lg transition cursor-pointer"
                          title="Eliminar de plantilla"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {employees.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center p-8 text-stone-400">
                        No hay empleados registrados. Presiona "Dar de Alta Colaborador" para arrancar.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Form Side Drawer for Editing or Adding an Employee */}
          <div className="xl:col-span-1">
            <AnimatePresence mode="wait">
              {(isAddingEmployee || editingEmployee) ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4"
                >
                  <div className="flex justify-between items-center pb-3 border-b border-stone-100">
                    <h3 className="font-sans font-black text-sm text-stone-900 flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-rose-600" />
                      <span>{editingEmployee ? `Editar Ficha: ${editingEmployee.name}` : 'Dar de Alta Personal'}</span>
                    </h3>
                    <button
                      onClick={() => {
                        setEditingEmployee(null);
                        setIsAddingEmployee(false);
                      }}
                      className="text-stone-400 hover:text-stone-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveEmployee} className="space-y-3 text-xs font-sans">
                    <div className="space-y-1">
                      <label className="font-semibold text-stone-700">Nombre Completo del Colaborador:</label>
                      <input
                        type="text"
                        required
                        value={employeeForm.name}
                        onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })}
                        placeholder="Eje: Rodolfo Casillas"
                        className="w-full p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-rose-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="font-semibold text-stone-700">Puesto / Cargo:</label>
                        <input
                          type="text"
                          required
                          value={employeeForm.role}
                          onChange={(e) => setEmployeeForm({ ...employeeForm, role: e.target.value })}
                          placeholder="Eje: Taquero Principal"
                          className="w-full p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-rose-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-semibold text-stone-700 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-stone-500" />
                          <span>Turno Asignado:</span>
                        </label>
                        <select
                          value={employeeForm.shift}
                          onChange={(e) => setEmployeeForm({ ...employeeForm, shift: e.target.value as Employee['shift'] })}
                          className="w-full p-2 rounded-xl border border-stone-300 bg-white"
                        >
                          <option value="Matutino">Matutino</option>
                          <option value="Vespertino">Vespertino</option>
                          <option value="Nocturno">Nocturno</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingEmployee(null);
                          setIsAddingEmployee(false);
                        }}
                        className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-2 px-3 rounded-lg transition"
                      >
                        Cancelar
                      </button>
                      <button
                        id="save_employee_action_button"
                        type="submit"
                        className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-3 rounded-lg shadow-md transition"
                      >
                        {editingEmployee ? 'Actualizar Ficha' : 'Dar de Alta'}
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <div className="bg-stone-50 border border-dashed border-stone-300 rounded-2xl p-8 text-center text-stone-500 text-xs text-stone-400">
                  <p className="font-semibold">Información del Personal</p>
                  <p className="mt-1">Selecciona cualquier empleado haciendo click en el botón de edición para cambiar su turno o puesto, o agrega un nuevo colaborador.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
