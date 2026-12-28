
import { Component, Input } from '@angular/core';

export interface ProjectCardData {
  id: number;
  title: string;
  location: string;
  description: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'UPCOMING';
  image: string;
  units: number;
}

@Component({
  selector: 'mal-project-card',
  standalone: true,
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss'
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: ProjectCardData;

  get statusLabel(): string {
    const labels = {
      COMPLETED: 'Projet livré',
      IN_PROGRESS: 'En construction',
      UPCOMING: 'À venir'
    };

    return labels[this.project.status];
  }
}
