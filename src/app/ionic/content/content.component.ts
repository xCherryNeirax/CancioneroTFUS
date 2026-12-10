import { Component } from '@angular/core';
import {
  IonHeader,
  IonTitle,
  IonFooter,
  IonToolbar,
  IonContent,
} from '@ionic/angular';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.scss'],
  standalone: true,
  imports: [IonHeader, IonTitle, IonFooter, IonToolbar, IonContent],
})
export class ContentComponent {}