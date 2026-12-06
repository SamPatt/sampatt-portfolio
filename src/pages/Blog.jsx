import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Newsletter from '../components/Newsletter';
import FeedLinks from '../components/FeedLinks';

function Blog() {
  const [posts, setPosts] = useState([]);
  const [searchParams] = useSearchParams();
  const showDrafts = searchParams.get('draft') === 'true';

  useEffect(() => {
    let isActive = true;

    const loadBlogPosts = async () => {
      try {
        const { default: blogIndex } = await import('../generated/blog-index.json');
        if (!isActive) return;

        const visiblePosts = showDrafts
          ? blogIndex
          : blogIndex.filter((post) => !post.isDraft);

        setPosts(visiblePosts);
      } catch (error) {
        console.error('Error loading blog posts:', error);
      }
    };

    loadBlogPosts();

    return () => {
      isActive = false;
    };
  }, [showDrafts]);

  return (
    <div className="blog-container">
      <Newsletter />
      <FeedLinks />
      {posts.map((post) => (
        <article key={post.slug} className="blog-post" style={{ position: 'relative' }}>
          {post.isDraft && (
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: '#ff6b6b',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '14px'
            }}>
              Draft
            </div>
          )}
          <Link to={`/blog/${post.slug}`}>
            <h1>{post.title}</h1>
          </Link>
          <div className="date">
            {new Date(post.date || post.created).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'numeric',
              day: 'numeric',
              timeZone: 'UTC'
            })}
          </div>
          {post.description && (
            <p className="description">{post.description}</p>
          )}
          <div className="blog-preview">
            {post.excerpt}
            {post.truncated ? '...' : ''}
          </div>
          <Link to={`/blog/${post.slug}`} className="read-more">
            Read More →
          </Link>
        </article>
      ))}
    </div>
  );
}

export default Blog;
