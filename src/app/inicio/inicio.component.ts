import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GaleriaComponent } from '../galeria/galeria.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule,GaleriaComponent,RouterModule, ReactiveFormsModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
  standalone: true
})
export class InicioComponent {

}
