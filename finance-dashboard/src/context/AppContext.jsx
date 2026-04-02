import { createContext, useState, useEffect } from "react";
import { transactionsData } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem("transactions")) || transactionsData
  );

  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

 
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));

    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const addTransaction = (tx) => {
    setTransactions([...transactions, { ...tx, id: Date.now() }]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(transactions.map(t =>
      t.id === id ? { ...t, ...updatedData } : t
    ));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const filteredTransactions = transactions
    .filter(t => t.category.toLowerCase().includes(search.toLowerCase()))
    .filter(t => filter ? t.type.toLowerCase() === filter : true);

  return (
    <AppContext.Provider value={{
      transactions,
      filteredTransactions,
      role,
      setRole,
      search,
      setSearch,
      filter,
      setFilter,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      darkMode,
      setDarkMode
    }}>
      {children}
    </AppContext.Provider>
  );
};