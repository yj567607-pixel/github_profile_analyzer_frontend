import React, { useEffect } from 'react';
import { AppRouter } from './routes';
import { initLenis, destroyLenis } from './animations/lenis';
import './styles/globals.css';

function App() {
  useEffect(() => {
    initLenis();
    return () => destroyLenis();
  }, []);

  return <AppRouter />;
}

export default App;
