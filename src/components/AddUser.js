import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, updateUser } from "../redux/usersSlice";

export default function AddUser({ editingUser, setEditingUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
      setCompany(editingUser.company?.name || "");
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Name and Email required!");

    if (editingUser) {
      dispatch(updateUser({ id: editingUser.id, name, email, company: { name: company } }));
      setEditingUser(null);
    } else {
      dispatch(addUser({ id: Date.now(), name, email, company: { name: company || "Local User" } }));
    }

    setName(""); setEmail(""); setCompany("");
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="mb-6 p-6 bg-white shadow-md rounded-lg flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-3"
    >
      <input 
        value={name} 
        onChange={e => setName(e.target.value)} 
        placeholder="Name" 
        className="flex-1 border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input 
        value={email} 
        onChange={e => setEmail(e.target.value)} 
        placeholder="Email" 
        className="flex-1 border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input 
        value={company} 
        onChange={e => setCompany(e.target.value)} 
        placeholder="Company" 
        className="flex-1 border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button 
        type="submit" 
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-200"
      >
        {editingUser ? "Update" : "Add"}
      </button>
    </form>
  );
}
