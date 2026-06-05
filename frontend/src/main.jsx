import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { Provider as ReduxProvider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter } from 'react-router-dom';

// Configurazione dei servizi globali obbligatori prima del render
import { store } from './store/index.js';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import App from './App.jsx';

// Inizializzazione di librerie terze (Log, Analytics, Mock API)
import './config/i18n.js';              // Gestione multilingua automatica
import './config/sentry.js';            // Tracciamento errori in produzione
import './styles/global.css';           // Design System aziendale o Tailwind

// 1. Configurazione ottimizzata di React Query (Caching & Fetching)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,      // Evita refetch inutili cambiando tab
      retry: 1,                         // Riprova una sola volta se fallisce
      staleTime: 5 * 60 * 1000,         // Dati considerati validi per 5 minuti
    },
  },
});

// 2. Controllo e aggancio sicuro al DOM
const container = document.getElementById('root');
if (!container) {
  throw new Error("Elemento root non trovato. Impossibile montare l'applicazione React.");
}

const root = createRoot(container);

// 3. Render ad architettura "Wrapper Nesting" (Super Sviluppato)
root.render(
  <StrictMode>
    <ErrorBoundary fallbackType="global">
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <HelmetProvider>
            <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <ThemeProvider>
                <AuthProvider>
                  
                  <App />
                  
                  {/* Tool di debug visibile solo in ambiente di sviluppo */}
                  {process.env.NODE_ENV === 'development' && (
                    <ReactQueryDevtools initialIsOpen={false} position="bottom-right" />
                  )}
                  
                </AuthProvider>
              </ThemeProvider>
            </BrowserRouter>
          </HelmetProvider>
        </QueryClientProvider>
      </ReduxProvider>
    </ErrorBoundary>
  </StrictMode>
);
