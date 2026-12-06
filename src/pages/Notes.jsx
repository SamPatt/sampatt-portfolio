import { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../components/ComponentStyles.css';

function Notes() {
  const [allNotes, setAllNotes] = useState([]);
  const [tags, setTags] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [showAllTags, setShowAllTags] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [tagListVisible, setTagListVisible] = useState(!isMobile);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const notesPerPage = 10;

  // Handler for search input changes
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    if (e.target.value.trim() !== '') {
      setTagListVisible(true);
    }
    setCurrentPage(1);
  };
  const { tag } = useParams();

  const tagThreshold = 10;

  // State to track current window width for responsive UI
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Track window resize for mobile/desktop layouts
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setWindowWidth(width);

      const mobile = width <= 768;
      setIsMobile(mobile);
      if (!mobile && !tagListVisible) {
        setTagListVisible(true);
      } else if (mobile && tagListVisible && !showAllTags) {
        setTagListVisible(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [tagListVisible, showAllTags]);

  // Load the lightweight pre-built notes index once
  useEffect(() => {
    let isActive = true;

    const loadNotesIndex = async () => {
      try {
        const { default: notesIndex } = await import('../generated/notes-index.json');
        if (!isActive) return;
        setAllNotes(notesIndex.notes || []);
        setTags(notesIndex.tags || {});
      } catch (error) {
        console.error('Error loading notes index:', error);
      }
    };

    loadNotesIndex();

    return () => {
      isActive = false;
    };
  }, []);

  // Reset to page 1 when tag changes
  useEffect(() => {
    setCurrentPage(1);
  }, [tag]);

  // Filter notes by tag without refetching anything
  const notes = useMemo(() => {
    if (!tag) return allNotes;
    return allNotes.filter((note) => note.tags && note.tags.includes(tag));
  }, [allNotes, tag]);

  // Sort tags by count (descending)
  const sortedTags = useMemo(
    () => Object.entries(tags).sort((a, b) => b[1] - a[1]),
    [tags]
  );

  // Filter tags based on search
  const filteredTags = sortedTags.filter(([tagName]) =>
    tagName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Determine which tags to show
  const tagsToShow = showAllTags || searchTerm.trim() !== ''
    ? filteredTags
    : filteredTags.filter(([, count]) => count >= tagThreshold);

  // Pagination logic
  const indexOfLastNote = currentPage * notesPerPage;
  const indexOfFirstNote = indexOfLastNote - notesPerPage;
  const currentNotes = notes.slice(indexOfFirstNote, indexOfLastNote);
  const totalPages = Math.ceil(notes.length / notesPerPage);

  // Page navigation handlers
  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    window.scrollTo(0, 0);
  };

  const handlePageClick = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const isMobileView = windowWidth <= 480;
    const isVeryNarrow = windowWidth <= 360;
    const maxVisiblePages = isVeryNarrow ? 1 : (isMobileView ? 3 : 5);

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      let startPage;
      let endPage;

      if (isVeryNarrow) {
        if (currentPage === 1 || currentPage === totalPages) {
          startPage = totalPages + 1;
          endPage = totalPages;
        } else {
          startPage = currentPage;
          endPage = currentPage;
        }
      } else if (isMobileView) {
        startPage = Math.max(2, currentPage);
        endPage = Math.min(totalPages - 1, currentPage);

        if (currentPage === 1) {
          endPage = Math.min(totalPages - 1, 2);
        } else if (currentPage === totalPages) {
          startPage = Math.max(2, totalPages - 1);
        }
      } else {
        startPage = Math.max(2, currentPage - 1);
        endPage = Math.min(totalPages - 1, currentPage + 1);

        if (currentPage <= 3) {
          endPage = Math.min(totalPages - 1, 4);
        } else if (currentPage >= totalPages - 2) {
          startPage = Math.max(2, totalPages - 3);
        }
      }

      if (startPage > 2) {
        pages.push('...');
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (endPage < totalPages - 1) {
        pages.push('...');
      }

      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="notes-container">
      <h1>{tag ? `Notes tagged with #${tag}` : 'All Notes'}</h1>

      <div className="notes-layout">
        <div className="notes-sidebar">
          <div className="tags-container">
            <div className="tags-header">
              <h3>Tags</h3>
              <button
                className="tags-toggle-button"
                onClick={() => setTagListVisible(!tagListVisible)}
              >
                {tagListVisible ? 'Hide' : 'Show'}
              </button>
            </div>

            {tagListVisible && (
              <>
                <div className="tags-search">
                  <input
                    type="text"
                    placeholder="Search tags..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="tags-search-input"
                  />
                </div>

                <div className="tags-list">
                  {tagsToShow.map(([tagName, count]) => (
                    <Link
                      key={tagName}
                      to={`/notes/tags/${tagName}`}
                      className={`tag ${tag === tagName ? 'active' : ''}`}
                    >
                      #{tagName} <span className="tag-count">({count})</span>
                    </Link>
                  ))}
                </div>

                {!showAllTags && searchTerm.trim() === '' && filteredTags.length > tagsToShow.length && (
                  <button
                    className="show-more-tags"
                    onClick={() => setShowAllTags(true)}
                  >
                    Show {filteredTags.length - tagsToShow.length} more tags
                  </button>
                )}

                {showAllTags && searchTerm.trim() === '' && (
                  <button
                    className="show-less-tags"
                    onClick={() => setShowAllTags(false)}
                  >
                    Show fewer tags
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        <div className="notes-list">
          {notes.length === 0 ? (
            <p>No notes found{tag ? ` with tag #${tag}` : ''}.</p>
          ) : (
            <>
              {currentNotes.map((note) => (
                <article key={note.slug} className="note-preview">
                  <Link to={`/notes/${note.slug}`}>
                    <h2>{note.title}</h2>
                  </Link>

                  <div className="note-meta">
                    {(note.created || note.date) && (
                      <span className="date">
                        {new Date(note.created || note.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'numeric',
                          day: 'numeric',
                          timeZone: 'UTC'
                        })}
                      </span>
                    )}

                    {note.rating !== undefined && (
                      <span className="rating">
                        Rating: {note.rating}/5
                      </span>
                    )}
                  </div>

                  {note.tags && note.tags.length > 0 && (
                    <div className="tags">
                      {note.tags.map((noteTag) => (
                        <Link key={noteTag} to={`/notes/tags/${noteTag}`} className="tag">
                          #{noteTag}
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="note-preview-content">
                    {note.excerpt}
                    {note.truncated ? '...' : ''}
                  </div>

                  <Link to={`/notes/${note.slug}`} className="read-more">
                    Read More →
                  </Link>
                </article>
              ))}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="pagination-button"
                    aria-label="Previous page"
                  >
                    ← {windowWidth > 480 ? 'Previous' : ''}
                  </button>

                  <div className="pagination-numbers">
                    {getPageNumbers().map((page, index) => (
                      page === '...' ? (
                        <span key={`ellipsis-${index}`} className="pagination-ellipsis">...</span>
                      ) : (
                        <button
                          key={page}
                          onClick={() => handlePageClick(page)}
                          className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                          aria-label={`Page ${page}`}
                          aria-current={currentPage === page ? 'page' : undefined}
                        >
                          {page}
                        </button>
                      )
                    ))}
                  </div>

                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="pagination-button"
                    aria-label="Next page"
                  >
                    {windowWidth > 480 ? 'Next' : ''} →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notes;
