
import React, { useState } from 'react';
import { IonContent, IonPage, IonModal } from '@ionic/react';
import Navbar from '../components/Navbar';
import BookList, { Book, exampleBooks } from '../components/BookList';
import BookDetail from './BookDetail';
import './Home.css';

const Home: React.FC = () => {

  const [segment, setSegment] = useState<string>('library');
  const [searchText, setSearchText] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]); // Usar título como id
  const [read, setRead] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<Book[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!searchText.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(searchText)}&maxResults=12`
      );
      const data = await response.json();
      if (data.items) {
        const books: Book[] = data.items.map((item: any) => ({
          title: item.volumeInfo.title || 'Sin título',
          authors: item.volumeInfo.authors || ['Desconocido'],
          publishedDate: item.volumeInfo.publishedDate || 'Desconocido',
          thumbnail:
            (item.volumeInfo.imageLinks && item.volumeInfo.imageLinks.thumbnail) ||
            'https://via.placeholder.com/128x180?text=No+Image',
          link: item.volumeInfo.infoLink || '#',
        }));
        setSearchResults(books);
      } else {
        setSearchResults([]);
      }
    } catch (err) {
      setError('Error al buscar libros. Intenta de nuevo.');
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
  };

  const handleToggleFavorite = () => {
    if (!selectedBook) return;
    setFavorites(favorites =>
      favorites.includes(selectedBook.title)
        ? favorites.filter(t => t !== selectedBook.title)
        : [...favorites, selectedBook.title]
    );
  };

  const handleToggleRead = () => {
    if (!selectedBook) return;
    setRead(read =>
      read.includes(selectedBook.title)
        ? read.filter(t => t !== selectedBook.title)
        : [...read, selectedBook.title]
    );
  };

  // Obtener todos los libros de ejemplo
  const allBooks = exampleBooks;

  // Filtrar favoritos y leídos
  const favoriteBooks = allBooks.filter(b => favorites.includes(b.title));
  const readBooks = allBooks.filter(b => read.includes(b.title));

  return (
    <IonPage>
      <Navbar
        segment={segment}
        onSegmentChange={setSegment}
        searchText={searchText}
        onSearchChange={setSearchText}
        onSearch={handleSearch}
      />
      <IonContent fullscreen>
        {segment === 'library' && (
          <>
            {loading && <div style={{textAlign:'center',margin:'2em'}}>Buscando libros...</div>}
            {error && <div style={{color:'red',textAlign:'center'}}>{error}</div>}
            {searchResults ? (
              <BookList books={searchResults} onBookClick={handleBookClick} />
            ) : (
              <BookList onBookClick={handleBookClick} />
            )}
          </>
        )}
        {segment === 'favorites' && (
          <BookList books={favoriteBooks} onBookClick={handleBookClick} />
        )}
        {segment === 'read' && (
          <BookList books={readBooks} onBookClick={handleBookClick} />
        )}
        <IonModal isOpen={!!selectedBook} onDidDismiss={() => setSelectedBook(null)}>
          {selectedBook && (
            <BookDetail
              book={selectedBook}
              isFavorite={favorites.includes(selectedBook.title)}
              isRead={read.includes(selectedBook.title)}
              onToggleFavorite={handleToggleFavorite}
              onToggleRead={handleToggleRead}
              onClose={() => setSelectedBook(null)}
            />
          )}
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Home;
