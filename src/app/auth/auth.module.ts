import {NgModule} from "@angular/core";
import {LoginComponent} from "./login/login.component";
import {RegisterComponent} from "./register/register.component";
import {authRouting} from "./auth.routes";
import {SharedModule} from "../shared/shared.module";
import {ForgotPasswordComponent} from "./forgot-password/forgot-password.component";
import {PasswordResetComponent} from "./password-reset/password-reset.component";
import {WelcomeComponent} from "./welcome/welcome.component";
import {LoginStrathmoreComponent} from "./login-strathmore/login-strathmore.component";

@NgModule({
  imports: [
    authRouting,
    SharedModule
  ],

  declarations: [
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    PasswordResetComponent,
    WelcomeComponent,
    LoginStrathmoreComponent
  ]
})

export class AuthModule {}
