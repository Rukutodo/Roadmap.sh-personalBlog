import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './ArticlePage.css';

function ArticlePage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/articles/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="article-page-container">Loading...</div>;

  if (!article) {
    return (
      <div className="not-found-container">
        <h2>Article not found</h2>
        <Link to="/" className="back-link">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="article-page-container">
      <Link to="/" className="back-link">
        &larr; Back to Home
      </Link>
      <div className="article-content-card">
        <h1 className="article-title">{article.articleTitle}</h1>
        <p className="article-meta">
          Published on: {new Date(article.publishedDate).toLocaleDateString()}
        </p>
        <div className="article-body">
          {article.content}
        </div>
      </div>
    </div>
  );
}

export default ArticlePage;
