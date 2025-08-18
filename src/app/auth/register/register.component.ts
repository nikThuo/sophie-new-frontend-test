import {Component, Injectable} from "@angular/core";
import {RegisterService} from "./register.service";
import {AppService} from "../../shared/app/app.service";
import {FormControl, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {AuthService} from "../auth.service";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

@Component({
  templateUrl: 'register.component.html',
  providers: [RegisterService]
})

@Injectable()
export class RegisterComponent {

  private registrationLoading: boolean = false;
  private registrationErrorMessage: string = null;
  private registrationSuccessMessage: string = null;
  private fieldErrors: {[key: string]: string[]} = {};

  // Form controls
  private emailFormControl: FormControl;
  private passwordFormControl: FormControl;
  private confirmPasswordFormControl: FormControl;
  private firstNameFormControl: FormControl;
  private lastNameFormControl: FormControl;
  private idNumberFormControl: FormControl;
  private isStudentFormControl: FormControl;
  private isSupervisorFormControl: FormControl;

  constructor(private registerService: RegisterService, private authService: AuthService,
              private router: Router) {

    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/research']);
    }

    // Initialize form controls with validation
    this.emailFormControl = new FormControl('', [
      Validators.required,
      Validators.pattern(EMAIL_REGEX)
    ]);

    this.passwordFormControl = new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ]);

    this.confirmPasswordFormControl = new FormControl('', [
      Validators.required
    ]);

    this.firstNameFormControl = new FormControl('', [
      Validators.required,
      Validators.minLength(2)
    ]);

    this.lastNameFormControl = new FormControl('', [
      Validators.required,
      Validators.minLength(2)
    ]);

    this.idNumberFormControl = new FormControl('', [
      Validators.required
    ]);

    this.isStudentFormControl = new FormControl(true);
    this.isSupervisorFormControl = new FormControl(false);
  }

  public register() {
    // Validate passwords match
    if (this.passwordFormControl.value !== this.confirmPasswordFormControl.value) {
      this.registrationErrorMessage = "Passwords do not match.";
      return;
    }

    this.registrationLoading = true;
    this.registrationErrorMessage = null;
    this.registrationSuccessMessage = null;
    this.fieldErrors = {};

    const registrationData = {
      email: this.emailFormControl.value,
      password: this.passwordFormControl.value,
      firstName: this.firstNameFormControl.value,
      lastName: this.lastNameFormControl.value,
      idNumber: this.idNumberFormControl.value,
      isStudent: this.isStudentFormControl.value,
      isSupervisor: this.isSupervisorFormControl.value,
      role: "ROLE_USER"
    };

    this.registerService.register(registrationData)
      .subscribe(
        data => this.onSuccessRegistration(data),
        error => this.onFailRegistration(error)
      );
  }

  private onSuccessRegistration(data: any) {
    this.registrationLoading = false;
    this.registrationSuccessMessage = "Registration successful! You can now login with your credentials.";
    
    // Optionally redirect to login page after a delay
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
  }

  private onFailRegistration(error: any) {
    this.registrationLoading = false;
    this.fieldErrors = {};
    this.registrationErrorMessage = null;

    console.log('Raw error:', error);

    // Case 1: legacy Response with _body (stringified JSON)
    if (error && error._body) {
      try {
        const errorBody = JSON.parse(error._body);
        this.processErrorBody(errorBody);
        return;
      } catch (e) {
        console.error('Failed to parse error body', e);
      }
    }

    // Case 2: HttpErrorResponse-like shape with error property
    if (error && error.error) {
      this.processErrorBody(error.error);
      return;
    }

    // Case 3: plain string message
    if (typeof error === 'string') {
      this.registrationErrorMessage = error;
      return;
    }

    // Fallback
    this.registrationErrorMessage = AppService.DEFAULT_ERROR_MESSAGE();
  }

  private processErrorBody(errorBody: any) {
    console.log('Processing error body:', errorBody);

    if (!errorBody) {
      this.registrationErrorMessage = AppService.DEFAULT_ERROR_MESSAGE();
      return;
    }

    // Multiple validation errors
    if (Array.isArray(errorBody)) {
      errorBody.forEach(err => {
        if (err.field && err.message) {
          if (!this.fieldErrors[err.field]) {
            this.fieldErrors[err.field] = [];
          }
          this.fieldErrors[err.field].push(err.message);
        }
      });
      return;
    }

    // Single field error
    if (errorBody.field && errorBody.message) {
      this.fieldErrors[errorBody.field] = [errorBody.message];
      return;
    }

    // General message error
    if (errorBody.message) {
      this.registrationErrorMessage = errorBody.message;
      return;
    }

    // Unknown shape
    this.registrationErrorMessage = AppService.DEFAULT_ERROR_MESSAGE();
  }

  public navigateToLogin() {
    this.router.navigate(['/auth/login']);
  }
}
