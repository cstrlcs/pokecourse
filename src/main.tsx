import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

/*
 * Este é o ponto de entrada principal da aplicação React.
 * 
 * O React precisa de um “elemento raiz” no HTML (geralmente chamado <div id="root">)
 * para montar toda a interface dentro dele. É aqui que o app realmente “nasce”.
 */
createRoot(document.getElementById('root')!).render(<App />)
