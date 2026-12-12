import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html'
})
export class Contact {

  contact = {
    name: '',
    email: '',
    message: ''
  };

  isSubmitted = false;

  submittedName = '';

  submitForm() {
    this.submittedName = this.contact.name;
    this.isSubmitted = true;

    this.contact = { name: '', email: '', message: '' };
  }

}