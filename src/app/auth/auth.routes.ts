import { ModuleWithProviders }  from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {LoginComponent} from "./login/login.component";
import {RegisterComponent} from "./register/register.component";
import {ForgotPasswordComponent} from "./forgot-password/forgot-password.component";
import {PasswordResetComponent} from "./password-reset/password-reset.component";
import {WelcomeComponent} from "./welcome/welcome.component";
import {LoginStrathmoreComponent} from "./login-strathmore/login-strathmore.component";

const authRoutes: Routes = [
  { path: 'welcome', component: WelcomeComponent},
  { path: 'login', component: LoginComponent},
  { path: 'register', component: RegisterComponent},
  { path: 'login/strathmore', component: LoginStrathmoreComponent},
  { path: 'forgot-password', component: ForgotPasswordComponent},
  { path: 'password-reset', component: PasswordResetComponent},
];

export const authRouting: ModuleWithProviders = RouterModule.forChild(authRoutes);
