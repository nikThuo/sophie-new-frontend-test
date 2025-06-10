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
var AuthService = (function () {
    function AuthService() {
    }
    /**
     * Login in the user saving the token and user info
     * @param token
     * @param user
       */
    AuthService.prototype.login = function (token, user) {
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', token);
    };
    /**
     * Update user profile
     * @param user
       */
    AuthService.prototype.updateUser = function (user) {
        localStorage.setItem('user', JSON.stringify(user));
    };
    /**
     * Logout a user by removing token and user info
     */
    AuthService.prototype.logout = function () {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };
    /**
     * Get user's current token
     * @returns {string}
       */
    AuthService.prototype.getToken = function () {
        return localStorage.getItem("token");
    };
    /**
     * Get the users profile in json string
     */
    AuthService.prototype.getUser = function () {
        return localStorage.getItem("user");
    };
    /**
     * Check if the user is logged in
     * @returns {boolean}
       */
    AuthService.prototype.isLoggedIn = function () {
        var token = this.getToken();
        return !!token;
    };
    AuthService = __decorate([
        core_1.Injectable(), 
        __metadata('design:paramtypes', [])
    ], AuthService);
    return AuthService;
}());
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map