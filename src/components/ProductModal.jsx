import React, { useEffect, useState } from "react";
import { useProduct } from "../context/ProductContext";
import toast from "react-hot-toast";

const ProductModal = ({ onClose, editData }) => {
  const { createProduct, editProduct } = useProduct();
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    if (editData) {
      setForm({
        title: editData.title || "",
        price: editData.price || "",
        category: editData.category || "",
        image: editData.image || "",
        description: editData.description || "",
      });
    }
  }, [editData]);

  const submit = (e) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.category || !form.image) {
      toast.error("Please fill all required fields");
      return;
    }

    if (editData) {
      editProduct(editData._id, form);
      toast.success("Product updated successfully!");
    } else {
      createProduct({ ...form, price: Number(form.price) });
      toast.success("Product added successfully!");
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-lg bg-white border border-zinc-200 rounded-xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="p-6 border-b border-zinc-200 bg-white sticky top-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={editData ? "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" : "M12 4v16m8-8H4"}></path>
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-zinc-800">
                  {editData ? "Edit Product" : "Add New Product"}
                </h2>
                <p className="text-sm text-zinc-600">
                  {editData ? "Update product details" : "Add a new product to your store"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-zinc-100 transition-colors"
            >
              <svg className="w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Form Fields */}
        <div className="p-6 space-y-5">
          {[
            { key: "title", label: "Product Title", type: "text", placeholder: "Enter product title", required: true },
            { key: "category", label: "Category", type: "text", placeholder: "e.g., Electronics, Fashion", required: true },
            { key: "price", label: "Price (₹)", type: "number", placeholder: "0.00", required: true },
            { key: "image", label: "Image URL", type: "text", placeholder: "https://example.com/image.jpg", required: true },
            { key: "description", label: "Description", type: "textarea", placeholder: "Enter product description...", required: false },
          ].map((field) => (
            <div key={field.key} className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  rows="3"
                  className="w-full px-4 py-3 rounded-lg bg-zinc-50 border border-zinc-300 text-zinc-800 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                />
              ) : (
                <input
                  type={field.type}
                  className="w-full px-4 py-3 rounded-lg bg-zinc-50 border border-zinc-300 text-zinc-800 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  required={field.required}
                />
              )}
            </div>
          ))}

          {/* Image Preview */}
          {form.image && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">Image Preview</label>
              <div className="relative rounded-lg overflow-hidden border border-zinc-300 bg-zinc-50">
                <img
                  src={form.image}
                  alt="Preview"
                  className="w-full h-48 object-contain bg-white"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/400x200?text=Invalid+Image+URL";
                    e.target.className = "w-full h-48 object-contain bg-zinc-100";
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-zinc-200 bg-zinc-50">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-6 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-medium border border-zinc-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-6 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm hover:shadow transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={editData ? "M5 13l4 4L19 7" : "M12 4v16m8-8H4"}></path>
              </svg>
              {editData ? "Update Product" : "Add Product"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProductModal;