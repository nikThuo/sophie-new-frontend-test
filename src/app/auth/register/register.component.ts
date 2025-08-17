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
      this.router.navigate(['/auth/login']);
    }, 2000);
  }

  private onFailRegistration(error: any) {
    this.registrationLoading = false;

    switch (error.status) {
      case 400:
        this.registrationErrorMessage = "Invalid registration data. Please check your inputs.";
        break;
      case 409:
        this.registrationErrorMessage = "An account with this email already exists.";
        break;
      case 422:
        this.registrationErrorMessage = "Please check that all required fields are filled correctly.";
        break;
      default:
        this.registrationErrorMessage = AppService.DEFAULT_ERROR_MESSAGE();
    }
  }

  public navigateToLogin() {
    this.router.navigate(['/auth/login']);
  }
}
