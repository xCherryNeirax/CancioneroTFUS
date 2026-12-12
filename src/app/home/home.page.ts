import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';         
import { Router, RouterLink } from '@angular/router';       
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

import { CancionesService } from '../canciones.service';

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
  private router = inject(Router);
  private servicio=inject(CancionesService);
  canciones=this.servicio.canciones;

  irABusqueda():void {
    this.router.navigate(['/busqueda']);
  }
}