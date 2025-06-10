"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var core_1 = require("@angular/core");
var login_component_1 = require("./login/login.component");
var facebook_login_component_1 = require("./social-login/facebook-login/facebook-login.component");
var google_login_component_1 = require("./social-login/google-login/google-login.component");
var forgot_password_component_1 = require("./forgot-password/forgot-password.component");
var create_account_component_1 = require("./create-account/create-account.component");
var auth_routes_1 = require("./auth.routes");
var shared_module_1 = require("../shared/shared.module");
var reset_password_component_1 = require("./reset-password/reset-password.component");
var AuthModule = (function () {
    function AuthModule() {
    }
    AuthModule = __decorate([
        core_1.NgModule({
            imports: [
                auth_routes_1.authRouting,
                shared_module_1.SharedModule
            ],
            declarations: [
                login_component_1.LoginComponent,
                facebook_login_component_1.FacebookLoginComponent,
                google_login_component_1.GoogleLoginComponent,
                forgot_password_component_1.ForgotPasswordComponent,
                create_account_component_1.CreateAccountComponent,
                reset_password_component_1.ResetPasswordComponent,
            ]
        }), 
        __metadata('design:paramtypes', [])
    ], AuthModule);
    return AuthModule;
}());
exports.AuthModule = AuthModule;
//# sourceMappingURL=auth.module.js.map