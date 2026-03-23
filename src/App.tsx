import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import { Toaster } from 'react-hot-toast';

export default function App() {
    return (
        <>
            <Navbar />
            <AppRoutes />
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: '#0f0f1a',
                        color: '#e8e8f0',
                        border: '1px solid #252535',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '12px',
                        borderRadius: '10px',
                    },
                    success: {
                        iconTheme: { primary: '#6ee7b7', secondary: '#080810' },
                    },
                    error: {
                        iconTheme: { primary: '#f87171', secondary: '#080810' },
                    },
                }}
            />
        </>
    );
}
