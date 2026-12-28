
import { Component } from '@angular/core';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  private readonly emailConfig = {
    serviceId: 'service_dluxb8n',
    templateId: 'template_evp2hcu',
    publicKey: 'jVK9VGY1cn3r1jSBs'
  };

  isSending = false;
  successMessage = '';
  errorMessage = '';

  async sendEmail(event: SubmitEvent): Promise<void> {
    event.preventDefault();

    const form = event.currentTarget as HTMLFormElement;

    if (this.isSending || !form.reportValidity()) {
      return;
    }

    this.isSending = true;
    this.successMessage = '';
    this.errorMessage = '';

    try {
      await emailjs.sendForm(
        this.emailConfig.serviceId,
        this.emailConfig.templateId,
        form,
        { publicKey: this.emailConfig.publicKey }
      );

      this.successMessage = 'Votre message a été envoyé avec succès. Merci pour votre confiance.';
      form.reset();

    } catch (error) {
      console.error('EmailJS error:', error);
      this.errorMessage = 'Impossible d’envoyer votre message pour le moment. Veuillez réessayer.';

    } finally {
      this.isSending = false;
    }
  }
}
