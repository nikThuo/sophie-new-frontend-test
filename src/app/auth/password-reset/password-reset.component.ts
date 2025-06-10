import {Component, Injectable, OnInit} from "@angular/core";
import {LoginService} from "./login.service";
import {Angulartics2} from "angulartics2";
import {FormControl, Validators} from "@angular/forms";
import {ForgotPasswordService} from "./forgot-password.service";
import {PasswordResetService} from "./password-reset.service";
import {ActivatedRoute, Params} from "@angular/router";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

@Component({
  //moduleId: module.id,
  templateUrl: 'password-reset.component.html',
  providers: [PasswordResetService]
})

@Injectable()
export class PasswordResetComponent implements OnInit{

  //Password reset
  private passwordFormControl: FormControl;
  private loading: boolean = false;
  private errorMessage: string = null;
  private success: boolean = false;
  private code;

  constructor(private service: PasswordResetService, private route: ActivatedRoute) {
    this.passwordFormControl = new FormControl('', [
      Validators.required])
  }

  ngOnInit(): void {
    this.route.queryParams.forEach((params: Params) => {
      this.code = params['c'];
    });
  }

  public resetPassword() {
    this.loading = true;
    this.errorMessage = null;
    this.success = false;

    let params = {
      'code': this.code,
      'password': this.passwordFormControl.value
    };

    this.service.passwordReset(params)
      .subscribe(
        data => this.onSuccessPasswordReset(data),
        error => this.onFailurePasswordReset(error)
      );
  }

  private onSuccessPasswordReset(data: any) {
    this.loading = false;
    this.success = true;
  }

  private onFailurePasswordReset(error: any) {
    this.loading = false;
    this.errorMessage = error;
  }
}
