import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, ChefHat, DollarSign, Clock } from 'lucide-react';
import { Product } from '../../types';

export const MenuPage: React.FC = () => {
  const [menuItems, setMenuItems] = useState<Product[]>([
    { id: '1', name: 'Margherita Pizza', price: 12.99, category: 'Pizza', description: 'Fresh tomatoes, mozzarella, basil', inStock: true },
    { id: '2', name: 'Pepperoni Pizza', price: 14.99, category: 'Pizza', description: 'Pepperoni, mozzarella, tomato sauce', inStock: true },
    { id: '3', name: 'Caesar Salad', price: 8.99, category: 'Salads', description: 'Romaine lettuce, parmesan, croutons', inStock: true },
    { id: '4', name: 'Chicken Wings', price: 11.99, category: 'Appetizers', description: '8 pieces with choice of sauce', inStock: true },
    { id: '5', name: 'Coca Cola', price: 2.99, category: 'Beverages', description: 'Chilled soft drink', inStock: true },
    { id: '6', name: 'Garlic Bread', price: 6.99, category: 'Appetizers', description: 'Toasted bread with garlic butter', inStock: false },
    { id: '7', name: 'Spaghetti Carbonara', price: 16.99, category: 'Pasta', description: 'Creamy pasta with bacon and parmesan', inStock: true },
    { id: '8', name: 'Tiramisu', price: 7.99, category: 'Desserts', description: 'Classic Italian dessert with coffee and mascarpone', inStock: true },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(menuItems.map(item => item.category))];

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedItems = categories.reduce((acc, category) => {
    if (category === 'all') return acc;
    acc[category] = filteredItems.filter(item => item.category === category);
    return acc;
  }, {} as Record<string, Product[]>);

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            <Plus size={16} />
            Add Menu Item
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search menu items..."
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
        {selectedCategory === 'all' ? (
          // Show grouped by category
          <div className="space-y-8">
            {Object.entries(groupedItems).map(([category, items]) => (
              items.length > 0 && (
                <div key={category}>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <ChefHat size={20} />
                    {category}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {items.map(item => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        ) : (
          // Show filtered items
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredItems.map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <ChefHat className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No menu items found</p>
          </div>
        )}
      </div>
    </div>
  );
};

const MenuItemCard: React.FC<{ item: Product }> = ({ item }) => {
  return (
    <div className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
            {item.category}
          </span>
        </div>
        <div className="flex gap-1 ml-2">
          <button className="p-1 text-gray-500 hover:text-blue-600 transition-colors">
            <Edit size={16} />
          </button>
          <button className="p-1 text-gray-500 hover:text-red-600 transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {item.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-green-600 font-semibold">
          <DollarSign size={16} />
          <span>{item.price.toFixed(2)}</span>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          item.inStock 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {item.inStock ? 'Available' : 'Out of Stock'}
        </span>
      </div>
    </div>
  );
};