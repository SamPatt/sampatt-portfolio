import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './ComponentStyles.css';

const noteModules = import.meta.glob('../content/notes/*.md');

function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function Note() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const contentRef = useRef(null);
  const [note, setNote] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let isActive = true;
    setStatus('loading');
    setNote(null);

    const loadNote = async () => {
      try {
        const matchingPath = Object.keys(noteModules).find(
          (modulePath) => modulePath.split('/').pop().replace('.md', '') === slug
        );

        if (!matchingPath) {
          if (isActive) setStatus('not_found');
          return;
        }

        const [mod, notesIndexMod] = await Promise.all([
          noteModules[matchingPath](),
          import('../generated/notes-index.json').catch(() => ({ default: { notes: [] } })),
        ]);

        if (!isActive) return;

        const titleBySlug = {};
        for (const item of notesIndexMod.default?.notes || []) {
          titleBySlug[item.slug] = item.title;
        }

        // Replace [[note-slug]] wiki links with HTML links using the prebuilt title index
        const wikiLinkRegex = /\[\[(.*?)\]\]/g;
        const processedHtml = mod.html.replace(wikiLinkRegex, (_, linkedSlug) => {
          const title = titleBySlug[linkedSlug] || linkedSlug;
          return `<a href="/notes/${linkedSlug}" class="note-link">${title}</a>`;
        });

        setNote({
          slug,
          html: processedHtml,
          attributes: mod.attributes,
        });
        setStatus('found');
      } catch (error) {
        console.error('Error loading note:', error);
        if (isActive) setStatus('not_found');
      }
    };

    loadNote();

    return () => {
      isActive = false;
    };
  }, [slug]);

  // Preserve heading anchor IDs and handle internal link navigation
  useEffect(() => {
    const content = contentRef.current;
    if (!note || !content) return;

    const usedIds = new Set();
    content.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((heading) => {
      if (heading.id) {
        usedIds.add(heading.id);
        return;
      }
      const baseId = slugifyHeading(heading.textContent);
      if (!baseId) return;
      let candidate = baseId;
      let suffix = 2;
      while (usedIds.has(candidate)) {
        candidate = `${baseId}-${suffix}`;
        suffix += 1;
      }
      heading.id = candidate;
      usedIds.add(candidate);
    });

    const handleLinkClick = (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');

      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.slice(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', href);
        }
      } else if (href && href.startsWith('/notes/')) {
        e.preventDefault();
        navigate(href);
      }
    };

    content.addEventListener('click', handleLinkClick);
    return () => content.removeEventListener('click', handleLinkClick);
  }, [note, navigate]);

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (status === 'not_found' || !note) {
    return (
      <div className="note-container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h1>Note Not Found</h1>
        <p style={{ margin: '1rem 0 2rem', color: 'var(--text-muted)' }}>
          The note you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link to="/notes">← Back to all notes</Link>
      </div>
    );
  }

  return (
    <div className="note-container">
      <article className="note">
        <h1>{note.attributes.title}</h1>

        <div className="date-container">
          {(note.attributes.created || note.attributes.date) && (
            <div className="date">
              <span className="date-label">Published: </span>
              {new Date(note.attributes.created || note.attributes.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC'
              })}
            </div>
          )}

          {note.attributes.last_edited && (
            <div className="date modified">
              <span className="date-label">Last updated: </span>
              {new Date(note.attributes.last_edited).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC'
              })}
              {String(note.attributes.last_edited).includes(':') && (
                <span className="time">
                  {" at "}
                  {new Date(note.attributes.last_edited).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZone: 'UTC'
                  })}
                </span>
              )}
            </div>
          )}
        </div>

        {note.attributes.tags && note.attributes.tags.length > 0 && (
          <div className="tags">
            {note.attributes.tags.map((tag) => (
              <Link key={tag} to={`/notes/tags/${tag}`} className="tag">
                #{tag}
              </Link>
            ))}
          </div>
        )}

        {note.attributes.rating !== undefined && (
          <div className="rating">
            Rating: {note.attributes.rating}/5
          </div>
        )}

        <div
          ref={contentRef}
          className="note-content"
          dangerouslySetInnerHTML={{ __html: note.html }}
        />
      </article>
    </div>
  );
}

export default Note;
