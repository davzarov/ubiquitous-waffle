import { Edit, Loader2, Plus, Search, Trash2, User, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Customer } from "../types";

interface CustomerSearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  customers: Customer[];
  onSelectCustomer: (customer: Customer) => void;
  onAddCustomer: () => void;
  onEditCustomer: (customer: Customer) => void;
  onDeleteCustomer: (customerId: string) => void;
}

export const CustomerSearchDialog: React.FC<CustomerSearchDialogProps> = ({
  isOpen,
  onClose,
  customers,
  onSelectCustomer,
  onAddCustomer,
  onEditCustomer,
  onDeleteCustomer,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<Customer[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Simulate deferred database lookup
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(false);

    // Simulate API delay
    const timeoutId = setTimeout(() => {
      const filtered = customers.filter(
        (customer) =>
          customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (customer.email &&
            customer.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (customer.phone && customer.phone.includes(searchTerm))
      );

      setSearchResults(filtered);
      setIsLoading(false);
      setHasSearched(true);
    }, 800); // 800ms delay to simulate database lookup

    return () => clearTimeout(timeoutId);
  }, [searchTerm, customers]);

  const handleClose = () => {
    setSearchTerm("");
    setSearchResults([]);
    setHasSearched(false);
    setIsLoading(false);
    onClose();
  };

  const handleSelectCustomer = (customer: Customer) => {
    onSelectCustomer(customer);
    handleClose();
  };

  const handleAddCustomer = () => {
    onAddCustomer();
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md h-96 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b flex-shrink-0">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-800">
              Seleccionar Cliente
            </h2>
            <button
              onClick={handleClose}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Buscar cliente por nombre, email o teléfono..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              autoFocus
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {!searchTerm.trim() ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <User size={48} className="mb-3 text-gray-300" />
              <p className="text-sm text-center px-4">
                Empieza a escribir para buscar clientes existentes
              </p>
            </div>
          ) : isLoading ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <Loader2 size={32} className="mb-3 text-blue-500 animate-spin" />
              <p className="text-sm">Buscando cliente...</p>
            </div>
          ) : hasSearched ? (
            searchResults.length > 0 ? (
              <div className="p-2">
                {searchResults.map((customer) => (
                  <div
                    key={customer.id}
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-md transition-colors border-b last:border-b-0"
                  >
                    <div
                      className="flex-1 cursor-pointer"
                      onClick={() => handleSelectCustomer(customer)}
                    >
                      <h3 className="font-medium text-gray-800 text-sm">
                        {customer.name}
                      </h3>
                      {customer.email && (
                        <p className="text-xs text-gray-600">
                          {customer.email}
                        </p>
                      )}
                      {customer.phone && (
                        <p className="text-xs text-gray-600">
                          {customer.phone}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-1 ml-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditCustomer(customer);
                          handleClose();
                        }}
                        className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteCustomer(customer.id);
                        }}
                        className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 p-4">
                <User size={48} className="mb-3 text-gray-300" />
                <p className="text-sm text-center mb-4">
                  No se han encontrado clientes que coincidan con su búsqueda "
                  {searchTerm}"
                </p>
                <button
                  onClick={handleAddCustomer}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
                >
                  <Plus size={16} />
                  Añadir Nuevo Cliente
                </button>
              </div>
            )
          ) : null}
        </div>

        {/* Footer */}
        {searchTerm.trim() && !isLoading && (
          <div className="p-3 border-t flex-shrink-0">
            <button
              onClick={handleAddCustomer}
              className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors text-sm"
            >
              <Plus size={16} />
              Añadir Nuevo Cliente
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
