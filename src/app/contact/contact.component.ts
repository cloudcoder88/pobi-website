// Component decorator: turns a plain class into an Angular component
import { Component } from '@angular/core';

// HttpClient: Angular's tool for sending HTTP requests (GET, POST, etc.) to a backend
import { HttpClient } from '@angular/common/http';

// FormsModule: enables template-driven forms, i.e. [(ngModel)] and #f="ngForm" in the HTML
import { FormsModule } from '@angular/forms';

// CommonModule: enables structural directives like *ngIf and *ngFor in the HTML
import { CommonModule } from '@angular/common';

@Component({
  // selector: the custom HTML tag for this component, e.g. <app-contact></app-contact>
  selector: 'app-contact',

  // standalone: this component manages its own imports,
  // it does not need to be declared in an NgModule (app.module.ts)
  standalone: true,

  // imports: everything this component's HTML template is allowed to use
  imports: [FormsModule, CommonModule],

  // templateUrl / styleUrls: external HTML and CSS files for this component
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent {
  // contact: one object holding all form fields.
  // [(ngModel)] in the HTML binds each input to one property here,
  // so typing in the input updates this object automatically (two-way binding).
  // This exact object is what gets sent to the backend as JSON.
  contact = { fullName: '', email: '', message: '', phone: '' };

  // isLoading: true while the request is in flight.
  // Used to disable the button and show "Sending...",
  // so the user cannot submit twice by double-clicking.
  isLoading = false;

  // submitted: becomes true the first time the user clicks Send.
  // Used to show validation errors even on fields the user never touched.
  submitted = false;

  // isSuccess: true only if the backend responded successfully.
  // Used in HTML to colour serverMessage green or red.
  isSuccess = false;

  // serverMessage: text shown under the button after submitting.
  // Empty string = nothing shown, because *ngIf="serverMessage" is false.
  serverMessage = '';

  // constructor + private http: dependency injection.
  // Angular creates an HttpClient instance and hands it to us.
  // "private" also creates this.http automatically, no extra declaration needed.
  constructor(private http: HttpClient) {}

  // onSubmit: runs when the form is submitted, see (ngSubmit)="onSubmit(f)" in HTML.
  // contactForm is the whole form object (#f="ngForm"), passed in from the template.
  // It knows if every field is valid: contactForm.invalid / .valid
  onSubmit(contactForm: any) {
    // Mark that a submit was attempted, so error messages can appear
    this.submitted = true;

    // Guard clause: if any required field is empty/invalid, stop here.
    // No request is sent to the backend with bad data.
    if (contactForm.invalid) return;

    // Start loading state and clear any old message from a previous attempt
    this.isLoading = true;
    this.serverMessage = '';
    this.isSuccess = false;

    // http.post(url, body): sends this.contact as JSON to the live Render backend.
    // NOTE: this URL is /contact, not /api/contact. Do not change it,
    // the deployed backend expects exactly this path.
    // .subscribe(): HTTP requests are Observables, nothing happens until you subscribe.
    // next = success callback, error = failure callback.
    this.http
      .post('https://skincare-backend-vjxv.onrender.com/contact', this.contact)
      .subscribe({
        // next: runs when backend replies with a success status (200/201)
        next: () => {
          this.serverMessage = 'Message sent. We will reply to your email.';
          this.isSuccess = true;

          // Clear the form data object back to empty strings
          this.contact = { fullName: '', email: '', phone: '', message: '' };

          this.isLoading = false; // re-enable the button
          this.submitted = false; // hide validation errors again

          // resetForm(): clears the form's internal state (touched/dirty/valid).
          // Without this, empty fields would instantly show red errors after success.
          contactForm.resetForm();
        },

        // error: runs on network failure or backend error status (400/500/etc.)
        error: (err) => {
          this.serverMessage =
            'Something went wrong. Please try again in a minute.';
          this.isSuccess = false;

          // Log the real error for debugging in browser DevTools console.
          // The user only sees the friendly message above, never raw errors.
          console.error('Error sending message:', err);

          this.isLoading = false; // re-enable button so user can retry
        },
      });
  }
}
