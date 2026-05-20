/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserSession } from '../types';
import { ShieldCheck, ChefHat, User, Check, AlertTriangle, Key } from 'lucide-react';
import { motion } from 'motion/react';

interface GoogleSignInProps {
  onSignIn: (session: UserSession) => void;
  requiredRole: 'empleado' | 'administrador';
  onCancel: () => void;
}

export default function GoogleSignIn({ onSignIn, requiredRole, onCancel }: GoogleSignInProps) {
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');
  const [password, setPassword] = useState(''); // Google style password
  const [step, setStep] = useState<'email' | 'password'>('email');
  const [errorMsg, setErrorMsg] = useState('');

  // Sabor-matching avatars
  const PRESET_ACCOUNTS = [
    {
      email: 'empleado@tacostado.com',
      name: 'Juan Carlos (Cocina)',
      role: 'empleado' as const,
      pictureUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=100&auto=format&fit=crop&q=60',
      description: 'Acceso a pedidos activos y existencias'
    },
    {
      email: 'admin@tacostado.com',
      name: 'Don Chencho (Gerente)',
      role: 'administrador' as const,
      pictureUrl: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=100&auto=format&fit=crop&q=60',
      description: 'Control de precios, catálogo y personal'
    }
  ];

  const handleSelectPreset = (preset: typeof PRESET_ACCOUNTS[0]) => {
    // If selecting a preset, check if it matches the required permission
    if (preset.role !== requiredRole) {
      setErrorMsg(`Esta cuenta tiene el rol de ${preset.role.toUpperCase()}. Necesitas una cuenta con rol de ${requiredRole.toUpperCase()} para acceder a esta área.`);
      return;
    }

    setErrorMsg('');
    onSignIn({
      email: preset.email,
      name: preset.name,
      role: preset.role,
      pictureUrl: preset.pictureUrl
    });
  };

  const handleManualEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail.trim() || !customEmail.includes('@')) {
      setErrorMsg('Por favor introduce un correo válido de Google.');
      return;
    }

    // Determine role statically based on email patterns to allow generic testing
    let assignedRole: 'cliente' | 'empleado' | 'administrador' = 'cliente';
    const emailLower = customEmail.toLowerCase();
    
    if (emailLower.includes('admin') || emailLower.includes('gerente')) {
      assignedRole = 'administrador';
    } else if (emailLower.includes('empleado') || emailLower.includes('mesero') || emailLower.includes('taquero') || emailLower.includes('cocina')) {
      assignedRole = 'empleado';
    }

    if (assignedRole !== requiredRole) {
      setErrorMsg(`El correo "${customEmail}" se clasifica como ${assignedRole.toUpperCase()}. Esta sección requiere rol de ${requiredRole.toUpperCase()}. Puedes utilizar una de las cuentas de prueba sugeridas abajo.`);
      return;
    }

    setErrorMsg('');
    setStep('password');
  };

  const handleManualPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 4) {
      setErrorMsg('La contraseña debe tener al menos 4 caracteres.');
      return;
    }

    let assignedRole: 'cliente' | 'empleado' | 'administrador' = 'cliente';
    const emailLower = customEmail.toLowerCase();
    
    if (emailLower.includes('admin') || emailLower.includes('gerente')) {
      assignedRole = 'administrador';
    } else if (emailLower.includes('empleado') || emailLower.includes('mesero') || emailLower.includes('taquero') || emailLower.includes('cocina')) {
      assignedRole = 'empleado';
    }

    onSignIn({
      email: customEmail.trim(),
      name: customName.trim() || customEmail.split('@')[0],
      role: assignedRole,
      pictureUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${customEmail}`
    });
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xl flex flex-col">
      {/* Google Header */}
      <div className="p-6 text-center border-b border-stone-100 bg-stone-50/50">
        {/* Google MultiColor Styled Indicator */}
        <div className="flex justify-center items-center gap-1 mb-3">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          <span className="font-sans font-bold text-stone-700 tracking-tight text-sm">Iniciar sesión con Google</span>
        </div>
        
        <h3 className="font-sans font-black text-lg text-stone-900">Acceso Restringido</h3>
        <p className="text-stone-500 text-xs mt-1 leading-relaxed">
          Para ver el panel de <span className="font-bold text-orange-600 uppercase">{requiredRole}</span> necesitas acceder con tu correo institucional de Taquería el Tacostado.
        </p>
      </div>

      <div className="p-6 space-y-6">
        
        {/* Error message */}
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="flex gap-2 p-3 bg-rose-50 border border-rose-150 rounded-xl text-rose-850 text-xs leading-relaxed"
          >
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <p>{errorMsg}</p>
          </motion.div>
        )}

        {/* Preset accounts container (One click to login easily for both teacher & evaluator) */}
        <div className="space-y-2.5">
          <span className="text-[10px] text-stone-400 font-sans tracking-wider uppercase font-black block">Cuentas de prueba rápida:</span>
          
          <div className="space-y-2">
            {PRESET_ACCOUNTS.map((preset) => {
              const isMatch = preset.role === requiredRole;
              return (
                <button
                  key={preset.email}
                  onClick={() => handleSelectPreset(preset)}
                  disabled={!isMatch}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    isMatch 
                      ? 'border-stone-200 bg-stone-50 hover:bg-stone-100 hover:border-orange-300 hover:shadow-sm' 
                      : 'border-stone-100 bg-stone-50/50 opacity-40 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={preset.pictureUrl} 
                      alt={preset.name} 
                      className="w-10 h-10 rounded-full object-cover border border-stone-200 shadow-xs"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-sans font-black text-xs text-stone-900">{preset.name}</span>
                        {preset.role === 'administrador' ? (
                          <span className="bg-rose-100 text-rose-800 text-[8px] font-bold px-1 rounded uppercase">Gerente</span>
                        ) : (
                          <span className="bg-orange-100 text-orange-900 text-[8px] font-bold px-1 rounded uppercase">Taquero</span>
                        )}
                      </div>
                      <p className="text-[10px] text-stone-500 font-mono mt-0.5">{preset.email}</p>
                      <p className="text-[9px] text-stone-400 font-sans leading-none mt-1">{preset.description}</p>
                    </div>
                  </div>
                  {isMatch && (
                    <span className="bg-emerald-100 text-emerald-800 p-1 rounded-full text-[10px] font-bold">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Manual Google Account simulation input */}
        <div className="pt-4 border-t border-stone-100 space-y-4">
          <span className="text-[10px] text-stone-400 font-sans tracking-wider uppercase font-black block">U otra cuenta institucional o de Google:</span>
          
          {step === 'email' ? (
            <form onSubmit={handleManualEmailSubmit} className="space-y-3">
              <div className="space-y-1">
                <input
                  type="email"
                  required
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  placeholder="ejemplo@tacostado.com"
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-305 focus:ring-2 focus:ring-rose-500"
                />
                <p className="text-[10px] text-stone-400 leading-relaxed font-sans mt-1">
                  💡 Tip: Usa un correo que contenga la palabra <span className="font-bold">"{requiredRole}"</span> para lograr acceso de rol inmediato.
                </p>
              </div>

              <div className="space-y-1">
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Tu Nombre (Opcional)"
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-305 focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-stone-900 hover:bg-stone-850 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer shadow-md transition"
              >
                Siguiente
              </button>
            </form>
          ) : (
            <form onSubmit={handleManualPasswordSubmit} className="space-y-3">
              <div className="flex items-center gap-2 p-2 bg-stone-50 rounded-xl border border-stone-150 mb-2">
                <span className="font-mono text-[10px] text-stone-500 truncate max-w-[200px]">{customEmail}</span>
                <button
                  type="button"
                  onClick={() => setStep('email')}
                  className="text-orange-600 font-bold text-[10px] hover:underline"
                >
                  Cambiar
                </button>
              </div>

              <div className="space-y-1">
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Escribe tu contraseña de Google"
                    className="w-full text-xs p-2.5 pl-8 rounded-xl border border-stone-305 focus:ring-2 focus:ring-rose-500"
                  />
                  <Key className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-3.5" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer shadow-md transition"
              >
                Iniciar sesión
              </button>
            </form>
          )}
        </div>

        {/* Back control */}
        <button
          onClick={onCancel}
          className="w-full text-center text-xs text-stone-500 hover:text-stone-800 font-semibold pt-2 hover:underline cursor-pointer"
        >
          Volver a la Vista de Clientes
        </button>

      </div>
    </div>
  );
}
