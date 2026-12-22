import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import Newsletter from './Newsletter';
import WalkingCalculator from './WalkingCalculator';
import TweetEmbed from './TweetEmbed';
import YouTubeEmbed from './YouTubeEmbed';

const publishedModules = import.meta.glob('../content/blog/*.md');
const draftModules = import.meta.glob('../content/drafts/*.md');
const noteModules = import.meta.glob('../content/notes/*.md');

const loadVisualizationComponent = async (slug) => {
  switch (slug) {
    case 'frequency-modulation':
      return (await import('./visualizations/FrequencyModulationVisualizer.jsx')).default;
    case 'bandwidth-window':
      return (await import('./visualizations/BandwidthVisualizer.jsx')).default;
    case 'block-transfer':
      return (await import('./visualizations/BlockTransferVisualizer.jsx')).default;
    case 'network-topology':
      return (await import('./visualizations/NetworkTopologyVisualizer.jsx')).default;
    case 'dc-ac-em-wave':
      return (await import('./visualizations/DcAcEmWaveVisualizer.jsx')).default;
    case 'modulation':
      return (await import('./visualizations/ModulationVisualizer.jsx')).default;
    case 'radio-spectrum':
      return (await import('./visualizations/RadioSpectrumVisualizer.jsx')).default;
    default:
      return null;
  }
};

function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function processShortcodes(rawHtml) {
  // The NO-CAP box (nocap.page): the line the entry tool prints, styled as a card
  let processedHtml = rawHtml.replace(/<p>(?=<strong>NO-CAP<\/strong> ·)/g, '<p class="nocap-box">');

  // Embedded notes
  const noteEmbedRegex = /\{\{note:([a-zA-Z0-9-]+)\}\}/g;
  const embedMatches = [...processedHtml.matchAll(noteEmbedRegex)];
  embedMatches.forEach((match, index) => {
    const noteSlug = match[1];
    const placeholder = `<div id="embedded-note-${index}" data-note-slug="${noteSlug}"></div>`;
    processedHtml = processedHtml.replace(match[0], placeholder);
  });

  // Walking calculator
  const calculatorRegex = /\{\{walking-calculator\}\}/g;
  const calculatorMatches = [...processedHtml.matchAll(calculatorRegex)];
  calculatorMatches.forEach((match, index) => {
    const placeholder = `<div id="walking-calculator-${index}"></div>`;
    processedHtml = processedHtml.replace(match[0], placeholder);
  });

  // Tweet embeds
  const tweetEmbedRegex = /\{\{tweet:\s*([\s\S]*?)\s*\}\}/gi;
  const tweetEmbeds = [];
  processedHtml = processedHtml.replace(tweetEmbedRegex, (match, rawContent) => {
    const content = rawContent.trim();
    let url = content;

    const hrefMatch = content.match(/href="([^"]+)"/i);
    if (hrefMatch) {
      url = hrefMatch[1];
    }

    if (!/^https?:\/\/(?:www\.)?(?:twitter|x)\.com\/.+/i.test(url)) {
      return match;
    }

    const idMatch = url.match(/status\/(\d+)/i);
    const tweetId = idMatch ? idMatch[1] : null;
    const index = tweetEmbeds.length;
    tweetEmbeds.push({ id: tweetId, url });
    const dataIdAttr = tweetId ? ` data-tweet-id="${tweetId}"` : '';
    return `<div id="tweet-embed-${index}" class="tweet-embed-placeholder"${dataIdAttr} data-tweet-url="${url}"></div>`;
  });

  // YouTube embeds
  const youtubeEmbedRegex = /\{\{youtube:\s*([\s\S]*?)\s*\}\}/gi;
  const youtubeEmbeds = [];
  processedHtml = processedHtml.replace(youtubeEmbedRegex, (match, rawContent) => {
    const content = rawContent.trim();
    let url = content;

    const hrefMatch = content.match(/href="([^"]+)"/i);
    if (hrefMatch) {
      url = hrefMatch[1];
    }

    const idMatch = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/i
    );
    const videoId = idMatch ? idMatch[1] : null;

    if (!videoId) {
      return match;
    }

    const index = youtubeEmbeds.length;
    youtubeEmbeds.push({ id: videoId, url });
    return `<div id="youtube-embed-${index}" class="youtube-embed-placeholder" data-youtube-id="${videoId}" data-youtube-url="${url}"></div>`;
  });

  // Visualization embeds
  const vizEmbedRegex = /\{\{viz:([a-zA-Z0-9-]+)\}\}/g;
  const vizEmbeds = [];
  processedHtml = processedHtml.replace(vizEmbedRegex, (match, slugValue) => {
    const index = vizEmbeds.length;
    vizEmbeds.push(slugValue);
    return `<div id="viz-embed-${index}" class="viz-embed-placeholder" data-viz-slug="${slugValue}"></div>`;
  });

  return {
    html: processedHtml,
    embedMatches: embedMatches.map((match) => match[1]),
    calculatorCount: calculatorMatches.length,
    tweetEmbeds,
    youtubeEmbeds,
    vizEmbeds,
  };
}

function populateEmbeddedNotePreview(contentElement, rawHtml, noteSlug, attributes = {}) {
  const cleanedHtml = String(rawHtml || '').replace(
    /\[\[(.*?)\]\]/g,
    '<span class="wiki-link">$1</span>'
  );

  const parserContainer = document.createElement('div');
  parserContainer.innerHTML = cleanedHtml;

  // Remove headings and leading disclaimers/blockquotes from preview text
  parserContainer.querySelectorAll('h1, blockquote').forEach((el) => el.remove());

  // Extract first non-empty text paragraph (stripping inline images from the text excerpt)
  let excerptParagraph = null;
  const paragraphs = parserContainer.querySelectorAll('p');
  for (const p of paragraphs) {
    const clone = p.cloneNode(true);
    clone.querySelectorAll('img').forEach((img) => img.remove());
    if (clone.textContent.trim().length > 0) {
      excerptParagraph = clone;
      break;
    }
  }

  contentElement.innerHTML = '';

  if (excerptParagraph) {
    contentElement.appendChild(excerptParagraph);
  } else {
    const fallbackText = parserContainer.textContent.trim();
    const p = document.createElement('p');
    p.textContent = fallbackText.length > 150 ? `${fallbackText.substring(0, 150)}...` : fallbackText;
    contentElement.appendChild(p);
  }

  // Extract up to 2 preview images (explicit frontmatter preview_images, else inline note images, else frontmatter image)
  const previewImages = [];
  const seenSrcs = new Set();
  const addPreviewImage = (src, alt = '') => {
    const normalized = String(src || '').trim();
    if (!normalized || seenSrcs.has(normalized) || previewImages.length >= 2) return;
    seenSrcs.add(normalized);
    previewImages.push({ src: normalized, alt: String(alt || '').trim() });
  };

  if (Array.isArray(attributes.preview_images) && attributes.preview_images.length > 0) {
    attributes.preview_images.forEach((item) => {
      if (typeof item === 'string') {
        addPreviewImage(item, attributes.title || noteSlug);
      } else if (item && typeof item === 'object' && item.src) {
        addPreviewImage(item.src, item.alt || attributes.title || noteSlug);
      }
    });
  } else {
    parserContainer.querySelectorAll('img').forEach((img) => {
      addPreviewImage(img.getAttribute('src'), img.getAttribute('alt'));
    });
    if (previewImages.length === 0 && typeof attributes.image === 'string' && attributes.image.trim()) {
      addPreviewImage(attributes.image, attributes.title || noteSlug);
    }
  }

  if (previewImages.length > 0) {
    const mediaGrid = document.createElement('div');
    mediaGrid.className = `embedded-note-media embedded-note-media--count-${previewImages.length}`;

    previewImages.forEach(({ src, alt }) => {
      const link = document.createElement('a');
      link.href = `/notes/${noteSlug}`;
      link.className = 'embedded-note-media-item';

      const img = document.createElement('img');
      img.src = src;
      img.alt = alt || attributes.title || noteSlug;
      img.loading = 'lazy';

      link.appendChild(img);
      mediaGrid.appendChild(link);
    });

    contentElement.appendChild(mediaGrid);
  }
}

function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const contentRef = useRef(null);
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let isActive = true;
    setStatus('loading');
    setPost(null);

    const loadBlogPost = async () => {
      try {
        const allModules = { ...publishedModules, ...draftModules };
        const matchingPath = Object.keys(allModules).find(
          (modulePath) => modulePath.split('/').pop().replace('.md', '') === slug
        );

        if (!matchingPath) {
          if (isActive) setStatus('not_found');
          return;
        }

        const mod = await allModules[matchingPath]();
        if (!isActive) return;

        const processed = processShortcodes(mod.html);

        setPost({
          slug,
          ...processed,
          attributes: mod.attributes,
          isDraft: matchingPath.includes('/drafts/'),
        });
        setStatus('found');
      } catch (error) {
        console.error('Error loading blog post:', error);
        if (isActive) setStatus('not_found');
      }
    };

    loadBlogPost();

    return () => {
      isActive = false;
    };
  }, [slug]);

  // Add copy functionality for code elements
  useEffect(() => {
    const content = contentRef.current;
    if (!content || !post) return;

    const handleCodeClick = async (e) => {
      if (e.target.tagName === 'CODE') {
        try {
          await navigator.clipboard.writeText(e.target.textContent);

          const originalColor = e.target.style.backgroundColor;
          e.target.style.backgroundColor = '#3a3a3a';
          setTimeout(() => {
            e.target.style.backgroundColor = originalColor;
          }, 200);
        } catch (err) {
          console.error('Failed to copy text:', err);
        }
      }
    };

    content.addEventListener('click', handleCodeClick);
    return () => content.removeEventListener('click', handleCodeClick);
  }, [post]);

  // Mount and cleanly unmount dynamic React embeds (calculator, tweets, YouTube, visualizations)
  useEffect(() => {
    const content = contentRef.current;
    if (!post || !content) return;

    let isActive = true;
    const mounted = [];

    const mountComponent = (placeholder, element, className = '') => {
      if (!placeholder || !isActive) return;
      placeholder.innerHTML = '';
      const container = document.createElement('div');
      if (className) container.className = className;
      placeholder.appendChild(container);
      const root = createRoot(container);
      root.render(element);
      mounted.push({ root, placeholder });
    };

    // Walking calculators
    for (let index = 0; index < post.calculatorCount; index++) {
      const placeholder = content.querySelector(`#walking-calculator-${index}`);
      mountComponent(placeholder, <WalkingCalculator />);
    }

    // Tweet embeds
    post.tweetEmbeds.forEach(({ id, url }, index) => {
      const placeholder = content.querySelector(`#tweet-embed-${index}`);
      mountComponent(placeholder, <TweetEmbed tweetId={id} tweetUrl={url} />);
    });

    // YouTube embeds
    post.youtubeEmbeds.forEach(({ id, url }, index) => {
      const placeholder = content.querySelector(`#youtube-embed-${index}`);
      mountComponent(placeholder, <YouTubeEmbed videoId={id} videoUrl={url} />);
    });

    // Visualization embeds (lazy-loaded)
    if (post.vizEmbeds.length > 0) {
      post.vizEmbeds.forEach(async (slugValue, index) => {
        const placeholder = content.querySelector(`#viz-embed-${index}`);
        if (!placeholder) return;

        try {
          const VisualizationComponent = await loadVisualizationComponent(slugValue);
          if (!isActive) return;

          if (!VisualizationComponent) {
            placeholder.innerHTML = `<p class="viz-error">Visualization "${slugValue}" not found.</p>`;
            return;
          }

          mountComponent(placeholder, <VisualizationComponent />, 'viz-container');
        } catch (error) {
          console.error('Error rendering visualization:', error);
          if (isActive) {
            placeholder.innerHTML = '<p class="viz-error">Unable to load visualization.</p>';
          }
        }
      });
    }

    return () => {
      isActive = false;
      const toUnmount = mounted.splice(0);
      queueMicrotask(() => {
        toUnmount.forEach(({ root, placeholder }) => {
          try {
            root.unmount();
          } catch {
            // Ignore already-unmounted roots
          }
          if (placeholder) {
            placeholder.innerHTML = '';
          }
        });
      });
    };
  }, [post]);

  // Render embedded notes with cancellation and delegated navigation
  useEffect(() => {
    const content = contentRef.current;
    if (!post || !content || post.embedMatches.length === 0) return;

    let isActive = true;

    post.embedMatches.forEach((noteSlug, index) => {
      const placeholder = content.querySelector(`#embedded-note-${index}`);
      if (!placeholder) return;

      placeholder.innerHTML = '';
      const container = document.createElement('div');
      container.className = 'embedded-note-container';
      container.innerHTML = `
        <div class="embedded-note">
          <div class="embedded-note-header">
            <h3>
              <a href="/notes/${noteSlug}" class="embedded-note-title">Loading note...</a>
            </h3>
          </div>
          <div class="embedded-note-content">
            <p>Loading...</p>
          </div>
          <a href="/notes/${noteSlug}" class="embedded-note-link">
            View full note →
          </a>
        </div>
      `;
      placeholder.appendChild(container);

      const loadEmbeddedNote = async () => {
        try {
          const matchingPath = Object.keys(noteModules).find(
            (modulePath) => modulePath.split('/').pop().replace('.md', '') === noteSlug
          );

          if (!matchingPath) {
            if (!isActive) return;
            const contentElement = container.querySelector('.embedded-note-content');
            if (contentElement) contentElement.innerHTML = '<p>Note not found.</p>';
            return;
          }

          const mod = await noteModules[matchingPath]();
          if (!isActive) return;

          const titleElement = container.querySelector('.embedded-note-title');
          const contentElement = container.querySelector('.embedded-note-content');
          const headerElement = container.querySelector('.embedded-note-header');

          if (titleElement) {
            titleElement.textContent = mod.attributes.title || noteSlug;
          }

          if (contentElement) {
            populateEmbeddedNotePreview(contentElement, mod.html, noteSlug, mod.attributes || {});
          }

          if (titleElement && mod.attributes.title) {
            const titleContainer = document.createElement('div');
            titleContainer.className = 'title-container';
            const titleParent = titleElement.parentNode;
            titleContainer.appendChild(titleElement);
            titleParent.appendChild(titleContainer);

            if (mod.attributes.rating) {
              const ratingElement = document.createElement('div');
              ratingElement.className = 'rating';
              ratingElement.textContent = `Rating: ${mod.attributes.rating}/5`;
              titleContainer.appendChild(ratingElement);
            }
          }

          if (headerElement && mod.attributes.tags && mod.attributes.tags.length > 0) {
            const tagsElement = document.createElement('div');
            tagsElement.className = 'tags';

            mod.attributes.tags.forEach((tag) => {
              const tagLink = document.createElement('a');
              tagLink.href = `/notes/tags/${tag}`;
              tagLink.className = 'tag';
              tagLink.textContent = `#${tag}`;
              tagsElement.appendChild(tagLink);
            });

            headerElement.appendChild(tagsElement);
          }
        } catch (error) {
          console.error('Error loading note:', error);
          if (!isActive) return;
          const contentElement = container.querySelector('.embedded-note-content');
          if (contentElement) {
            contentElement.innerHTML = '<p>Error loading note.</p>';
          }
        }
      };

      loadEmbeddedNote();
    });

    const handleWikiClick = (e) => {
      const wikiEl = e.target.closest('.wiki-link');
      if (wikiEl) {
        navigate(`/notes/${wikiEl.textContent.trim()}`);
      }
    };

    content.addEventListener('click', handleWikiClick);
    return () => {
      isActive = false;
      content.removeEventListener('click', handleWikiClick);
    };
  }, [post, navigate]);

  // Preserve anchor IDs on headings (assigning only when missing) and handle anchor/footnote clicks
  useEffect(() => {
    const content = contentRef.current;
    if (!post || !content) return;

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

    const handleAnchorClick = (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.slice(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          const isFootnote = targetId.startsWith('fn') || targetId.startsWith('fnref');
          if (isFootnote) {
            const originalBg = targetElement.style.backgroundColor;
            targetElement.style.backgroundColor = 'rgba(93, 139, 244, 0.2)';
            targetElement.style.transition = 'background-color 0.5s ease';

            setTimeout(() => {
              targetElement.style.backgroundColor = originalBg;
            }, 1500);

            const offset = 80;
            const y = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          } else {
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }

          window.history.replaceState(null, '', href);
        }
      }
    };

    content.addEventListener('click', handleAnchorClick);
    return () => content.removeEventListener('click', handleAnchorClick);
  }, [post]);

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (status === 'not_found' || !post) {
    return (
      <div className="blog-container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h1>Post Not Found</h1>
        <p style={{ margin: '1rem 0 2rem', color: 'var(--text-muted)' }}>
          The blog post you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link to="/blog">← Back to all blog posts</Link>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <article className="blog-post" style={{ position: 'relative' }}>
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
        <h1>{post.attributes.title}</h1>
        <div className="date-container">
          <div className="date">
            <span className="date-label">Published: </span>
            {new Date(post.attributes.date || post.attributes.created).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              timeZone: 'UTC'
            })}
          </div>
          {post.attributes.last_edited && (
            <div className="date modified">
              <span className="date-label">Last updated: </span>
              {new Date(post.attributes.last_edited).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC'
              })}
              {String(post.attributes.last_edited).includes(':') && (
                <span className="time">
                  {" at "}
                  {new Date(post.attributes.last_edited).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZone: 'UTC'
                  })}
                </span>
              )}
            </div>
          )}
        </div>
        {post.attributes.description && (
          <p className="description">{post.attributes.description}</p>
        )}
        <div
          ref={contentRef}
          className="blog-content"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
      <Newsletter />
    </div>
  );
}

export default BlogPost;
