import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import 'aos/dist/aos.css';
import 'lenis/dist/lenis.css';

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
