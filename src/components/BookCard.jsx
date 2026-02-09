import { Link } from 'react-router-dom';

function BookCard({ book }) {
  const coverUrl = book.cover_id 
    ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
    : `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;

  const workId = book.key.split('/').pop();

  return (
    <div className="book-card">
      <img src={coverUrl} alt={book.title} className="book-cover" onError={(e) => { e.target.src = 'https://via.placeholder.com/200x300?text=No+Cover'; }} />
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-authors">
          {book.author_name ? book.author_name.join(', ') : 'Unknown Author'}
        </p>
        <p className="book-year">Published: {book.first_publish_year || 'N/A'}</p>
        <Link to={`/book/${workId}`} className="view-details">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default BookCard;
