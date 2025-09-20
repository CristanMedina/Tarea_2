import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-componente-c',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente-c.component.html',
  styleUrls: ['./componente-c.component.scss']
})
export class ComponenteCComponent {
  @Input() userName: string = '';
}
