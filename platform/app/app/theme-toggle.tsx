'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem('farmcast-theme');
    const useLight = saved === 'light';
    setLight(useLight);
    document.documentElement.dataset.theme = useLight ? 'light' : 'dark';
  }, []);
  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? 'light' : 'dark';
    window.localStorage.setItem('farmcast-theme', next ? 'light' : 'dark');
  }
  return <button type="button" className="theme-toggle" onClick={toggle} aria-label={light ? 'Switch to dark appearance' : 'Switch to light appearance'}>{light ? '☾ Dark' : '☀ Light'}</button>;
}
