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
var login_service_1 = require("./login.service");
var router_1 = require("@angular/router");
var auth_service_1 = require("../auth.service");
var LoginComponent = (function () {
    function LoginComponent(service, auth, router) {
        this.service = service;
        this.auth = auth;
        this.router = router;
        this.loading = false;
        this.model = {
            username: "",
            password: "",
            pushId: 3
        };
    }
    LoginComponent.prototype.onSubmit = function () {
        this.loading = true;
        this.errorMessage = null;
        this.login();
    };
    LoginComponent.prototype.login = function () {
        var _this = this;
        this.service.login(this.model)
            .subscribe(function (data) { return _this.startSession(data); }, function (error) { return _this.onError(error); });
    };
    LoginComponent.prototype.onError = function (error) {
        this.loading = false;
        this.errorMessage = error;
    };
    LoginComponent.prototype.startSession = function (data) {
        this.loading = false;
        var user = data.user;
        var token = data["X-API-TOKEN"];
        this.auth.login(token, user);
        var redirect = this.auth.redirectUrl ? this.auth.redirectUrl : '/notices';
        this.router.navigate([redirect]);
    };
    LoginComponent = __decorate([
        core_1.Component({
            //moduleId: module.id,
            templateUrl: 'login.component.html',
            providers: [login_service_1.LoginService]
        }),
        core_1.Injectable(), 
        __metadata('design:paramtypes', [login_service_1.LoginService, auth_service_1.AuthService, router_1.Router])
    ], LoginComponent);
    return LoginComponent;
}());
exports.LoginComponent = LoginComponent;
//# sourceMappingURL=login.component.js.map
