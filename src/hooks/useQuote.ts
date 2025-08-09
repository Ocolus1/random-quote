import { useEffect, useState, useCallback } from "react";

export type Quote = {
  quote: string;
  author: string;
  category: string;
};

export function useQuote() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuote = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:8000/quotes");
      if (!res.ok) {
        throw new Error(`Error ${res.status}: Failed to fetch`);
      }
      const data: Quote = await res.json();
      setQuote(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  return { quote, loading, error, fetchQuote };
}
