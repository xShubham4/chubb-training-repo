import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-customer-addresses',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './customer-addresses.html',
  styleUrl: './customer-addresses.css'
})
export class CustomerAddresses {

  maxAddresses = 5;

  submitted = false;

  customerForm = new FormGroup({

    name: new FormControl('', Validators.required),

    mobile: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{10}$')
    ]),

    addresses: new FormArray([
      new FormControl('', Validators.required)
    ])

  });

  get addresses() {
    return this.customerForm.controls.addresses;
  }

  addAddress() {
    if (this.addresses.length < this.maxAddresses) {
      this.addresses.push(
        new FormControl('', Validators.required)
      );
      this.submitted = false;
    }
  }

  removeAddress(addressIndex: number) {
    this.addresses.removeAt(addressIndex);
    this.submitted = false;
  }

  clearAddresses() {
    this.addresses.clear();
    this.submitted = false;
  }

  submitForm() {
    if (this.customerForm.valid && this.addresses.length > 0) {
      console.log(this.customerForm.value);
      this.submitted = true;
    }
  }

}