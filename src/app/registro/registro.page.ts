import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCardTitle, IonRow, IonCol, IonCard, IonSplitPane, IonGrid, IonSegmentButton, IonButton, IonButtons, IonMenuButton, IonSearchbar, IonSegment, IonLabel, IonIcon, IonMenu, IonAvatar, IonChip, IonText, IonCheckbox, IonInput, IonItem } from '@ionic/angular';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone:true,
  imports: [IonInput, IonText,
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
    IonChip, 
    IonCheckbox,
    IonItem,
  ],
})
export class RegistroPage {
  constructor() {}
}

