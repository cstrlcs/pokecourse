import { createRoot } from 'react-dom/client'
import './index.css'
import App from './pages/App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import { PokemonPage } from './pages/Pokemon.tsx'
import { Layout } from './components/Layout.tsx'

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<App />} />

                <Route path="pokemon">
                    <Route path=":name" element={<PokemonPage />} />
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
)
