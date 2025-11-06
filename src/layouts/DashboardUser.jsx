import React from "react";
import UserMenu from "../components/UserMenu";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

const DashboardUser = () => {
  return (
    <section className="bg-white min-h-screen">
      <Header />
      <div className="container mx-auto p-3 pt-20 grid grid-cols-[250px,1fr] gap-6">
        <div className="py-4 sticky top-16 overflow-y-auto bg-white rounded-md shadow-sm border border-gray-200 h-[calc(100vh-4rem)]">
          <UserMenu />
        </div>

        <div className="bg-white rounded-md shadow-sm p-4">
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default DashboardUser;
