import './lib/legacyStorageMigration';
import { createRoot } from 'react-dom/client';
import { installGlobalPreloadErrorHandler } from './lib/chunkErrorRecovery';
import App from './App.tsx';
import './index.css';

installGlobalPreloadErrorHandler();

createRoot(document.getElementById('root')!).render(<App />);
