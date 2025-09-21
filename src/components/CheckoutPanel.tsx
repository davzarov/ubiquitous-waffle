import {
  CreditCard,
  Edit,
  Home,
  MapPin,
  Percent,
  Plus,
  Trash2,
  User,
  Utensils,
} from "lucide-react";
import React, { useState } from "react";
import { Customer, Discount, OrderItem, OrderType } from "../types";
import { CustomerSearchDialog } from "./CustomerSearchDialog";
import { DiscountSearchDialog } from "./DiscountSearchDialog";

interface CheckoutPanelProps {
  customers: Customer[];
  selectedCustomer: Customer | null;
  onSelectCustomer: (customer: Customer | null) => void;
  onAddCustomer: () => void;
  onEditCustomer: (customer: Customer) => void;
  onDeleteCustomer: (customerId: string) => void;
  discounts: Discount[];
  selectedDiscount: Discount | null;
  onSelectDiscount: (discount: Discount | null) => void;
  onAddDiscount: () => void;
  onEditDiscount: (discount: Discount) => void;
  onDeleteDiscount: (discountId: string) => void;
  orderItems: OrderItem[];
  orderType: OrderType;
  onOrderTypeChange: (type: OrderType) => void;
  orderDetails: {
    tableNumber?: string;
    deliveryAddress?: string;
    mapLink?: string;
    specialInstructions?: string;
  };
  onOrderDetailsChange: (details: any) => void;
  onProcessOrder: () => void;
  total: number;
}

export const CheckoutPanel: React.FC<CheckoutPanelProps> = ({
  customers,
  selectedCustomer,
  onSelectCustomer,
  onAddCustomer,
  onEditCustomer,
  onDeleteCustomer,
  discounts,
  selectedDiscount,
  onSelectDiscount,
  onAddDiscount,
  onEditDiscount,
  onDeleteDiscount,
  orderItems,
  orderType,
  onOrderTypeChange,
  orderDetails,
  onOrderDetailsChange,
  onProcessOrder,
  total,
}) => {
  const [showCustomerDialog, setShowCustomerDialog] = useState(false);
  const [showDiscountDialog, setShowDiscountDialog] = useState(false);

  const orderTypeOptions = [
    { value: "takeout", label: "Takeout", icon: Home },
    { value: "delivery", label: "Delivery", icon: MapPin },
    { value: "dine-in", label: "Mesa", icon: Utensils },
  ];

  return (
    <div className="bg-white h-full flex flex-col">
      <div className="p-3 border-b flex-shrink-0">
        <h2 className="text-lg font-semibold text-gray-800">Pago</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-3">
        {/* Customer Selection */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-gray-700">Cliente</label>
            <button
              onClick={onAddCustomer}
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors text-xs"
            >
              <Plus size={12} />
              Añadir Cliente
            </button>
          </div>

          {selectedCustomer ? (
            <div className="bg-gray-50 rounded-md p-2">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-800 text-sm truncate">
                    {selectedCustomer.name}
                  </h3>
                  {selectedCustomer.email && (
                    <p className="text-xs text-gray-600 truncate">
                      {selectedCustomer.email}
                    </p>
                  )}
                  {selectedCustomer.phone && (
                    <p className="text-xs text-gray-600">
                      {selectedCustomer.phone}
                    </p>
                  )}
                </div>
                <div className="flex gap-1 ml-2 flex-shrink-0">
                  <button
                    onClick={() => onEditCustomer(selectedCustomer)}
                    className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Edit size={12} />
                  </button>
                  <button
                    onClick={() => onSelectCustomer(null)}
                    className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowCustomerDialog(true)}
              className="w-full flex items-center gap-2 p-2 border border-gray-300 rounded-md hover:border-gray-400 transition-colors text-sm"
            >
              <User size={16} />
              <span className="text-gray-600">Seleccionar Cliente</span>
            </button>
          )}
        </div>

        {/* Discount Selection */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-gray-700">
              Descuento
            </label>
            <button
              onClick={onAddDiscount}
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors text-xs"
            >
              <Plus size={10} />
              Añadir Descuento
            </button>
          </div>

          {selectedDiscount ? (
            <div className="bg-gray-50 rounded-md p-2">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-gray-800 text-sm truncate">
                      {selectedDiscount.name}
                    </h3>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        selectedDiscount.type === "percentage"
                          ? "bg-green-100 text-green-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {selectedDiscount.type === "percentage"
                        ? `${selectedDiscount.value}%`
                        : `$${selectedDiscount.value.toFixed(2)}`}
                    </span>
                  </div>
                  {selectedDiscount.description && (
                    <p className="text-xs text-gray-600 truncate">
                      {selectedDiscount.description}
                    </p>
                  )}
                </div>
                <div className="flex gap-1 ml-2 flex-shrink-0">
                  <button
                    onClick={() => onEditDiscount(selectedDiscount)}
                    className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Edit size={10} />
                  </button>
                  <button
                    onClick={() => onSelectDiscount(null)}
                    className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={10} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowDiscountDialog(true)}
              className="w-full flex items-center gap-2 p-2 border border-gray-300 rounded-md hover:border-gray-400 transition-colors text-sm"
            >
              <Percent size={14} />
              <span className="text-gray-600">Seleccionar Descuento</span>
            </button>
          )}
        </div>

        {/* Order Type Selection */}
        <div>
          <label className="text-xs font-medium text-gray-700 mb-2 block">
            Tipo de pedido
          </label>
          <div className="grid grid-cols-3 gap-1">
            {orderTypeOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => onOrderTypeChange(option.value as any)}
                  className={`p-2 rounded-md border transition-colors ${
                    orderType === option.value
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <Icon className="mx-auto mb-1" size={16} />
                  <span className="text-xs">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Order Details */}
        <div className="space-y-2">
          {orderType === "dine-in" && (
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1 block">
                Número de mesa
              </label>
              <input
                type="text"
                value={orderDetails.tableNumber || ""}
                onChange={(e) =>
                  onOrderDetailsChange({
                    ...orderDetails,
                    tableNumber: e.target.value,
                  })
                }
                placeholder="Ingrese el número de mesa"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          )}

          {orderType === "delivery" && (
            <>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1 block">
                  Dirección de envío
                </label>
                <textarea
                  value={orderDetails.deliveryAddress || ""}
                  onChange={(e) =>
                    onOrderDetailsChange({
                      ...orderDetails,
                      deliveryAddress: e.target.value,
                    })
                  }
                  placeholder="Ingrese una dirección de envío"
                  rows={2}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1 block">
                  Enlace de mapa (opcional)
                </label>
                <input
                  type="url"
                  value={orderDetails.mapLink || ""}
                  onChange={(e) =>
                    onOrderDetailsChange({
                      ...orderDetails,
                      mapLink: e.target.value,
                    })
                  }
                  placeholder="Enlace de Google Maps o similares"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
            </>
          )}

          <div>
            <label className="text-xs font-medium text-gray-700 mb-1 block">
              Instrucciones adicionales
            </label>
            <textarea
              value={orderDetails.specialInstructions || ""}
              onChange={(e) =>
                onOrderDetailsChange({
                  ...orderDetails,
                  specialInstructions: e.target.value,
                })
              }
              placeholder="Ingrese algún detalle adicional del pedido"
              rows={2}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
      </div>

      {/* Process Order Button */}
      <div className="p-3 border-t flex-shrink-0">
        <button
          onClick={onProcessOrder}
          disabled={orderItems.length === 0}
          className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2.5 rounded-md hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium text-sm"
        >
          <CreditCard size={16} />
          Procesar Pedido (₲ {total.toFixed(2)})
        </button>
      </div>

      {/* Customer Search Dialog */}
      <CustomerSearchDialog
        isOpen={showCustomerDialog}
        onClose={() => setShowCustomerDialog(false)}
        customers={customers}
        onSelectCustomer={onSelectCustomer}
        onAddCustomer={onAddCustomer}
        onEditCustomer={onEditCustomer}
        onDeleteCustomer={onDeleteCustomer}
      />

      {/* Discount Search Dialog */}
      <DiscountSearchDialog
        isOpen={showDiscountDialog}
        onClose={() => setShowDiscountDialog(false)}
        discounts={discounts}
        onSelectDiscount={onSelectDiscount}
        onAddDiscount={onAddDiscount}
        onEditDiscount={onEditDiscount}
        onDeleteDiscount={onDeleteDiscount}
      />
    </div>
  );
};
