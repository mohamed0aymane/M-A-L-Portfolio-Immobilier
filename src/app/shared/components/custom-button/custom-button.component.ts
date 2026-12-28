import { Component, Input } from '@angular/core';

export type ButtonVariant = 'primary' | 'gold' | 'outline';

@Component({
  selector: 'mal-button',
  standalone: true,
  templateUrl: './custom-button.component.html',
  styleUrl: './custom-button.component.scss'
})
export class CustomButtonComponent {

  @Input() label = 'Discover More';

  @Input() variant: ButtonVariant = 'primary';

  @Input() disabled = false;

  @Input() fullWidth = false;

  @Input() type: 'button' | 'submit' = 'button';

}