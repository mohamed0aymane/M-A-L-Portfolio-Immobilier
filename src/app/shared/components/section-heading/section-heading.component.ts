
import { Component, Input } from '@angular/core';

@Component({
  selector: 'mal-section-heading',
  standalone: true,
  templateUrl: './section-heading.component.html',
  styleUrl: './section-heading.component.scss'
})
export class SectionHeadingComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() description = '';
  @Input() alignment: 'left' | 'center' = 'left';
}
