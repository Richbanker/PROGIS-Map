import { Toaster } from 'react-hot-toast';
import { MapView } from '@/components/MapView/MapView';

export function App() {
  return (
    <main className="gis-workstation">
      <header className="gis-masthead">
        <div className="gis-mark" aria-hidden="true">
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
            <path d="M3 8 12 3l9 5-9 5-9-5Zm0 4 9 5 9-5m-18 4 9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="gis-identity">
          <h1>ProgisMap</h1>
          <p>Геоинформационная система</p>
        </div>
        <span className="gis-label">СЛОИ · КАРТА</span>
      </header>

      <MapView />

      <Toaster
        position="top-right"
        toastOptions={{
          className: 'backdrop-blur-md',
          style: {
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '12px',
            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            border: '1px solid rgba(229, 231, 235, 0.5)'
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: 'white'
            }
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: 'white'
            }
          }
        }}
      />
    </main>
  );
}
