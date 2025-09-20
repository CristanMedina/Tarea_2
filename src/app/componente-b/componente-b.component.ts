import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ComponenteCComponent } from '../componente-c/componente-c.component';

@Component({
  selector: 'app-componente-b',
  standalone: true,
  imports: [FormsModule, ComponenteCComponent],
  templateUrl: './componente-b.component.html',
  styleUrls: ['./componente-b.component.scss']
})
export class ComponenteBComponent {
  userName: string = 'Usuario';
}
