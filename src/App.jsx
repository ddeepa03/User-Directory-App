import { useEffect, useState } from "react";
import Loading from "./Loading";
import Notfound from "./Notfound";
import "./App.css";

const API_URL = "http://localhost:4000/userlist"; 

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((u) => {
    const matchesName = u.name.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = filter === "all" || u.status === filter;
    return matchesName && matchesStatus;
  });

  return (
    <div className="app">
      <h1>User Directory</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search by name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select onChange={(e) => setFilter(e.target.value)} value={filter}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {loading ? (
        <Loading />
      ) : filteredUsers.length === 0 ? (
        <Notfound />
      ) : (
        <div className="user-grid">
          {filteredUsers.map((u) => (
            <div key={u.id} className="user-card">
              <h3>{u.name}</h3>
              <p><b>Role:</b> {u.role}</p>
              <p><b>Status:</b> {u.status}</p>
              <p><b>Joined:</b> {u.joined}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
