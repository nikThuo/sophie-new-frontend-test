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
var Observable_1 = require("rxjs/Observable");
var http_client_service_1 = require("../../shared/app/http-client.service");
var app_service_1 = require("../../shared/app/app.service");
var LoginService = (function () {
    function LoginService(http) {
        this.http = http;
        this.BASE_URL = app_service_1.AppService.API_ENDPOINT();
        this.URL_LOGIN = this.BASE_URL + "/login";
        this.URL_LOGOUT = this.BASE_URL + "/logout";
    }
    LoginService.prototype.login = function (params) {
        var body = JSON.stringify(params);
        return this.http.put(this.URL_LOGIN, body)
            .map(this.extractData)
            .catch(this.handleError);
    };
    LoginService.prototype.logout = function () {
        return this.http.put(this.URL_LOGOUT, {})
            .map(this.extractData)
            .catch(this.handleErrorLogout);
    };
    LoginService.prototype.extractData = function (res) {
        var body = res.json();
        return body || {};
    };
    LoginService.prototype.handleError = function (error) {
        console.log(error);
        var errMsg = "Unable to connect, please try again.";
        if (error.status == 401) {
            errMsg = "Wrong username/password combination.";
        }
        return Observable_1.Observable.throw(errMsg);
    };
    /**
     * Handle on error logout
     * @param error
     * @returns {ErrorObservable}
     */
    LoginService.prototype.handleErrorLogout = function (error) {
        console.log(error);
        return Observable_1.Observable.throw(error);
    };
    LoginService = __decorate([
        core_1.Injectable(), 
        __metadata('design:paramtypes', [http_client_service_1.HttpClient])
    ], LoginService);
    return LoginService;
}());
exports.LoginService = LoginService;
//# sourceMappingURL=login.service.js.map