import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

function App() {
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAuth') === 'true');
  const [articles, setArticles] = useState([]);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    const checkAuth = () => {
      const isAuth = localStorage.getItem('isAuth') === 'true';
      if (isAdmin !== isAuth) {
        setIsAdmin(isAuth);
      }
    };

    window.addEventListener('storage', checkAuth);
    const authInterval = setInterval(checkAuth, 500);

    // Set Theme
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Fetch Articles from API
    fetch('http://localhost:5000/articles')
      .then(res => res.json())
      .then(data => setArticles(data))
      .catch(err => console.error("Error fetching data:", err));

    return () => {
      window.removeEventListener('storage', checkAuth);
      clearInterval(authInterval);
    };
  }, [theme, isAdmin]); // Re-run when theme or isAdmin state changes

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this article?")) {
      fetch(`http://localhost:5000/articles/${id}`, {
        method: 'DELETE'
      }).then(() => {
        // Update UI after successful delete
        setArticles(articles.filter(article => article.id !== id));
      });
    }
  };

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <h1 className="heading" style={{ marginBottom: 0 }}>Personal Blog</h1>
          <Link to="/create" style={{ textDecoration: 'none' }}>
            <button type="submit" className="new-article" style={{ marginBottom: 0, width: '40px', height: '40px', fontSize: '24px' }}>+</button>
          </Link>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button 
            onClick={toggleTheme}
            style={{ 
              padding: '8px 16px', 
              borderRadius: '20px', 
              border: '1px solid var(--card-border)',
              background: 'var(--card-bg)',
              color: 'var(--text-color)'
            }}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
          
          {isAdmin && (
             <button 
               onClick={() => {
                 localStorage.removeItem('isAuth');
                 window.location.reload(); 
               }}
               style={{ fontSize: '16px', color: '#ff4444', fontWeight: 'bold', background: 'transparent', border: 'none' }}
             >
               Logout
             </button>
          )}
        </div>
      </div>

      <div className="articles-list">
        {articles.map((article) => (
          <div key={article.id} className="article-card">
            <Link to={`/article/${article.id}`} style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4292ea', textDecoration: 'none', flex: 1 }}>
              {article.articleTitle}
            </Link>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <p style={{ margin: 0 }}>{new Date(article.publishedDate).toLocaleDateString()}</p>
              
              {isAdmin && (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link to={`/edit/${article.id}`} style={{ textDecoration: 'none' }}>
                    <button className="btn-action btn-edit">✎ Edit</button>
                  </Link>
                  <button 
                    onClick={() => handleDelete(article.id)}
                    className="btn-action btn-delete"
                  >
                    🗑️ Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
