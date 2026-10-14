import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'

if (
  !import.meta.env.VITE_CLERK_PUBLISHABLE_KEY ||
  !import.meta.env.VITE_AFTER_SIGN_IN_URL ||
  !import.meta.env.VITE_AFTER_SIGN_OUT_URL
) {
  throw new Error(
    "Missing environment variables for Clerk configuration."
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider
      publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}
      afterSignInUrl={import.meta.env.VITE_AFTER_SIGN_IN_URL}
      afterSignOutUrl={import.meta.env.VITE_AFTER_SIGN_OUT_URL}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ClerkProvider>
  </StrictMode>
)