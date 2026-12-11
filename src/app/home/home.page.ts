import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonMenu,
  IonButtons,
  IonSplitPane,
  IonSearchbar,
  IonMenuButton,
  IonAvatar,
  IonButton,
  IonSegmentButton,
  IonSegment,
  IonLabel,
  IonCard,
  IonCardTitle,
  IonIcon
} from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    IonHeader,
    IonToolbar,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonMenu,
    IonButtons,
    IonSplitPane,
    IonSearchbar,
    IonMenuButton,
    IonAvatar,
    IonButton,
    IonSegmentButton,
    IonSegment,
    IonLabel,
    IonCard,
    IonCardTitle,
    IonIcon
  ],
})
export class HomePage {

  canciones = [
    { nombre: 'Clavelitos' },
    { nombre: 'Adelita' },
    { nombre: 'Amor de mis amores' },
    { nombre: 'La Bikina' },
    { nombre: 'Cielito lindo' },
    { nombre: 'México lindo' },
    { nombre: 'Granada' },
    { nombre: 'El rey' },
    { nombre: 'Volver' },
    { nombre: 'La llorona' },
    { nombre: 'Bésame mucho' },
    { nombre: 'Sabor a mí' }
  ];

  constructor() {}

}