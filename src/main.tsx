import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/global.css';
import { siteVisits } from './lib/visits';

void siteVisits();

const root = document.getElementById('root');
if (root) {
    createRoot(root).render(<StrictMode><App /></StrictMode>);
}
