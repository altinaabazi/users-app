import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import AddUser from "../components/AddUser";
import UserList from "../components/UserList";
import SearchBar from "../components/SearchBar";
import { setUsers, deleteUser } from "../redux/usersSlice";

export default function HomePage() {
  const dispatch = useDispatch();
  const users = useSelector(s => s.users);
  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc"); // asc/desc

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res=>res.json())
      .then(data=>dispatch(setUsers(data)));
  }, [dispatch]);

  const filteredUsers = users
    .filter(u => u.name.toLowerCase().includes(search.toLowerCase()) 
              || u.email.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === "asc") return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <AddUser editingUser={editingUser} setEditingUser={setEditingUser}/>
      <SearchBar search={search} setSearch={setSearch}/>
      <button 
        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        onClick={()=>setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
      >
        Sort by Name {sortOrder === "asc" ? "▲" : "▼"}
      </button>
      <UserList users={filteredUsers} onEdit={setEditingUser} onDelete={(id)=>dispatch(deleteUser(id))}/>
    </div>
  );
}
