import React, { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { POSPage } from "./components/POSPage";
import { UsersPage } from "./components/pages/UsersPage";
import { CustomersPage } from "./components/pages/CustomersPage";
import { IngredientsPage } from "./components/pages/IngredientsPage";
import { SuppliersPage } from "./components/pages/SuppliersPage";
import { PurchasesPage } from "./components/pages/PurchasesPage";
import { MenuPage } from "./components/pages/MenuPage";

function App() {
  const [currentPage, setCurrentPage] = useState("pos");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "pos":
        return <POSPage />;
      case "users":
        return <UsersPage />;
      case "customers":
        return <CustomersPage />;
      case "ingredients":
        return <IngredientsPage />;
      case "suppliers":
        return <SuppliersPage />;
      case "purchases":
        return <PurchasesPage />;
      case "menu":
        return <MenuPage />;
      default:
        return <POSPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        {renderCurrentPage()}
      </div>
    </div>
  );
}

export default App;
