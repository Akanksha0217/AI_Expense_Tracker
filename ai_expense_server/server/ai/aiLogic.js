// Auto category detection
const detectCategory = (description) => {
  description = description.toLowerCase();

  if (description.match(/food|restaurant|fruits|hotel/)) return "Food";
  if (description.match(/bus|cab|petrol|fuel/)) return "Travel";
  if (description.match(/shopping|amazon|mall/)) return "Shopping";
  if (description.match(/rent|bill|electricity|internet/)) return "Bills";

  return "Other";
};

// Monthly prediction
const predictMonthlyExpense = (expenses) => {
  let total = 0;
  expenses.forEach(exp => total += exp.amount);
  return total / expenses.length;
};

// Saving tips
const generateSavingTips = (categoryPercent) => {
  let tips = [];

  if (categoryPercent.Food > 40)
    tips.push("Reduce eating outside to save money");

  if (categoryPercent.Shopping > 30)
    tips.push("Limit unnecessary shopping");

  if (categoryPercent.Bills > 50)
    tips.push("Optimize electricity and internet usage");

  return tips;
};

module.exports = {
  detectCategory,
  predictMonthlyExpense,
  generateSavingTips
};
