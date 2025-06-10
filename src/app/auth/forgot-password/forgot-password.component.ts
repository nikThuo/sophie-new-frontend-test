import {Component, Injectable} from "@angular/core";
import {LoginService} from "./login.service";
import {Angulartics2} from "angulartics2";
import {FormControl, Validators} from "@angular/forms";
import {ForgotPasswordService} from "./forgot-password.service";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

@Component({
  //moduleId: module.id,
  templateUrl: 'forgot-password.component.html',
  providers: [ForgotPasswordService]
})

@Injectable()
export class ForgotPasswordComponent {

  //Forgot password
  private emailFormControl: FormControl;
  private forgotLoading: boolean = false;
  private forgotErrorMessage: string = null;
  private forgotSuccess: boolean = false;

  constructor(private forgotPasswordService: ForgotPasswordService) {

    this.emailFormControl = new FormControl('', [
      Validators.required,
      Validators.pattern(EMAIL_REGEX)]);
  }

  public forgotPassword() {
    this.forgotLoading = true;
    this.forgotErrorMessage = null;
    this.forgotSuccess = false;

    let params = {
      'email': this.emailFormControl.value
    };

    this.forgotPasswordService.forgotPassword(params)
      .subscribe(
        data => this.onSuccessForgotPassword(data),
        error => this.onFailureForgotPassword(error)
      );
  }

  private onSuccessForgotPassword(data: any) {
    this.forgotLoading = false;
    this.forgotSuccess = true;
  }

  private onFailureForgotPassword(error: any) {
    this.forgotLoading = false;
    this.forgotErrorMessage = error;
  }
}
