// src/api/aiAPI.js
export const analyzeExpenses = async (expenses) => {
  const suggestions = [];

  if (!expenses || expenses.length === 0) {
    return { data: { success: true, suggestions: ["No expense data available yet."] } };
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const avg = total / expenses.length;

  suggestions.push(`Total spending this month: ₹${total.toFixed(2)}`);
  suggestions.push(`Average expense per item: ₹${avg.toFixed(2)}`);

  const categoryTotals = {};
  expenses.forEach((e) => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });

  Object.keys(categoryTotals).forEach((cat) => {
    const catAmount = categoryTotals[cat];
    suggestions.push(
      `You spent ₹${catAmount.toFixed(2)} on ${cat}. Suggested next month budget: ₹${(catAmount * 0.9).toFixed(2)}`
    );
    if (catAmount > total * 0.3) {
      suggestions.push(
        `Alert: Your spending on ${cat} is high (${((catAmount / total) * 100).toFixed(0)}% of total).`
      );
    }
  });

  const predictedNextMonth = total * 1.05;
  suggestions.push(`Predicted total spending next month: ₹${predictedNextMonth.toFixed(2)}`);

  if (categoryTotals["Entertainment"])
    suggestions.push(
      `Tip: Reduce Entertainment spending by ₹${(categoryTotals["Entertainment"] * 0.15).toFixed(2)}.`
    );
  if (categoryTotals["Food"])
    suggestions.push(`Tip: Reduce Food spending by ₹${(categoryTotals["Food"] * 0.1).toFixed(2)}.`);

  const threshold = avg * 2;
  const spikes = expenses.filter((e) => e.amount > threshold);
  spikes.forEach((e) =>
    suggestions.push(`Unusual high transaction detected: ₹${e.amount} on ${e.category}.`)
  );

  suggestions.push("Next month's plan: Try saving at least 20% of your income.");
  suggestions.push("Tip: Track recurring expenses to avoid overspending.");

  return { data: { success: true, suggestions } };
};
