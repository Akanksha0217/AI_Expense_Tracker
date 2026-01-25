// src/components/AISuggestions.jsx
import { useEffect, useState } from "react";
import { analyzeExpenses } from "../api/aiAPI";
import "../styles/AISuggestions.css";

const AISuggestions = ({ expenses,expensesLoading }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSuggestions() {
      if (expensesLoading) return; // wait until expenses are loaded
      if (!expenses || expenses.length === 0) {
        setSuggestions(["No expense data available yet."]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await analyzeExpenses(expenses);
        if (res.data.success) {
          setSuggestions(res.data.suggestions);
        } else {
          setSuggestions(["No suggestions returned from AI."]);
        }
      } catch (error) {
        console.error("AI suggestion error:", error.message);
        setSuggestions(["Error fetching AI suggestions."]);
      } finally {
        setLoading(false);
      }
    }

    fetchSuggestions();
  }, [expenses,expensesLoading]);

  if (loading || expensesLoading) return <p>Loading AI suggestions...</p>;

  return (
    <div className="ai-suggestions">
      <h3>AI Budget & Expense Suggestions</h3>
      {suggestions.length === 0 ? (
        <p>No suggestions available yet.</p>
      ) : (
        <ul>
          {suggestions.map((sug, index) => (
            <li key={index}>{sug}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AISuggestions;
