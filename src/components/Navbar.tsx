import React from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonSearchbar, IonSegment, IonSegmentButton, IonLabel } from '@ionic/react';
import './Navbar.css';

interface NavbarProps {
  segment: string;
  onSegmentChange: (value: string) => void;
  searchText: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ segment, onSegmentChange, searchText, onSearchChange, onSearch }) => {
  return (
    <IonHeader>
      <IonToolbar color="primary">
        <IonTitle>Book Search</IonTitle>
        <IonButtons slot="end">
          <IonButton onClick={onSearch}>Buscar</IonButton>
        </IonButtons>
      </IonToolbar>
      <IonToolbar>
        <IonSearchbar
          value={searchText}
          onIonChange={e => onSearchChange(e.detail.value!)}
          placeholder="Buscar libro..."
          showCancelButton="focus"
          onKeyUp={e => (e.key === 'Enter' ? onSearch() : undefined)}
        />
        <IonSegment value={segment} onIonChange={e => onSegmentChange(e.detail.value!)}>
          <IonSegmentButton value="library">
            <IonLabel>Librería</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="favorites">
            <IonLabel>Favoritos</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="read">
            <IonLabel>Leídos</IonLabel>
          </IonSegmentButton>
        </IonSegment>
      </IonToolbar>
    </IonHeader>
  );
};

export default Navbar;
