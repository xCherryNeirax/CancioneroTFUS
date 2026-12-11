import { CommonModule } from '@angular/common';
import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCardTitle, IonRow, IonCol, IonCard, IonSplitPane, IonGrid, IonSegmentButton, IonButton, IonButtons, IonMenuButton, IonSearchbar, IonSegment, IonLabel, IonIcon, IonMenu, IonAvatar, IonChip, IonText } from '@ionic/angular';

@Component({
  selector: 'app-cancion-detalle',
  templateUrl: './cancion-detalle.page.html',
  styleUrls: ['./cancion-detalle.page.scss'],
  imports: [IonText, 
    IonAvatar,
    IonMenu,
    IonSegmentButton,
    IonSplitPane,
    IonCard,
    IonCol,
    IonRow,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonGrid,
    IonButton,
    IonButtons,
    IonMenuButton,
    IonSearchbar,
    IonSegment,
    IonLabel,
    IonIcon,
    IonChip
],
})
export class CancionDetallePage {
  private route = inject(ActivatedRoute);
  nombreCancion =
    this.route.snapshot.paramMap.get('nombre') || '';
}
