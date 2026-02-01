import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./ArticlePage.css"; 
import "./CreateArticle.css";

function CreateArticle() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const checkAuth = () => {
      if (localStorage.getItem('isAuth') !== 'true') {
        navigate('/login');
      }
    };

    checkAuth();

    window.addEventListener('storage', checkAuth);
    const authInterval = setInterval(checkAuth, 500);

    return () => {
      window.removeEventListener('storage', checkAuth);
      clearInterval(authInterval);
    };
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newArticle = {
      articleTitle: title,
      content: content,
      publishedDate: new Date().toISOString()
    };

    fetch('http://localhost:5000/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newArticle)
    }).then(() => {
      alert(`Article Created!\nTitle: ${title}`);
      navigate('/');
    });
  };

  return (
    <div className="create-article-container">
      <Link to="/" className="back-link">&larr; Back to Home</Link>
      
      <div className="article-content-card">
        <h1 className="article-title">Create New Article</h1>
        
        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-group">
            <label htmlFor="title">Article Title</label>
            <input 
              id="title"
              type="text" 
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a catchy title..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Article Content</label>
            <textarea 
              id="content"
              className="form-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your story here..."
              required
            ></textarea>
          </div>

          <div className="button-group">
            <button type="submit" className="publish-btn">
              Publish Article
            </button>
            <button 
              type="button"
              className="logout-btn"
              onClick={() => {
                localStorage.removeItem('isAuth');
                navigate('/');
              }}
            >
              Logout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateArticle;
