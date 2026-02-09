import { useState } from 'react';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { CATEGORIES } from '../utils/constants';

const SubjectsPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const fetchSubjectBooks = async (subject) => {
    setLoading(true);
    setSelectedSubject(subject);
    try {
      const response = await fetch(`https://openlibrary.org/subjects/${subject.toLowerCase()}.json?limit=12`);
      const data = await response.json();
      
      // Transform subject API book format to match search API format roughly
      const transformedBooks = (data.works || []).map(work => ({
        key: work.key,
        title: work.title,
        author_name: work.authors ? work.authors.map(a => a.name) : [],
        first_publish_year: work.first_publish_year,
        cover_id: work.cover_id
      }));
      
      setBooks(transformedBooks);
    } catch (error) {
      console.error('Error fetching subject books:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Browse by Subject</h1>
      <p>Select a category to explore popular books</p>

      <div className="subjects-grid">
        {CATEGORIES.map((subject) => (
          <div 
            key={subject} 
            className={`subject-card ${selectedSubject === subject ? 'active' : ''}`}
            onClick={() => fetchSubjectBooks(subject)}
          >
            {subject}
          </div>
        ))}
      </div>

      {selectedSubject && (
        <section style={{ marginTop: '3rem' }}>
          <h2>Books in {selectedSubject}</h2>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="book-grid" style={{ marginTop: '1.5rem' }}>
              {books.map((book) => (
                <BookCard key={book.key} book={book} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default SubjectsPage;
