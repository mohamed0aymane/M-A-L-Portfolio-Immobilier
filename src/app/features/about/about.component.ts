
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ABOUT_VALUES,
  ABOUT_STATS,
  ABOUT_SERVICES,
  ABOUT_COMMITMENTS,
  ABOUT_STEPS,
  ABOUT_FEATURES, ABOUT_EXPERTISE
} from '../../core/data/abouts.data';
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})


export class AboutComponent {
  values = ABOUT_VALUES;
  stats = ABOUT_STATS;
  services = ABOUT_SERVICES;
  commitments = ABOUT_COMMITMENTS;
  steps = ABOUT_STEPS;
  features = ABOUT_FEATURES;
  expertise = ABOUT_EXPERTISE;
}
