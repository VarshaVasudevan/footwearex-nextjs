import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/globals.css';
import { AuthProvider } from '../context/AuthContext';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // Import Bootstrap JS on client side only
    if (typeof window !== 'undefined') {
      require('bootstrap/dist/js/bootstrap.bundle.min');
    }
  }, []);

  return (
    <AuthProvider>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#000000',
            color: '#ffffff',
            border: '1px solid #dc3545',
          },
          success: {
            iconTheme: {
              primary: '#dc3545',
              secondary: '#ffffff',
            },
          },
        }}
      />
      <Component {...pageProps} />
    </AuthProvider>
  );
}

export default MyApp;
