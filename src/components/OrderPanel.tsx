import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import React from "react";
import { Discount, OrderItem } from "../types";

interface OrderPanelProps {
  orderItems: OrderItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearOrder: () => void;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  selectedDiscount: Discount | null;
}

export const OrderPanel: React.FC<OrderPanelProps> = ({
  orderItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearOrder,
  subtotal,
  tax,
  discount,
  total,
  selectedDiscount,
}) => {
  return (
    <div className="bg-white border-r border-gray-200 h-full flex flex-col">
      <div className="p-3 border-b flex-shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Pedido Actual</h2>
          {orderItems.length > 0 && (
            <button
              onClick={onClearOrder}
              className="text-red-600 hover:text-red-700 transition-colors text-xs"
            >
              Borrar Todo
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {orderItems.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingCart className="mx-auto text-gray-400 mb-3" size={40} />
            <p className="text-gray-600 text-sm">No hay items en el pedido</p>
          </div>
        ) : (
          <div className="space-y-2">
            {orderItems.map((item) => (
              <div key={item.product.id} className="bg-gray-50 rounded-md p-2">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-800 text-sm truncate">
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-gray-600">
                      {/* ₲ {item.product.price.toFixed(2)} c/u */}₲{" "}
                      {item.product.price} c/u
                    </p>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="text-red-500 hover:text-red-700 transition-colors flex-shrink-0 ml-2"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="font-medium text-sm min-w-[1.5rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <span className="font-semibold text-sm text-green-600">
                    {/* ₲ {(item.product.price * item.quantity).toFixed(2)} */}₲{" "}
                    {item.product.price * item.quantity}
                  </span>
                </div>

                {item.notes && (
                  <p className="text-xs text-gray-600 mt-1 italic">
                    {item.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {orderItems.length > 0 && (
        <div className="p-3 border-t bg-gray-50 flex-shrink-0">
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Subtotal:</span>
              <span>
                {/* ₲ {subtotal.toFixed(2)} */}₲ {subtotal}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span>IVA 10%:</span>
              <span>
                {/* ₲ {tax.toFixed(2)} */}₲ {tax}
              </span>
            </div>
            {selectedDiscount && discount > 0 && (
              <div className="flex justify-between text-xs text-green-600">
                <span>Descuento ({selectedDiscount.name}):</span>
                <span>
                  {/* -₲ {discount.toFixed(2)} */}
                  -₲ {discount}
                </span>
              </div>
            )}
            <div className="flex justify-between text-sm font-semibold border-t pt-1">
              <span>Total:</span>
              <span className="text-green-600">
                {/* ₲ {total.toFixed(2)} */}₲ {total}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
