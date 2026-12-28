import { Component } from '@angular/core';

import { ContactComponent } from '../contact/contact.component';
import { PropertiesComponent } from '../properties/pages/properties/properties.component';
import { AboutComponent } from '../about/about.component';
import { ProjectsComponent } from '../projects/pages/projects/projects.component';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
 imports: [
  RouterLink,
  ContactComponent,
  PropertiesComponent,
  AboutComponent,
  ProjectsComponent

],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
   
}
