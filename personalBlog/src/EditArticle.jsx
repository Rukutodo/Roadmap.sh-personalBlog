import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import "./ArticlePage.css"; 
import "./CreateArticle.css";

function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const checkAuth = () => {
      if (localStorage.getItem('isAuth') !== 'true') {
        navigate('/login');
        return false;
      }
      return true;
    };

    if (!checkAuth()) return;

    window.addEventListener('storage', checkAuth);
    const authInterval = setInterval(checkAuth, 500);

    // Fetch from API
    fetch(`http://localhost:5000/articles/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then(article => {
        setTitle(article.articleTitle);
        setContent(article.content);
      })
      .catch(() => navigate('/'));

    return () => {
      window.removeEventListener('storage', checkAuth);
      clearInterval(authInterval);
    };
  }, [id, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const updatedArticle = {
        articleTitle: title,
        content: content,
        publishedDate: new Date().toISOString() // Or keep original date if preferred
    };

    fetch(`http://localhost:5000/articles/${id}`, {
        method: 'PATCH', // Use PATCH to update only changed fields, or PUT for full replace
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedArticle)
    }).then(() => {
        navigate('/');
    });
  };

  return (
    <div className="create-article-container">
      <Link to="/" className="back-link">&larr; Back to Home</Link>
      
      <div className="article-content-card">
        <h1 className="article-title">Edit Article</h1>
        
        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-group">
            <label htmlFor="title">Article Title</label>
            <input 
              id="title"
              type="text" 
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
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
              required
            ></textarea>
          </div>

          <div className="button-group">
            <button type="submit" className="publish-btn" style={{ background: '#4caf50' }}>
              Save Changes
            </button>
            <button 
              type="button"
              className="logout-btn"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditArticle;
