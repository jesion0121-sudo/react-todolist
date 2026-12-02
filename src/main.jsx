import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SubProvider } from './context/SubContext.jsx'

createRoot(document.getElementById('root')).render(
    <SubProvider>
        <App />
    </SubProvider>
)