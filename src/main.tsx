import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/global.css';
import './styles/tokens.css';
import './styles/landing.css';
import './styles/courses.css';
import './styles/directions.css';
import './styles/next.css';
import './styles/tw.css';
import './styles/skin.css';
import { Analytics } from '@vercel/analytics/react';
import { siteVisits } from './lib/visits';

void siteVisits();

const root = document.getElementById('root');
if (root) {
    createRoot(root).render(<StrictMode><App /><Analytics /></StrictMode>);
}
