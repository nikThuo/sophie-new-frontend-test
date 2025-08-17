import {Component, Injectable} from "@angular/core";
import {LoginService} from "./login.service";
import {Angulartics2} from "angulartics2";
import {AppService} from "../../shared/app/app.service";
import {FormControl, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {AuthService} from "../auth.service";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

@Component({
  //moduleId: module.id,
  templateUrl: 'login.component.html',
  providers: [LoginService]
})

@Injectable()
export class LoginComponent {


  //Login credentials
  private emailFormControl: FormControl;
  private passwordFormControl: FormControl;
  private loginLoading: boolean = false;
  private loginErrorMessage: string = null;

  constructor(private loginService: LoginService, private authService: AuthService,
              private router: Router) {

    //Take users home if they are already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/research']);
    }

    this.emailFormControl = new FormControl('', [
      Validators.required,
      Validators.pattern(EMAIL_REGEX)]);

    this.passwordFormControl = new FormControl('', [
      Validators.required]);
  }

  public login() {
    this.loginLoading = true;
    this.loginErrorMessage = null;

    let params = {
      'email': this.emailFormControl.value,
      'password': this.passwordFormControl.value
    };

    this.loginService.loginPassword(params)
      .subscribe(
        data => this.onSuccessLogin(data),
        error => this.onFailLogin(error)
      );
  }

  private onSuccessLogin(data: any) {
    this.loginLoading = false;

    let user = data.user;
    let token = data.session.apiToken;
    this.authService.login(token, user);

    let redirect = this.authService.redirectUrl ? this.authService.redirectUrl : '/research';
    this.router.navigate([redirect]);
  }

  private onFailLogin(error: any) {
    this.loginLoading = false;

    switch (error.status) {
      case 401:
        this.loginErrorMessage = "Invalid email or password. Please try again.";
        break;
      case 404:
        this.loginErrorMessage = "Account not found.";
        break;
      case 400:
        this.loginErrorMessage = "Please check your email and password.";
        break;
      default:
        this.loginErrorMessage = AppService.DEFAULT_ERROR_MESSAGE();
    }
  }

  public navigateToRegister() {
    this.router.navigate(['/register']);
  }
}
