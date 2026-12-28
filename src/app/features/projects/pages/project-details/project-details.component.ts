
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PROJECTS } from '../../../../core/data/projects.data';
import type { Project } from '../../../../core/models/project.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-details',
  standalone: true,
imports: [CommonModule, RouterLink],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.scss'
})
export class ProjectDetailsComponent {
  private readonly route = inject(ActivatedRoute);

  project = signal<Project | null>(null);

  constructor() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');

      const selectedProject = PROJECTS.find(
        project => project.slug === slug
      );

      this.project.set(selectedProject ?? null);
    });
  }
}
