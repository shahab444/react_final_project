import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { CATEGORIES } from '../utils/constants';

const SearchPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [params, setParams] = useState({
    title: '',
    author: '',
    subject: '',
    limit: 10
  });

  const fetchBooks = async () => {
    setLoading(true);
    try {
      let url = 'https://openlibrary.org/search.json?';
      const queryParams = new URLSearchParams();
      
      if (params.title) queryParams.append('title', params.title);
      if (params.author) queryParams.append('author', params.author);
      if (params.subject) queryParams.append('subject', params.subject);
      
      queryParams.append('limit', params.limit);
      
      const response = await fetch(url + queryParams.toString());
      const data = await response.json();
      setBooks(data.docs || []);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch to show some books
    const fetchDefaultBooks = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://openlibrary.org/search.json?q=random&limit=10');
        const data = await response.json();
        setBooks(data.docs || []);
      } catch (error) {
        console.error('Error fetching default books:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDefaultBooks();
  }, []);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    fetchBooks();
  };

  const handleClear = () => {
    setParams({ title: '', author: '', subject: '', limit: 10 });
    // Re-fetch default books on clear
    const fetchDefaultBooks = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://openlibrary.org/search.json?q=random&limit=10');
        const data = await response.json();
        setBooks(data.docs || []);
      } catch (error) {
        console.error('Error fetching default books:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDefaultBooks();
  };

  return (
    <div className="page-container">
      <h1>Search Books</h1>
      <p>Discover millions of books from Open Library</p>

      <section className="search-section">
        <form onSubmit={handleSearch}>
          <div className="search-grid">
            <div className="input-group">
              <label>Book Title</label>
              <input 
                type="text" 
                placeholder="Search by title..." 
                value={params.title}
                onChange={(e) => setParams({...params, title: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>Author Name</label>
              <input 
                type="text" 
                placeholder="Search by author..." 
                value={params.author}
                onChange={(e) => setParams({...params, author: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>Subject</label>
              <select 
                value={params.subject}
                onChange={(e) => setParams({...params, subject: e.target.value})}
              >
                <option value="">Select Subject</option>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="button-group">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Searching...' : <span style={{display:'flex', alignItems:'center', gap:'0.5rem'}}><Search size={18}/> Search</span>}
            </button>
            <button type="button" className="btn-secondary" onClick={handleClear}>
              <span style={{display:'flex', alignItems:'center', gap:'0.5rem'}}><X size={18}/> Clear</span>
            </button>
          </div>
        </form>
      </section>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard key={book.key} book={book} />
          ))}
          {!loading && books.length === 0 && (
            <div style={{gridColumn: '1/-1', textAlign:'center', color: 'var(--text-muted)', padding: '2rem', fontSize: '1.05rem'}}>
              ✨ Try searching for a book to see results!
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
