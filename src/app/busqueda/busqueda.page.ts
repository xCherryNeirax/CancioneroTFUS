import { CommonModule } from '@angular/common';
import { Component, ViewChild, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonCardTitle, IonCard, IonSplitPane,IonButton, IonButtons, IonMenuButton, IonSearchbar, IonMenu, IonAvatar,IonText, IonCheckbox, IonGrid, IonRow, IonCol} from '@ionic/angular';

import { CancionesService } from '../canciones.service';

@Component({
  selector: 'app-busqueda',
  templateUrl: './busqueda.page.html',
  styleUrls: ['./busqueda.page.scss'],
  standalone: true,
  imports: [
    IonText, IonAvatar, IonMenu, IonSplitPane, IonCard, IonCardTitle,
    IonContent, IonHeader, IonToolbar, IonButton, IonButtons, IonMenuButton,
    IonSearchbar, IonCheckbox, IonGrid, IonRow, IonCol,
    CommonModule, FormsModule
  ],
})
export class BusquedaPage {
  private servicio = inject(CancionesService);
  private router = inject(Router);
  canciones = this.servicio.canciones

  @ViewChild(IonSearchbar) searchbar!: IonSearchbar;

  texto = signal('');
  resultados = computed(() => {
    const q = this.normalizar(this.texto());
    if (!q) return [];
    return this.servicio.canciones.filter(c => this.normalizar(c.nombre).includes(q));
  });

  ionViewDidEnter():void {
    this.searchbar.setFocus();
  }

  onInput(ev: Event):void {
    this.texto.set((ev as CustomEvent).detail.value ?? '');
  }

  abrir(nombre: string):void {
    this.router.navigate(['/cancion', nombre]);   // ajusta a tu ruta de detalle
  }

  private normalizar(s: string):string {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
}