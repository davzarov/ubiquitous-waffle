import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Package, AlertTriangle } from 'lucide-react';

interface Ingredient {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitCost: number;
  supplier: string;
  lastRestocked?: Date;
}

export const IngredientsPage: React.FC = () => {
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    {
      id: '1',
      name: 'Tomatoes',
      category: 'Vegetables',
      unit: 'lbs',
      currentStock: 25,
      minStock: 10,
      maxStock: 50,
      unitCost: 2.50,
      supplier: 'Fresh Farm Co.',
      lastRestocked: new Date('2024-01-10'),
    },
    {
      id: '2',
      name: 'Mozzarella Cheese',
      category: 'Dairy',
      unit: 'lbs',
      currentStock: 8,
      minStock: 15,
      maxStock: 40,
      unitCost: 4.75,
      supplier: 'Dairy Direct',
      lastRestocked: new Date('2024-01-12'),
    },
    {
      id: '3',
      name: 'Flour',
      category: 'Grains',
      unit: 'lbs',
      currentStock: 45,
      minStock: 20,
      maxStock: 100,
      unitCost: 1.25,
      supplier: 'Grain Supply Inc.',
      lastRestocked: new Date('2024-01-08'),
    },
    {
      id: '4',
      name: 'Olive Oil',
      category: 'Oils',
      unit: 'bottles',
      currentStock: 12,
      minStock: 8,
      maxStock: 25,
      unitCost: 8.99,
      supplier: 'Mediterranean Imports',
      lastRestocked: new Date('2024-01-14'),
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(ingredients.map(i => i.category))];

  const filteredIngredients = ingredients.filter(ingredient => {
    const matchesSearch = ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ingredient.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || ingredient.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStockStatus = (ingredient: Ingredient) => {
    if (ingredient.currentStock <= ingredient.minStock) {
      return { status: 'low', color: 'text-red-600', bg: 'bg-red-100' };
    } else if (ingredient.currentStock >= ingredient.maxStock * 0.8) {
      return { status: 'high', color: 'text-green-600', bg: 'bg-green-100' };
    }
    return { status: 'normal', color: 'text-yellow-600', bg: 'bg-yellow-100' };
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Ingredient Management</h1>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            <Plus size={16} />
            Add Ingredient
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search ingredients or suppliers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="bg-white rounded-lg border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ingredient</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Cost</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Restocked</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredIngredients.map(ingredient => {
                  const stockStatus = getStockStatus(ingredient);
                  return (
                    <tr key={ingredient.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <Package size={16} className="text-gray-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{ingredient.name}</div>
                            <div className="text-sm text-gray-500">{ingredient.unit}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                          {ingredient.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${stockStatus.bg} ${stockStatus.color}`}>
                            {ingredient.currentStock} {ingredient.unit}
                          </span>
                          {ingredient.currentStock <= ingredient.minStock && (
                            <AlertTriangle size={16} className="text-red-500" />
                          )}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Min: {ingredient.minStock} | Max: {ingredient.maxStock}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        ${ingredient.unitCost.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {ingredient.supplier}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {ingredient.lastRestocked?.toLocaleDateString() || 'Never'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button className="p-1 text-gray-500 hover:text-blue-600 transition-colors">
                            <Edit size={16} />
                          </button>
                          <button className="p-1 text-gray-500 hover:text-red-600 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};