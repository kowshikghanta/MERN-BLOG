import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  User, 
  Calendar, 
  Tag, 
  Trash2, 
  Edit3, 
  Plus, 
  Check, 
  X, 
  AlertCircle,
  FileText
} from 'lucide-react';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Toast feedback state
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Load posts on initial render
  useEffect(() => {
    fetchPosts();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/posts');
      if (!response.ok) {
        throw new Error('Failed to retrieve posts');
      }
      const data = await response.json();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content || !author) {
      showToast('Title, Content, and Author are required fields!', 'error');
      return;
    }

    const tagsArray = tagsInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag !== '');

    const postData = {
      title,
      content,
      author,
      tags: tagsArray
    };

    try {
      if (editingId) {
        // UPDATE Existing Post (PUT)
        const response = await fetch(`/api/posts/${editingId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(postData),
        });

        if (!response.ok) {
          throw new Error('Failed to update post');
        }

        const updatedPost = await response.json();
        setPosts(posts.map(post => post._id === editingId ? updatedPost : post));
        showToast('Blog post updated successfully!');
        resetForm();
      } else {
        // CREATE New Post (POST)
        const response = await fetch('/api/posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(postData),
        });

        if (!response.ok) {
          throw new Error('Failed to create post');
        }

        const newPost = await response.json();
        setPosts([newPost, ...posts]);
        showToast('Blog post created successfully!');
        resetForm();
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleEdit = (post) => {
    setEditingId(post._id);
    setTitle(post.title);
    setContent(post.content);
    setAuthor(post.author);
    setTagsInput(post.tags.join(', '));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;

    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete post');
      }

      setPosts(posts.filter(post => post._id !== id));
      showToast('Blog post deleted successfully!');
      
      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setAuthor('');
    setTagsInput('');
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="app-container">
      {/* Toast Feedback */}
      <div className={`toast toast-${toast.type} ${toast.show ? 'show' : ''}`}>
        {toast.type === 'success' ? <Check size={18} color="#10b981" /> : <AlertCircle size={18} color="#ef4444" />}
        <span>{toast.message}</span>
      </div>

      {/* Header */}
      <header className="app-header">
        <div className="logo">
          <BookOpen size={28} />
          <span>MERNBlog</span>
        </div>
        <span className="badge-tag">REST API Assessment</span>
      </header>

      {/* Main Grid */}
      <div className="main-grid">
        {/* Sidebar Form */}
        <section className="glass-panel">
          <h2 className="form-title">
            {editingId ? 'Edit Post' : 'Create New Post'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Post Title *</label>
              <input
                id="title"
                type="text"
                className="form-control"
                placeholder="e.g., Understanding MERN Stack"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="author">Author *</label>
              <input
                id="author"
                type="text"
                className="form-control"
                placeholder="e.g., John Doe"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="tags">Tags (comma separated)</label>
              <input
                id="tags"
                type="text"
                className="form-control"
                placeholder="e.g., node, react, express"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="content">Content *</label>
              <textarea
                id="content"
                className="form-control"
                placeholder="Write your blog post content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              ></textarea>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                {editingId ? <Check size={18} /> : <Plus size={18} />}
                {editingId ? 'Save Changes' : 'Publish Post'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={resetForm} style={{ width: 'auto' }}>
                  <X size={18} />
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Blog Posts Feed */}
        <section className="posts-section">
          <div className="section-header">
            <h2>Blog Feed</h2>
            <span className="posts-count">
              {posts.length === 0 ? 'No posts' : `${posts.length} ${posts.length === 1 ? 'post' : 'posts'} found`}
            </span>
          </div>

          {loading ? (
            <div className="loading-spinner-container">
              <div className="spinner"></div>
              <p>Fetching posts from API...</p>
            </div>
          ) : error ? (
            <div className="empty-state" style={{ borderColor: 'rgba(239, 68, 68, 0.3)' }}>
              <span className="empty-icon">⚠️</span>
              <h3>Failed to Connect</h3>
              <p>{error}</p>
              <button onClick={fetchPosts} className="btn btn-secondary" style={{ width: 'auto' }}>
                Retry Connection
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon"><FileText size={48} strokeWidth={1.5} color="var(--text-secondary)" /></span>
              <h3>No Blog Posts Yet</h3>
              <p>Create your very first blog post using the editor in the sidebar.</p>
            </div>
          ) : (
            posts.map(post => (
              <article key={post._id} className="post-card">
                <div className="post-header">
                  <h3 className="post-title">{post.title}</h3>
                  <div className="post-actions">
                    <button 
                      className="action-btn edit" 
                      onClick={() => handleEdit(post)}
                      title="Edit Post"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button 
                      className="action-btn delete" 
                      onClick={() => handleDelete(post._id)}
                      title="Delete Post"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="post-meta">
                  <span className="meta-item">
                    <User size={14} />
                    <span>{post.author}</span>
                  </span>
                  <span className="meta-item">
                    <Calendar size={14} />
                    <span>{formatDate(post.createdAt)}</span>
                  </span>
                </div>

                <p className="post-content">{post.content}</p>

                {post.tags && post.tags.length > 0 && (
                  <div className="post-footer">
                    <div className="post-tags">
                      {post.tags.map((tag, idx) => (
                        <span key={idx} className="tag">
                          <Tag size={10} style={{ marginRight: '0.2rem', display: 'inline-block', verticalAlign: 'middle' }} />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
