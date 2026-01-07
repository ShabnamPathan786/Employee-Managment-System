import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './context/AuthContext.jsx';  // ✅ Import AuthProvider with curly braces

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>  {/* ✅ Use AuthProvider, not AuthContext */}
      <App />
    </AuthProvider>
  </StrictMode>,
)