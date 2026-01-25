export function categorizeExpense(description) {
  const text = description.toLowerCase();
  if (text.includes("food") || text.includes("restaurant") || text.includes("dinner") || text.includes("lunch")) {
    return "Food";
  }
  if (text.includes("travel") || text.includes("bus") || text.includes("train") || text.includes("taxi")) {
    return "Travel";
  }
  if (text.includes("electricity") || text.includes("bill") || text.includes("rent") || text.includes("recharge")) {
    return "Bills";
  }
  if (text.includes("shopping") || text.includes("clothes") || text.includes("amazon") || text.includes("mall")) {
    return "Shopping";
  }

  return "Others";
}
