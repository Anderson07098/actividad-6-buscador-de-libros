import React from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonImg, IonLabel } from '@ionic/react';
import { Book } from '../components/BookList';

interface BookDetailProps {
  book: Book;
  isFavorite: boolean;
  isRead: boolean;
  onToggleFavorite: () => void;
  onToggleRead: () => void;
  onClose: () => void;
}

const BookDetail: React.FC<BookDetailProps> = ({ book, isFavorite, isRead, onToggleFavorite, onToggleRead, onClose }) => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Detalle del Libro</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonImg src={book.thumbnail} alt={book.title} style={{ maxWidth: 180, margin: '0 auto' }} />
        <IonLabel>
          <h2>{book.title}</h2>
          <p><b>Autor(es):</b> {book.authors.join(', ')}</p>
          <p><b>Año de publicación:</b> {book.publishedDate}</p>
        </IonLabel>
        <IonButton expand="block" color={isFavorite ? 'danger' : 'primary'} onClick={onToggleFavorite}>
          {isFavorite ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
        </IonButton>
        <IonButton expand="block" color={isRead ? 'medium' : 'success'} onClick={onToggleRead}>
          {isRead ? 'Marcar como No Leído' : 'Marcar como Leído'}
        </IonButton>
        <IonButton expand="block" fill="clear" onClick={onClose}>Cerrar</IonButton>
      </IonContent>
    </IonPage>
  );
};

export default BookDetail;
