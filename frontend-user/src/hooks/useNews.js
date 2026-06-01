import { useState, useEffect } from 'react';
import { newsService } from '../services/newsService';

export const useNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO: Fetch news data
  }, []);

  return { news, loading, error };
};