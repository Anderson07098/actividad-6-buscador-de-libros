import React from 'react';
import { IonList, IonItem, IonLabel, IonAvatar, IonImg } from '@ionic/react';

export interface Book {
  title: string;
  authors: string[];
  publishedDate: string;
  thumbnail: string;
  link: string;
}

export const exampleBooks: Book[] = [
  {
    title: 'Harry Potter y la piedra filosofal',
    authors: ['J.K. Rowling'],
    publishedDate: '1997',
    thumbnail: 'https://books.google.com/books/content?id=HjGfAAAACAAJ&printsec=frontcover&img=1&zoom=1',
    link: 'https://books.google.com/books?id=HjGfAAAACAAJ',
  },
  {
    title: 'Cien años de soledad',
    authors: ['Gabriel García Márquez'],
    publishedDate: '1967',
    thumbnail: 'https://books.google.com/books/content?id=QF8bAAAACAAJ&printsec=frontcover&img=1&zoom=1',
    link: 'https://books.google.com/books?id=QF8bAAAACAAJ',
  },
  {
    title: 'El principito',
    authors: ['Antoine de Saint-Exupéry'],
    publishedDate: '1943',
    thumbnail: 'https://books.google.com/books/content?id=8QwqAAAAYAAJ&printsec=frontcover&img=1&zoom=1',
    link: 'https://books.google.com/books?id=8QwqAAAAYAAJ',
  },
  {
    title: 'Don Quijote de la Mancha',
    authors: ['Miguel de Cervantes'],
    publishedDate: '1605',
    thumbnail: 'https://books.google.com/books/content?id=Qw4bAAAACAAJ&printsec=frontcover&img=1&zoom=1',
    link: 'https://books.google.com/books?id=Qw4bAAAACAAJ',
  },
  {
    title: 'Orgullo y prejuicio',
    authors: ['Jane Austen'],
    publishedDate: '1813',
    thumbnail: 'https://books.google.com/books/content?id=8w4bAAAACAAJ&printsec=frontcover&img=1&zoom=1',
    link: 'https://books.google.com/books?id=8w4bAAAACAAJ',
  },
  {
    title: '1984',
    authors: ['George Orwell'],
    publishedDate: '1949',
    thumbnail: 'https://books.google.com/books/content?id=kotPYEqx7kMC&printsec=frontcover&img=1&zoom=1',
    link: 'https://books.google.com/books?id=kotPYEqx7kMC',
  },
  {
    title: 'El señor de los anillos',
    authors: ['J.R.R. Tolkien'],
    publishedDate: '1954',
    thumbnail: 'https://books.google.com/books/content?id=2l8bAAAACAAJ&printsec=frontcover&img=1&zoom=1',
    link: 'https://books.google.com/books?id=2l8bAAAACAAJ',
  },
  {
    title: 'Crónica de una muerte anunciada',
    authors: ['Gabriel García Márquez'],
    publishedDate: '1981',
    thumbnail: 'https://books.google.com/books/content?id=3w4bAAAACAAJ&printsec=frontcover&img=1&zoom=1',
    link: 'https://books.google.com/books?id=3w4bAAAACAAJ',
  },
];


interface BookListProps {
  books?: Book[];
  onBookClick?: (book: Book) => void;
}

const BookList: React.FC<BookListProps> = ({ books = exampleBooks, onBookClick }) => (
  <IonList>
    {books.map((book, idx) => (
      <IonItem key={idx} button onClick={() => onBookClick ? onBookClick(book) : window.open(book.link, '_blank')}>
        <IonAvatar slot="start">
          <IonImg src={book.thumbnail} alt={book.title} />
        </IonAvatar>
        <IonLabel>
          <h2>{book.title}</h2>
          <p>{book.authors.join(', ')}</p>
          <p>{book.publishedDate}</p>
        </IonLabel>
      </IonItem>
    ))}
  </IonList>
);

export default BookList;
