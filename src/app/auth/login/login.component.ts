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


  private user: any = {
    firstName: '',
    lastName: '',
    avatar: {
      linkNormal: null
    },
    email: {
      email: ''
    }
  };

  private loginCreated: boolean = false;
  private checkEmail: boolean = false;


  //Login email
  private email: any = null;
  private emailFormControl: FormControl;
  private loginEmailLoading: boolean = false;
  private loginEmailErrorMessage: string = null;

  //Login password
  private passwordFormControl: FormControl;
  private loginPasswordLoading: boolean = false;
  private loginPasswordErrorMessage: string = null;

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

  public loginEmail() {
    this.email = this.emailFormControl.value;
    this.loginEmailLoading = true;
    this.loginEmailErrorMessage = null;

    this.loginService.loginEmail(this.email)
      .subscribe(
        data => this.onSuccessLoginEmail(data),
        error => this.onFailLoginEmail(error)
      );
  }

  private onSuccessLoginEmail(data: any) {
    this.loginEmailLoading = false;
    this.user = data.user;
    this.loginCreated = data.login_created;
    if (!this.loginCreated) {
      this.loginEmailErrorMessage = "Login not created yet for this account.";
      this.checkEmail = true;
    }
  }

  private onFailLoginEmail(error: any) {
    this.loginEmailLoading = false;

    switch (error.status) {
      case 404:
        this.loginEmailErrorMessage = "Account not found.";
        break;
      case 400:
        this.loginEmailErrorMessage = "Please double check your email";
        break;
      default:
        this.loginEmailErrorMessage = AppService.DEFAULT_ERROR_MESSAGE();
    }
  }

  public loginPassword() {
    this.loginPasswordLoading = true;
    this.loginPasswordErrorMessage = null;

    let params = {
      'email': this.email,
      'password': this.passwordFormControl.value
    };

    this.loginService.loginPassword(params)
      .subscribe(
        data => this.onSuccessLoginPassword(data),
        error => this.onFailLoginPassword(error)
      );
  }

  private onSuccessLoginPassword(data: any) {
    this.loginPasswordLoading = false;

    let user = data.user;
    let token = data.session.apiToken;
    this.authService.login(token, user);

    let redirect = this.authService.redirectUrl ? this.authService.redirectUrl : '/research';
    this.router.navigate([redirect]);
  }

  private onFailLoginPassword(error: any) {
    this.loginPasswordLoading = false;

    switch (error.status) {
      case 401:
        this.loginPasswordErrorMessage = "Wrong password. Please try again.";
        break;
      default:
        this.loginPasswordErrorMessage = AppService.DEFAULT_ERROR_MESSAGE();
    }
  }
}
