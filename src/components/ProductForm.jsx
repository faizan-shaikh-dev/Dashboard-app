// import React, { useEffect, useState } from "react";

// const ProductForm = ({ onSubmit, editing, setEditing }) => {
//   const [form, setForm] = useState({
//     title: "",
//     price: "",
//     image: "",
//     category: "",
//   });

//   useEffect(() => {
//     if (editing) setForm(editing);
//   }, [editing]);

//   const submit = (e) => {
//     e.preventDefault();
//     onSubmit(form);
//     setEditing(null);
//     setForm({ title: "", price: "", image: "", category: "" });
//   };

//   return (
//     <form onSubmit={submit} className="bg-zinc-900 p-4 rounded space-y-3">
//       {Object.keys(form).map((key) => (
//         <input
//           key={key}
//           className="input"
//           placeholder={key}
//           value={form[key]}
//           onChange={(e) =>
//             setForm({ ...form, [key]: e.target.value })
//           }
//         />
//       ))}
//       <button className="bg-blue-600 p-2 rounded w-full">
//         {editing ? "Update" : "Add"} Product
//       </button>
//     </form>
//   );
// };

// export default ProductForm;
