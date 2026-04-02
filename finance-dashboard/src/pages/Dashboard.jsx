import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const { transactions } = useContext(AppContext);

  if (transactions.length === 0) {
    return (
      <div className="p-6 text-center dark:text-white">
        <h2 className="text-xl font-bold">No Data Available</h2>
        <p className="text-gray-500">Add transactions to see dashboard</p>
      </div>
    );
  }

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a,b)=>a+b.amount,0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a,b)=>a+b.amount,0);

  const data = [
    { name: "Income", value: income },
    { name: "Expense", value: expense }
  ];

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-800 dark:text-white min-h-screen">

      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
          <p>Income</p>
          <h3 className="text-green-600 text-xl font-bold">₹{income}</h3>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
          <p>Expense</p>
          <h3 className="text-red-500 text-xl font-bold">₹{expense}</h3>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
          <p>Balance</p>
          <h3 className="text-xl font-bold">₹{income-expense}</h3>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
          <h3>Income vs Expense</h3>
          <PieChart width={250} height={250}>
            <Pie data={data} dataKey="value">
              <Cell fill="#16a34a"/>
              <Cell fill="#dc2626"/>
            </Pie>
          </PieChart>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
          <h3>Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={transactions}>
              <XAxis dataKey="date"/>
              <YAxis/>
              <Tooltip/>
              <Line dataKey="amount" stroke="#2563eb"/>
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}