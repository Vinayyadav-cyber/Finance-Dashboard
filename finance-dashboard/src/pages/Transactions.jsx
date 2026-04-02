import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function Transactions() {
  const {
    filteredTransactions,
    role,
    search,
    setSearch,
    filter,
    setFilter,
    addTransaction,
    updateTransaction,
    deleteTransaction
  } = useContext(AppContext);

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense"
  });

  const handleAdd = () => {
    if (!form.amount || !form.category) {
      alert("Fill all fields");
      return;
    }

    addTransaction({
      date: new Date().toISOString().split("T")[0],
      amount: Number(form.amount),
      category: form.category,
      type: form.type
    });

    setForm({ amount: "", category: "", type: "expense" });
  };

  const handleEdit = (t) => {
    const newAmount = prompt("Amount:", t.amount);
    const newCategory = prompt("Category:", t.category);
    const newType = prompt("Type (income/expense):", t.type);

    if (!newAmount || !newCategory || !newType) return;

    const typeLower = newType.toLowerCase().trim();
    if (typeLower !== "income" && typeLower !== "expense") {
      alert("Invalid type");
      return;
    }

    updateTransaction(t.id, {
      amount: Number(newAmount),
      category: newCategory,
      type: typeLower
    });
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-800 dark:text-white min-h-screen transition-colors duration-300">

      <h2 className="text-2xl font-bold mb-4">Transactions</h2>

     
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          placeholder="Search..."
          className="border p-2 rounded w-full md:w-1/3 
          dark:bg-gray-900 dark:border-gray-600 transition-colors duration-300"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e)=>setFilter(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4 
          dark:bg-gray-900 dark:border-gray-600 transition-colors duration-300"
        >
          <option value="">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

     
      {role === "admin" && (
        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow mb-6 flex flex-col md:flex-row gap-3 transition-colors duration-300">

          <input
            placeholder="Amount"
            className="border p-2 rounded 
            dark:bg-gray-800 dark:border-gray-600"
            value={form.amount}
            onChange={(e)=>setForm({...form, amount:e.target.value})}
          />

          <input
            placeholder="Category"
            className="border p-2 rounded 
            dark:bg-gray-800 dark:border-gray-600"
            value={form.category}
            onChange={(e)=>setForm({...form, category:e.target.value})}
          />

          <select
            className="border p-2 rounded 
            dark:bg-gray-800 dark:border-gray-600"
            value={form.type}
            onChange={(e)=>setForm({...form, type:e.target.value})}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      )}

      
      {filteredTransactions.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500 dark:text-gray-400">
            No transactions found
          </p>
        </div>
      ) : (

       
        <div className="bg-white dark:bg-gray-900 rounded shadow overflow-x-auto transition-colors duration-300">

          <table className="w-full">

            <thead className="bg-gray-200 dark:bg-gray-700 transition-colors duration-300">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Category</th>
                <th className="p-3">Type</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map(t => (
                <tr key={t.id} className="border-t dark:border-gray-700">

                  <td className="p-3">{t.date}</td>

                  <td className="p-3 font-semibold">
                    ₹{t.amount}
                  </td>

                  <td className="p-3">{t.category}</td>

                  <td className="p-3">
                    <span className={t.type === "income"
                      ? "text-green-600 font-semibold"
                      : "text-red-500 font-semibold"}>
                      {t.type}
                    </span>
                  </td>

                  <td className="p-3 flex gap-2">
                    {role === "admin" && (
                      <>
                        <button
                          onClick={()=>handleEdit(t)}
                          className="text-blue-600 hover:underline"
                        >
                          Edit
                        </button>

                        <button
                          onClick={()=>deleteTransaction(t.id)}
                          className="text-red-500 hover:underline"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}