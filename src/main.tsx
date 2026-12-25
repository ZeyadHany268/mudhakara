import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/prose.css';
import './styles/ui.css';
import './styles/handbook.css';
import './styles/revision.css';
import './styles/visual.css';
import './styles/studybook.css';
import './styles/print.css';
import { registerServiceWorker } from './pwa';

createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);

registerServiceWorker();
