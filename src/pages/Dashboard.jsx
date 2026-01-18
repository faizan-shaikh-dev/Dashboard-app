import React, { useState, useMemo } from "react";
import Sidebar from "../components/Sidebar";
import ProductModal from "../components/ProductModal";
import DeleteModal from "../components/DeleteModal";
import { useProduct } from "../context/ProductContext";

const Dashboard = () => {
  const { products, removeProduct } = useProduct();
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      `${p.title} ${p.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-800">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed lg:relative z-50 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-6">
        {/* Mobile Header */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          <h1 className="text-xl font-bold text-zinc-800">
            Dashboard
          </h1>
          <div className="w-6"></div>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 ">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Product Management</h1>
            <p className="text-zinc-600 text-sm mt-1">
              {products.length} products • {filteredProducts.length} filtered
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Bar */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="
                  w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-lg
                  bg-white border border-zinc-300
                  text-zinc-800 placeholder-zinc-500
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  transition-colors
                "
              />
            </div>

            {/* Add Button */}
            <button
              onClick={() => {
                setEditData(null);
                setShowModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-lg text-sm font-semibold text-white flex items-center justify-center gap-2 shadow-sm hover:shadow transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
              </svg>
              Add Product
            </button>
          </div>
        </div>

        {/* Mobile Add Button */}
        <div className="lg:hidden flex justify-end mb-4">
          <button
            onClick={() => {
              setEditData(null);
              setShowModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2.5 rounded-lg text-sm font-semibold text-white flex items-center gap-2 shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
            </svg>
            Add Product
          </button>
        </div>

        {/* Products Grid (Mobile) */}
        <div className="lg:hidden space-y-4">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-zinc-200 shadow-sm">
              <svg className="w-16 h-16 text-zinc-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p className="text-zinc-600">No products found</p>
              <p className="text-sm text-zinc-500 mt-1">Try adjusting your search</p>
            </div>
          ) : (
            filteredProducts.map((p) => (
              <div key={p._id} className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm">
                <div className="flex gap-4">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-20 h-20 rounded-lg object-cover border border-zinc-200"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/80x80?text=No+Image";
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-zinc-800 truncate">{p.title}</h3>
                    <p className="text-sm text-zinc-600 mt-1">{p.category}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="font-bold text-lg text-zinc-800">₹{p.price}</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditData(p);
                            setShowModal(true);
                          }}
                          className="px-3 py-1.5 text-xs font-medium rounded-md bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteId(p._id)}
                          className="px-3 py-1.5 text-xs font-medium rounded-md bg-red-100 hover:bg-red-200 text-red-800 border border-red-300"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Products Table (Desktop) */}
        <div className="hidden lg:block overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-4 text-left text-zinc-700 font-semibold">Product</th>
                <th className="px-6 py-4 text-left text-zinc-700 font-semibold">Category</th>
                <th className="px-6 py-4 text-left text-zinc-700 font-semibold">Price</th>
                <th className="px-6 py-4 text-left text-zinc-700 font-semibold">Status</th>
                <th className="px-6 py-4 text-center text-zinc-700 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <div className="max-w-sm mx-auto">
                      <svg className="w-16 h-16 text-zinc-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      <h3 className="text-lg font-semibold text-zinc-800 mb-2">No products found</h3>
                      <p className="text-zinc-600">Try adjusting your search or add a new product</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p._id} className="border-t border-zinc-100 hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-12 h-12 rounded-lg object-cover border border-zinc-200"
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/48x48?text=No+Image";
                          }}
                        />
                        <div>
                          <div className="font-medium text-zinc-800">{p.title}</div>
                          <div className="text-xs text-zinc-500">ID: {p._id?.slice(-8)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-lg text-zinc-800">₹{p.price}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setEditData(p);
                            setShowModal(true);
                          }}
                          className="px-4 py-2 text-sm font-medium rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300 flex items-center gap-2 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                          </svg>
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteId(p._id)}
                          className="px-4 py-2 text-sm font-medium rounded-lg bg-red-100 hover:bg-red-200 text-red-800 border border-red-300 flex items-center gap-2 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                          </svg>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Modals */}
        {showModal && (
          <ProductModal
            editData={editData}
            onClose={() => {
              setShowModal(false);
              setEditData(null);
            }}
          />
        )}

        {deleteId && (
          <DeleteModal
            onClose={() => setDeleteId(null)}
            onConfirm={() => {
              removeProduct(deleteId);
              setDeleteId(null);
            }}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;