import React, { useState } from "react";
import { Plus, Search, Edit, Trash2, Package } from "lucide-react";
import { Product } from "../types";

interface ProductGridProps {
  products: Product[];
  onAddToOrder: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onAddProduct: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onAddToOrder,
  onEditProduct,
  onDeleteProduct,
  onAddProduct,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-white border-r border-gray-200 h-full flex flex-col">
      <div className="p-3 border-b flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-800">Productos</h2>
          <button
            onClick={onAddProduct}
            className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors text-sm"
          >
            <Plus size={16} />
            Añadir Producto
          </button>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-1.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "all" ? "Todas" : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        <div className="grid grid-cols-2 xl:grid-cols-3 gap-2">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gray-50 rounded-md p-3 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-800 truncate text-sm">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-600 mb-1">
                    {product.category}
                  </p>
                  <p className="text-sm font-semibold text-green-600">
                    {/* ₲ {product.price.toFixed(2)} */}₲ {product.price}
                  </p>
                </div>
                <div className="flex gap-1 ml-2 flex-shrink-0">
                  <button
                    onClick={() => onEditProduct(product)}
                    className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Edit size={12} />
                  </button>
                  <button
                    onClick={() => onDeleteProduct(product.id)}
                    className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>

              {product.description && (
                <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                  {product.description}
                </p>
              )}

              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    product.inStock
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {product.inStock ? "Disponible" : "Agotado"}
                </span>
                <button
                  onClick={() => onAddToOrder(product)}
                  disabled={!product.inStock}
                  className="flex items-center gap-1 bg-blue-600 text-white px-2 py-1 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed text-xs"
                >
                  <Plus size={12} />
                  Agregar
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-8">
            <Package className="mx-auto text-gray-400 mb-3" size={40} />
            <p className="text-gray-600 text-sm">No se encontraron productos</p>
          </div>
        )}
      </div>
    </div>
  );
};
