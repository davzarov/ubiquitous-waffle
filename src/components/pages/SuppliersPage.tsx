import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Truck, Phone, Mail, MapPin, Star } from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  rating: number;
  totalOrders: number;
  lastOrderDate?: Date;
  status: 'active' | 'inactive';
}

export const SuppliersPage: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: '1',
      name: 'Fresh Farm Co.',
      contactPerson: 'John Farmer',
      email: 'orders@freshfarm.com',
      phone: '(555) 123-4567',
      address: '123 Farm Road, Rural County, State 12345',
      category: 'Produce',
      rating: 4.8,
      totalOrders: 45,
      lastOrderDate: new Date('2024-01-10'),
      status: 'active',
    },
    {
      id: '2',
      name: 'Dairy Direct',
      contactPerson: 'Sarah Milk',
      email: 'supply@dairydirect.com',
      phone: '(555) 987-6543',
      address: '456 Dairy Lane, Milk City, State 67890',
      category: 'Dairy',
      rating: 4.5,
      totalOrders: 32,
      lastOrderDate: new Date('2024-01-12'),
      status: 'active',
    },
    {
      id: '3',
      name: 'Grain Supply Inc.',
      contactPerson: 'Mike Wheat',
      email: 'orders@grainsupply.com',
      phone: '(555) 555-0123',
      address: '789 Grain Street, Wheat Town, State 11111',
      category: 'Grains',
      rating: 4.2,
      totalOrders: 28,
      lastOrderDate: new Date('2024-01-08'),
      status: 'active',
    },
    {
      id: '4',
      name: 'Mediterranean Imports',
      contactPerson: 'Anna Olive',
      email: 'info@medimports.com',
      phone: '(555) 444-0987',
      address: '321 Import Blvd, Port City, State 22222',
      category: 'Specialty',
      rating: 4.9,
      totalOrders: 18,
      lastOrderDate: new Date('2024-01-14'),
      status: 'active',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(suppliers.map(s => s.category))];

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || supplier.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Supplier Management</h1>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            <Plus size={16} />
            Add Supplier
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search suppliers by name, contact, or category..."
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
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSuppliers.map(supplier => (
            <div key={supplier.id} className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Truck size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
                    <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                      {supplier.category}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button className="p-1 text-gray-500 hover:text-blue-600 transition-colors">
                    <Edit size={16} />
                  </button>
                  <button className="p-1 text-gray-500 hover:text-red-600 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={14} />
                  <span className="truncate">{supplier.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={14} />
                  <span>{supplier.phone}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-2">{supplier.address}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  {renderStars(supplier.rating)}
                  <span className="text-gray-600 ml-1">{supplier.rating}</span>
                </div>
                <span className="text-gray-600">{supplier.totalOrders} orders</span>
              </div>

              <div className="mt-3 pt-3 border-t text-xs text-gray-500">
                Contact: {supplier.contactPerson} • 
                Last order: {supplier.lastOrderDate?.toLocaleDateString() || 'Never'}
              </div>
            </div>
          ))}
        </div>

        {filteredSuppliers.length === 0 && (
          <div className="text-center py-12">
            <Truck className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No suppliers found</p>
          </div>
        )}
      </div>
    </div>
  );
};