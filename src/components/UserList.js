import React from "react";
import { useNavigate } from "react-router-dom";

export default function UserList({ users, onEdit, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <div
          key={user.id}
          className="bg-white shadow-md rounded-lg p-4 flex justify-between items-center hover:shadow-lg transition-shadow duration-300"
        >
          <div
            className="cursor-pointer"
            onClick={() => navigate(`/user/${user.id}`)}
          >
            <h4 className="text-lg font-semibold text-gray-800">{user.name}</h4>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-gray-500 text-sm">{user.company?.name || "No Company"}</p>
          </div>
          <div className="flex space-x-2">
            <button
              className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition-colors duration-200"
              onClick={() => onEdit(user)}
            >
              Edit
            </button>
            <button
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors duration-200"
              onClick={() => onDelete(user.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
