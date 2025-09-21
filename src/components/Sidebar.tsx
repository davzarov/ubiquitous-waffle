import {
  ChevronLeft,
  ChevronRight,
  Home,
  Menu as MenuIcon,
  Package,
  ShoppingCart,
  Store,
  Truck,
  UserCheck,
  Users,
} from "lucide-react";
import React from "react";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggle,
  currentPage,
  onPageChange,
}) => {
  const navigationItems = [
    { id: "pos", label: "Punto de Ventas", icon: Store },
    { id: "users", label: "Usuarios", icon: Users },
    { id: "customers", label: "Clientes", icon: UserCheck },
    { id: "ingredients", label: "Inventario", icon: Package },
    { id: "suppliers", label: "Proveedores", icon: Truck },
    { id: "purchases", label: "Compras", icon: ShoppingCart },
    { id: "menu", label: "Menu", icon: MenuIcon },
  ];

  return (
    <div
      className={`bg-gray-900 text-white transition-all duration-300 flex-shrink-0 ${
        isCollapsed ? "w-12" : "w-64"
      }`}
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="p-3 border-b border-gray-700 flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Home className="text-blue-400" size={20} />
              <h1 className="font-bold text-sm">Amilcar</h1>
            </div>
          )}
          <button
            onClick={onToggle}
            className="p-1 rounded hover:bg-gray-700 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight size={16} />
            ) : (
              <ChevronLeft size={16} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2">
          <ul className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => onPageChange(item.id)}
                    className={`w-full flex items-center gap-3 p-2 rounded-md transition-colors text-left ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-gray-300 hover:bg-gray-700 hover:text-white"
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <Icon size={16} className="flex-shrink-0" />
                    {!isCollapsed && (
                      <span className="text-sm font-medium">{item.label}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
};
