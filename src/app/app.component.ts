import { Component } from '@angular/core';
import { ComponenteAComponent } from './componente-a/componente-a.component';
import { ComponenteBComponent } from './componente-b/componente-b.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ComponenteAComponent, ComponenteBComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'angular-task';
}
