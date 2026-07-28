// app/(app)/ventas/pos/page.tsx
'use client';

import { useState } from 'react';
import { useSocios } from '@/lib/hooks';
import { Spinner } from '@/components/common/Spinner';

interface CartItem {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;
}

interface Producto {
  id: string;
  nombre: string;
  precio: number;
  categoria: string;
  stock: number;
}

const PRODUCTOS_DEMO: Producto[] = [
  { id: '1', nombre: 'Proteína Whey', precio: 2500, categoria: 'Suplementos', stock: 15 },
  { id: '2', nombre: 'Bebida Energética', precio: 800, categoria: 'Bebidas', stock: 30 },
  { id: '3', nombre: 'Botella Agua', precio: 500, categoria: 'Accesorios', stock: 50 },
  { id: '4', nombre: 'Toalla Gym', precio: 1200, categoria: 'Accesorios', stock: 20 },
  { id: '5', nombre: 'Guantes Entrenamiento', precio: 3500, categoria: 'Equipamiento', stock: 12 },
];

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedSocio, setSelectedSocio] = useState<string | null>(null);
  const [metodoPago, setMetodoPago] = useState('efectivo');
  const { socios, loading } = useSocios();

  const addToCart = (producto: Producto) => {
    const existing = cart.find((item) => item.id === producto.id);
    if (existing) {
      setCart(cart.map((item) => (item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item)));
    } else {
      setCart([...cart, { id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 }]);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, cantidad: number) => {
    if (cantidad <= 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map((item) => (item.id === id ? { ...item, cantidad } : item)));
    }
  };

  const total = cart.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    try {
      const response = await fetch('/api/ventas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          socio_id: selectedSocio,
          items: cart,
          total,
          metodo_pago: metodoPago,
        }),
      });

      if (response.ok) {
        // Toast de éxito
        setCart([]);
        setSelectedSocio(null);
        alert('Venta registrada exitosamente');
      }
    } catch (error) {
      console.error('Error al procesar venta:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Productos (izquierda/arriba) */}
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold text-dark-text mb-6">Punto de Venta</h1>

        {/* Categorías y búsqueda */}
        <div className="card mb-6 flex gap-2 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-primary text-white rounded-lg whitespace-nowrap">Todos</button>
          <button className="px-4 py-2 bg-dark-border text-dark-text rounded-lg whitespace-nowrap hover:bg-opacity-80">
            Suplementos
          </button>
          <button className="px-4 py-2 bg-dark-border text-dark-text rounded-lg whitespace-nowrap hover:bg-opacity-80">
            Bebidas
          </button>
          <button className="px-4 py-2 bg-dark-border text-dark-text rounded-lg whitespace-nowrap hover:bg-opacity-80">
            Accesorios
          </button>
        </div>

        {/* Grid de productos */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {PRODUCTOS_DEMO.map((prod) => (
            <button
              key={prod.id}
              onClick={() => addToCart(prod)}
              className="card hover:bg-opacity-80 transition-all text-left"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-dark-text">{prod.nombre}</h3>
                <span className="text-xs bg-dark-border px-2 py-1 rounded">{prod.stock}</span>
              </div>
              <p className="text-2xl font-bold text-primary">${prod.precio}</p>
              <p className="text-xs text-dark-text opacity-60 mt-1">{prod.categoria}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Carrito (derecha/abajo) */}
      <div className="sticky top-20 h-fit">
        <div className="card">
          <h2 className="text-xl font-bold text-dark-text mb-4">Carrito</h2>

          {/* Items */}
          <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
            {cart.length === 0 ? (
              <p className="text-dark-text opacity-70 text-center py-8">Carrito vacío</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-2 bg-dark-bg rounded">
                  <div className="flex-1">
                    <p className="text-sm text-dark-text font-medium">{item.nombre}</p>
                    <p className="text-xs text-dark-text opacity-60">${item.precio}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                      className="px-2 py-1 bg-dark-border rounded text-sm hover:bg-opacity-80"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm text-dark-text font-medium">{item.cantidad}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                      className="px-2 py-1 bg-dark-border rounded text-sm hover:bg-opacity-80"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="px-2 py-1 bg-danger bg-opacity-20 text-danger rounded text-sm hover:bg-opacity-40 ml-1"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Total */}
          <div className="border-t border-dark-border pt-4 mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-dark-text opacity-70">Subtotal:</span>
              <span className="text-dark-text font-medium">${total}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-primary">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>

          {/* Selector Socio */}
          <div className="mb-4">
            <label className="text-sm text-dark-text opacity-70 block mb-2">Socio (Opcional)</label>
            <select
              value={selectedSocio || ''}
              onChange={(e) => setSelectedSocio(e.target.value || null)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-dark-text text-sm focus:outline-none focus:border-primary"
            >
              <option value="">Sin asignar</option>
              {socios.map((socio) => (
                <option key={socio.id} value={socio.id}>
                  {socio.nombre_completo}
                </option>
              ))}
            </select>
          </div>

          {/* Método de Pago */}
          <div className="mb-4">
            <label className="text-sm text-dark-text opacity-70 block mb-2">Método de Pago</label>
            <select
              value={metodoPago}
              onChange={(e) => setMetodoPago(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-dark-text text-sm focus:outline-none focus:border-primary"
            >
              <option value="efectivo">💵 Efectivo</option>
              <option value="tarjeta_debito">💳 Débito</option>
              <option value="tarjeta_credito">💳 Crédito</option>
              <option value="transferencia">🏦 Transferencia</option>
              <option value="mercado_pago">🔵 Mercado Pago</option>
            </select>
          </div>

          {/* Botones */}
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="w-full px-4 py-3 bg-success text-white font-bold rounded-lg hover:bg-opacity-80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-2"
          >
            ✓ Proceder al Pago
          </button>
          <button
            onClick={() => setCart([])}
            className="w-full px-4 py-2 bg-dark-border text-dark-text font-semibold rounded-lg hover:bg-opacity-80"
          >
            Limpiar
          </button>
        </div>
      </div>
    </div>
  );
}
