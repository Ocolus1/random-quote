import { useState } from "react";

export interface CustomQuote {
  id?: number;
  quote: string;
  author?: string;
  category: string;
  created_at?: string;
}

export function useCustomQuotes() {
  const [quotes, setQuotes] = useState<CustomQuote[]>([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const API = "http://localhost:8000/custom-quotes";

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error("Failed to fetch custom quotes");
      const data = await res.json();
      setQuotes(Array.isArray(data) ? data.slice(0, 10) : []);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const addQuote = async (newQuote: CustomQuote) => {
    setCreating(true);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newQuote),
      });
      if (!res.ok) throw new Error("Failed to add quote");
      setMessage("Quote added 🎉");
      await fetchQuotes();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setCreating(false);
    }
  };

  const deleteQuote = async (id: number) => {
    setDeletingId(id);
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete quote");
      setQuotes((prev) => prev.filter((q) => q.id !== id));
      setMessage("Quote deleted");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setDeletingId(null);
    }
  };

  const clearToast = () => {
    setMessage(null);
    setError(null);
  };

  return {
    quotes,
    loading,
    creating,
    deletingId,
    error,
    message,
    fetchQuotes,
    addQuote,
    deleteQuote,
    clearToast,
  };
}
