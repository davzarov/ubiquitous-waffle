import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, ShoppingCart, Calendar, DollarSign, Package } from 'lucide-react';

interface Purchase {
  id: string;
  orderNumber: string;
  supplier: string;
  orderDate: Date;
  deliveryDate?: Date;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  items: {
    ingredient: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  total: number;
}

export const PurchasesPage: React.FC = () => {
  const [purchases, setPurchases] = useState<Purchase[]>([
    {
      id: '1',
      orderNumber: 'PO-2024-001',
      supplier: 'Fresh Farm Co.',
      orderDate: new Date('2024-01-10'),
      deliveryDate: new Date('2024-01-12'),
      status: 'delivered',
      items: [
        { ingredient: 'Tomatoes', quantity: 20, unit: 'lbs', unitPrice: 2.50, total: 50.00 },
        { ingredient: 'Lettuce', quantity: 15, unit: 'heads', unitPrice: 1.75, total: 26.25 },
      ],
      subtotal: 76.25,
      tax: 6.10,
      total: 82.35,
    },
    {
      id: '2',
      orderNumber: 'PO-2024-002',
      supplier: 'Dairy Direct',
      orderDate: new Date('2024-01-12'),
      deliveryDate: new Date('2024-01-14'),
      status: 'confirmed',
      items: [
        { ingredient: 'Mozzarella Cheese', quantity: 10, unit: 'lbs', unitPrice: 4.75, total: 47.50 },
        { ingredient: 'Parmesan Cheese', quantity: 5, unit: 'lbs', unitPrice: 8.99, total: 44.95 },
      ],
      subtotal: 92.45,
      tax: 7.40,
      total: 99.85,
    },
    {
      id: '3',
      orderNumber: 'PO-2024-003',
      supplier: 'Grain Supply Inc.',
      orderDate: new Date('2024-01-14'),
      status: 'pending',
      items: [
        { ingredient: 'Flour', quantity: 50, unit: 'lbs', unitPrice: 1.25, total: 62.50 },
        { ingredient: 'Sugar', quantity: 25, unit: 'lbs', unitPrice: 2.10, total: 52.50 },
      ],
      subtotal: 115.00,
      tax: 9.20,
      total: 124.20,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const statuses = ['all', 'pending', 'confirmed', 'delivered', 'cancelled'];

  const filteredPurchases = purchases.filter(purchase => {
    const matchesSearch = purchase.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         purchase.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || purchase.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Purchase Management</h1>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            <Plus size={16} />
            New Purchase Order
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by order number or supplier..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {statuses.map(status => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {filteredPurchases.map(purchase => (
            <div key={purchase.id} className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <ShoppingCart size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{purchase.orderNumber}</h3>
                    <p className="text-gray-600">{purchase.supplier}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusBadge(purchase.status)}`}>
                    {purchase.status.charAt(0).toUpperCase() + purchase.status.slice(1)}
                  </span>
                  <div className="flex gap-1">
                    <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
                      <Edit size={16} />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-red-600 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar size={16} />
                  <span>Ordered: {purchase.orderDate.toLocaleDateString()}</span>
                </div>
                {purchase.deliveryDate && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Package size={16} />
                    <span>Delivery: {purchase.deliveryDate.toLocaleDateString()}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <DollarSign size={16} />
                  <span className="font-semibold">${purchase.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-2">Items ({purchase.items.length})</h4>
                <div className="space-y-2">
                  {purchase.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <span className="text-gray-900">
                        {item.ingredient} - {item.quantity} {item.unit}
                      </span>
                      <span className="text-gray-600">
                        ${item.unitPrice.toFixed(2)} × {item.quantity} = ${item.total.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal: ${purchase.subtotal.toFixed(2)} + Tax: ${purchase.tax.toFixed(2)}</span>
                  <span className="font-semibold text-gray-900">Total: ${purchase.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPurchases.length === 0 && (
          <div className="text-center py-12">
            <ShoppingCart className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No purchase orders found</p>
          </div>
        )}
      </div>
    </div>
  );
};