import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Insights() {
  const { transactions } = useContext(AppContext);

  if (transactions.length === 0) {
    return (
      <div className="p-6 text-center dark:text-white">
        <h2 className="text-xl font-bold">No Insights Available</h2>
        <p className="text-gray-500">Add transactions to generate insights</p>
      </div>
    );
  }

  let totalIncome = 0;
  let totalExpense = 0;

  const categoryTotals = {};
  const monthlyData = {};

  transactions.forEach((t) => {
    const month = t.date.slice(0, 7); // YYYY-MM

    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expense: 0 };
    }

    if (t.type === "income") {
      totalIncome += t.amount;
      monthlyData[month].income += t.amount;
    } else {
      totalExpense += t.amount;
      monthlyData[month].expense += t.amount;

      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  
  const topCategory = Object.keys(categoryTotals).length
    ? Object.keys(categoryTotals).reduce((a, b) =>
        categoryTotals[a] > categoryTotals[b] ? a : b
      )
    : "N/A";

  
  const months = Object.keys(monthlyData).sort();

  let monthlyComparison = "Not enough data";

  if (months.length >= 2) {
    const last = monthlyData[months[months.length - 1]];
    const prev = monthlyData[months[months.length - 2]];

    const diff = last.expense - prev.expense;

    if (diff > 0) {
      monthlyComparison = `📈 Spending increased by ₹${diff}`;
    } else if (diff < 0) {
      monthlyComparison = `📉 Spending decreased by ₹${Math.abs(diff)}`;
    } else {
      monthlyComparison = "➡️ Spending remained same";
    }
  }

 
  let observation = "";

  if (totalExpense > totalIncome) {
    observation = "⚠️ Your expenses are higher than income.";
  } else if (totalIncome > totalExpense * 1.5) {
    observation = "💰 Great! You are saving a lot.";
  } else {
    observation = "👍 You have a balanced financial flow.";
  }

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-800 dark:text-white min-h-screen">

      <h2 className="text-2xl font-bold mb-6">Insights</h2>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
          <p className="text-gray-500">Total Income</p>
          <h3 className="text-green-600 text-xl font-bold">₹{totalIncome}</h3>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
          <p className="text-gray-500">Total Expense</p>
          <h3 className="text-red-500 text-xl font-bold">₹{totalExpense}</h3>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
          <p className="text-gray-500">Balance</p>
          <h3 className="text-xl font-bold">
            ₹{totalIncome - totalExpense}
          </h3>
        </div>

      </div>

      
      <div className="bg-white dark:bg-gray-900 p-4 rounded shadow mb-4">
        <h3 className="font-semibold mb-2">Highest Spending Category</h3>
        <p className="text-blue-600 text-lg font-bold">{topCategory}</p>
      </div>

      
      <div className="bg-white dark:bg-gray-900 p-4 rounded shadow mb-4">
        <h3 className="font-semibold mb-2">Monthly Comparison</h3>
        <p className="text-purple-600 font-medium">{monthlyComparison}</p>
      </div>

      
      <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Observation</h3>
        <p className="text-gray-600 dark:text-gray-300">{observation}</p>
      </div>

    </div>
  );
}