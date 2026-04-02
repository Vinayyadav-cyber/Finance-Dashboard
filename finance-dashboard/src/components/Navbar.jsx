import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Navbar() {
  const { role, setRole, darkMode, setDarkMode } = useContext(AppContext);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white shadow px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-3 transition">

      <h1 className="font-bold text-lg">Finance Dashboard</h1>

      <div className="flex gap-4 items-center flex-wrap">
        <Link to="/">Dashboard</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/insights">Insights</Link>

        <select
          value={role}
          onChange={(e)=>setRole(e.target.value)}
          className="border p-1 rounded dark:bg-gray-800 dark:border-gray-600"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

      
        <button
          onClick={()=>setDarkMode(!darkMode)}
          className="border px-3 py-1 rounded dark:border-gray-600"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </div>
  );
}