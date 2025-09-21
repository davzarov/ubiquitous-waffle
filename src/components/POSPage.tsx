import { Receipt } from "lucide-react";
import React, { useEffect, useState } from "react";
import { sampleCustomers, sampleDiscounts } from "../samples";
import { Customer, Discount, OrderItem, OrderType, Product } from "../types";
import { CheckoutPanel } from "./CheckoutPanel";
import { CustomerModal } from "./CustomerModal";
import { DiscountModal } from "./DiscountModal";
import { OrderPanel } from "./OrderPanel";
import { ProductGrid } from "./ProductGrid";
import { ProductModal } from "./ProductModal";

export const POSPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers);
  const [discounts, setDiscounts] = useState<Discount[]>(
    sampleDiscounts as Discount[]
  );
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null
  );

  const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(
    null
  );

  const [orderType, setOrderType] = useState<OrderType>("takeout");

  const [orderDetails, setOrderDetails] = useState({
    tableNumber: "",
    deliveryAddress: "",
    mapLink: "",
    specialInstructions: "",
  });

  // Modal states
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [customerModalOpen, setCustomerModalOpen] = useState(false);
  const [discountModalOpen, setDiscountModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();
  const [editingCustomer, setEditingCustomer] = useState<
    Customer | undefined
  >();
  const [editingDiscount, setEditingDiscount] = useState<
    Discount | undefined
  >();

  // Calculations
  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const taxRate = 0.1; // 10% tax

  // Calculate discount
  let discountAmount = 0;
  if (selectedDiscount && selectedDiscount.isActive) {
    if (
      selectedDiscount.minOrderAmount &&
      subtotal < selectedDiscount.minOrderAmount
    ) {
      // Don't apply discount if minimum order amount not met
      discountAmount = 0;
    } else {
      if (selectedDiscount.type === "percentage") {
        discountAmount = subtotal * (selectedDiscount.value / 100);
      } else {
        discountAmount = selectedDiscount.value;
      }

      // Apply maximum discount limit if set
      if (
        selectedDiscount.maxDiscountAmount &&
        discountAmount > selectedDiscount.maxDiscountAmount
      ) {
        discountAmount = selectedDiscount.maxDiscountAmount;
      }

      // Ensure discount doesn't exceed subtotal
      if (discountAmount > subtotal) {
        discountAmount = subtotal;
      }
    }
  }

  const discountedSubtotal = subtotal - discountAmount;
  const tax = discountedSubtotal * taxRate;
  const total = discountedSubtotal + tax;

  const getProducts = () => {
    fetch("data.json", {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    })
      .then(function (response) {
        console.log(response);
        return response.json();
      })
      .then(function (data) {
        setProducts(data);
      });
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Product management
  const handleAddProduct = () => {
    setEditingProduct(undefined);
    setProductModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductModalOpen(true);
  };

  const handleSaveProduct = (productData: Omit<Product, "id">) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? { ...productData, id: editingProduct.id }
            : p
        )
      );
    } else {
      const newProduct: Product = {
        ...productData,
        id: Date.now().toString(),
      };
      setProducts((prev) => [...prev, newProduct]);
    }
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm("¿Está seguro de eliminar este producto?")) {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setOrderItems((prev) =>
        prev.filter((item) => item.product.id !== productId)
      );
    }
  };

  // Customer management
  const handleAddCustomer = () => {
    setEditingCustomer(undefined);
    setCustomerModalOpen(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setCustomerModalOpen(true);
  };

  const handleSaveCustomer = (customerData: Omit<Customer, "id">) => {
    if (editingCustomer) {
      const updatedCustomer = { ...customerData, id: editingCustomer.id };
      setCustomers((prev) =>
        prev.map((c) => (c.id === editingCustomer.id ? updatedCustomer : c))
      );
      if (selectedCustomer?.id === editingCustomer.id) {
        setSelectedCustomer(updatedCustomer);
      }
    } else {
      const newCustomer: Customer = {
        ...customerData,
        id: Date.now().toString(),
      };
      setCustomers((prev) => [...prev, newCustomer]);
    }
  };

  const handleDeleteCustomer = (customerId: string) => {
    if (confirm("¿Está seguro de eliminar este cliente?")) {
      setCustomers((prev) => prev.filter((c) => c.id !== customerId));
      if (selectedCustomer?.id === customerId) {
        setSelectedCustomer(null);
      }
    }
  };

  // Discount management
  const handleAddDiscount = () => {
    setEditingDiscount(undefined);
    setDiscountModalOpen(true);
  };

  const handleEditDiscount = (discount: Discount) => {
    setEditingDiscount(discount);
    setDiscountModalOpen(true);
  };

  const handleSaveDiscount = (discountData: Omit<Discount, "id">) => {
    if (editingDiscount) {
      const updatedDiscount = { ...discountData, id: editingDiscount.id };
      setDiscounts((prev) =>
        prev.map((d) => (d.id === editingDiscount.id ? updatedDiscount : d))
      );
      if (selectedDiscount?.id === editingDiscount.id) {
        setSelectedDiscount(updatedDiscount);
      }
    } else {
      const newDiscount: Discount = {
        ...discountData,
        id: Date.now().toString(),
      };
      setDiscounts((prev) => [...prev, newDiscount]);
    }
  };

  const handleDeleteDiscount = (discountId: string) => {
    if (confirm("¿Está seguro de eliminar este descuento?")) {
      setDiscounts((prev) => prev.filter((d) => d.id !== discountId));
      if (selectedDiscount?.id === discountId) {
        setSelectedDiscount(null);
      }
    }
  };

  // Order management
  const handleAddToOrder = (product: Product) => {
    const existingItem = orderItems.find(
      (item) => item.product.id === product.id
    );
    if (existingItem) {
      setOrderItems((prev) =>
        prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setOrderItems((prev) => [...prev, { product, quantity: 1 }]);
    }
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setOrderItems((prev) =>
        prev.filter((item) => item.product.id !== productId)
      );
    } else {
      setOrderItems((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const handleRemoveItem = (productId: string) => {
    setOrderItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  };

  const handleClearOrder = () => {
    if (confirm("¿Estás seguro de que quieres borrar todo el pedido?")) {
      setOrderItems([]);
    }
  };

  const handleProcessOrder = () => {
    if (orderItems.length === 0) return;

    const orderData = {
      items: orderItems,
      customer: selectedCustomer,
      orderType,
      orderDetails,
      subtotal,
      tax,
      total,
    };

    console.log("Procesando pedido:", orderData);
    alert("El pedido fue procesado exitosamente!");

    // Reset order
    setOrderItems([]);
    setSelectedCustomer(null);
    setSelectedDiscount(null);
    setOrderDetails({
      tableNumber: "",
      deliveryAddress: "",
      mapLink: "",
      specialInstructions: "",
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b flex-shrink-0">
        <div className="px-2">
          <div className="flex justify-between items-center py-2">
            <h1 className="text-lg font-bold text-gray-900">Punto de Ventas</h1>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Receipt size={14} />
              <span>Pedido #{Date.now().toString().slice(-6)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        <div className="flex-1 grid grid-cols-12 h-full">
          {/* Product Grid */}
          <div className="col-span-6 border-r border-gray-200 overflow-y-auto">
            <ProductGrid
              products={products}
              onAddToOrder={handleAddToOrder}
              onEditProduct={handleEditProduct}
              onDeleteProduct={handleDeleteProduct}
              onAddProduct={handleAddProduct}
            />
          </div>

          {/* Order Panel */}
          <div className="col-span-3 border-r border-gray-200">
            <OrderPanel
              orderItems={orderItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearOrder={handleClearOrder}
              subtotal={subtotal}
              tax={tax}
              discount={discountAmount}
              total={total}
              selectedDiscount={selectedDiscount}
            />
          </div>

          {/* Checkout Panel */}
          <div className="col-span-3">
            <CheckoutPanel
              customers={customers}
              selectedCustomer={selectedCustomer}
              onSelectCustomer={setSelectedCustomer}
              onAddCustomer={handleAddCustomer}
              onEditCustomer={handleEditCustomer}
              onDeleteCustomer={handleDeleteCustomer}
              discounts={discounts}
              selectedDiscount={selectedDiscount}
              onSelectDiscount={setSelectedDiscount}
              onAddDiscount={handleAddDiscount}
              onEditDiscount={handleEditDiscount}
              onDeleteDiscount={handleDeleteDiscount}
              orderItems={orderItems}
              orderType={orderType}
              onOrderTypeChange={setOrderType}
              orderDetails={orderDetails}
              onOrderDetailsChange={setOrderDetails}
              onProcessOrder={handleProcessOrder}
              total={total}
            />
          </div>
        </div>
      </main>

      {/* Modals */}
      <ProductModal
        isOpen={productModalOpen}
        onClose={() => setProductModalOpen(false)}
        onSave={handleSaveProduct}
        product={editingProduct}
      />

      <CustomerModal
        isOpen={customerModalOpen}
        onClose={() => setCustomerModalOpen(false)}
        onSave={handleSaveCustomer}
        customer={editingCustomer}
      />

      <DiscountModal
        isOpen={discountModalOpen}
        onClose={() => setDiscountModalOpen(false)}
        onSave={handleSaveDiscount}
        discount={editingDiscount}
      />
    </div>
  );
};
