import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/bento.css';
import './styles/summary.css';
import './styles/study-lesson.css';
import './styles/lesson-design.css';
import './styles/sheets.css';
import './styles/print.css';
import { registerServiceWorker } from './pwa';

createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);

registerServiceWorker();
