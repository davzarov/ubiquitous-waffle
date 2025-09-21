import { Edit, Loader2, Percent, Plus, Search, Trash2, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Discount } from "../types";

interface DiscountSearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  discounts: Discount[];
  onSelectDiscount: (discount: Discount) => void;
  onAddDiscount: () => void;
  onEditDiscount: (discount: Discount) => void;
  onDeleteDiscount: (discountId: string) => void;
}

export const DiscountSearchDialog: React.FC<DiscountSearchDialogProps> = ({
  isOpen,
  onClose,
  discounts,
  onSelectDiscount,
  onAddDiscount,
  onEditDiscount,
  onDeleteDiscount,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<Discount[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Filter active discounts and simulate deferred lookup
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults(discounts.filter((d) => d.isActive));
      setHasSearched(false);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(false);

    const timeoutId = setTimeout(() => {
      const filtered = discounts.filter(
        (discount) =>
          discount.isActive &&
          (discount.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (discount.description &&
              discount.description
                .toLowerCase()
                .includes(searchTerm.toLowerCase())))
      );

      setSearchResults(filtered);
      setIsLoading(false);
      setHasSearched(true);
    }, 600);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, discounts]);

  const handleClose = () => {
    setSearchTerm("");
    setSearchResults(discounts.filter((d) => d.isActive));
    setHasSearched(false);
    setIsLoading(false);
    onClose();
  };

  const handleSelectDiscount = (discount: Discount) => {
    onSelectDiscount(discount);
    handleClose();
  };

  const handleAddDiscount = () => {
    onAddDiscount();
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md h-96 flex flex-col">
        {/* Header */}
        <div className="p-3 border-b flex-shrink-0">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-gray-800">
              Seleccionar Descuento
            </h2>
            <button
              onClick={handleClose}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="relative">
            <Search
              className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={14}
            />
            <input
              type="text"
              placeholder="Buscar descuentos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-7 pr-2 py-1.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              autoFocus
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <Loader2 size={28} className="mb-2 text-blue-500 animate-spin" />
              <p className="text-sm">Buscando descuentos...</p>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="p-2">
              {searchResults.map((discount) => (
                <div
                  key={discount.id}
                  className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md transition-colors border-b last:border-b-0"
                >
                  <div
                    className="flex-1 cursor-pointer"
                    onClick={() => handleSelectDiscount(discount)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-gray-800 text-sm">
                        {discount.name}
                      </h3>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${
                          discount.type === "percentage"
                            ? "bg-green-100 text-green-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {discount.type === "percentage"
                          ? `${discount.value}%`
                          : `$${discount.value.toFixed(2)}`}
                      </span>
                    </div>
                    {discount.description && (
                      <p className="text-xs text-gray-600 truncate">
                        {discount.description}
                      </p>
                    )}
                    {discount.minOrderAmount && discount.minOrderAmount > 0 && (
                      <p className="text-xs text-gray-500">
                        Min order: ${discount.minOrderAmount.toFixed(2)}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1 ml-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditDiscount(discount);
                        handleClose();
                      }}
                      className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <Edit size={12} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteDiscount(discount.id);
                      }}
                      className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : hasSearched ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 p-3">
              <Percent size={40} className="mb-2 text-gray-300" />
              <p className="text-sm text-center mb-3">
                No se encontraron descuentos activos que coincidan con su
                búsqueda "{searchTerm}"
              </p>
              <button
                onClick={handleAddDiscount}
                className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors text-sm"
              >
                <Plus size={14} />
                Añadir Nuevo Descuento
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <Percent size={40} className="mb-2 text-gray-300" />
              <p className="text-sm text-center px-3">
                {searchResults.length === 0
                  ? "No hay descuentos activos disponibles"
                  : "Seleccione un descuento a aplicar"}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-2 border-t flex-shrink-0">
          <button
            onClick={handleAddDiscount}
            className="w-full flex items-center justify-center gap-1 bg-green-600 text-white py-1.5 rounded-md hover:bg-green-700 transition-colors text-sm"
          >
            <Plus size={14} />
            Añadir Nuevo Descuento
          </button>
        </div>
      </div>
    </div>
  );
};
