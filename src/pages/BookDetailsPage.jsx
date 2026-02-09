import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://openlibrary.org/works/${id}.json`);
        const data = await response.json();
        setBook(data);
      } catch (error) {
        console.error('Error fetching book details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchBookDetails();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!book) return <div className="loading">📚 Book not found.</div>;

  const coverUrl = book.covers 
    ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
    : 'https://via.placeholder.com/350x500?text=No+Cover';

  return (
    <div className="page-container">
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
        <ArrowLeft size={18} /> Back to Results
      </button>

      <div className="details-grid">
        <div className="details-image-container">
          <img src={coverUrl} alt={book.title} className="details-cover" onError={(e) => { e.target.src = 'https://via.placeholder.com/350x500?text=No+Cover'; }} />
        </div>

        <div className="details-info">
          <h1>{book.title}</h1>
          
          <div className="detail-item">
            <span className="child-label">Description</span>
            <p style={{color: 'var(--text-secondary)'}}>
              {typeof book.description === 'string' 
                ? book.description 
                : (book.description?.value || 'No description available for this work.')}
            </p>
          </div>

          <div className="detail-item">
            <span className="child-label">Subjects</span>
            <p>{book.subjects ? book.subjects.slice(0, 10).join(', ') : 'N/A'}</p>
          </div>

          <div className="detail-grid-responsive">
            <div className="detail-item">
              <span className="child-label">First Published</span>
              <p>{book.first_publish_date || 'N/A'}</p>
            </div>
            {book.covers && (
              <div className="detail-item">
                <span className="child-label">Open Library ID</span>
                <p>{id}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;
