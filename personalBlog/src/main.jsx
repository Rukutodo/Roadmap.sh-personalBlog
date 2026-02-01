import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import ArticlePage from './ArticlePage.jsx'
import LoginPage from './LoginPage.jsx'
import CreateArticle from './CreateArticle.jsx'
import EditArticle from './EditArticle.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/article/:id" element={<ArticlePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/create" element={<CreateArticle />} />
        <Route path="/edit/:id" element={<EditArticle />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
