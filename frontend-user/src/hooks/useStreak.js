import { useState, useEffect } from 'react';

export const useStreak = () => {
  const [streak, setStreak] = useState(0);
  const [lastActivityDate, setLastActivityDate] = useState(null);

  // TODO: Implement streak logic

  return { streak, lastActivityDate };
};