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
var AppService = (function () {
    function AppService() {
    }
    /**
     * Get the current app version
     * @returns {string}
     * @constructor
     */
    AppService.APP_VERSION = function () {
        return 'v1.0.0-beta-2';
    };
    /**
     * Get the current platform version
     * @returns {string}
     * @constructor
     */
    AppService.PLATFORM_NAME = function () {
        return 'Web App';
    };
    /**
     * Returns pepeza api base url
     * @returns {string}
     * @constructor
     */
    AppService.API_ENDPOINT = function () {
        if (this.isDevelopment()) {
            return "http://localhost:8000/v0";
        }
        else {
            return "http://api.pepeza.com/v0";
        }
    };
    AppService.isDevelopment = function () {
        return true;
    };
    /**
     * Formats a large number
     * @param num
     */
    AppService.prototype.nFormatter = function (num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
        }
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
        }
        return num + '';
    };
    AppService.prototype.htmlToPlaintext = function (text) {
        return jQuery(text).text();
    };
    AppService.prototype.getPrettyTimeDifference = function (time) {
        var now = Date.now() / 1000 | 0;
        var difference = now - time;
        var output = "";
        if (difference > 86400) {
            return Math.floor(difference / 86400) + "d";
        }
        else if (difference > 3600) {
            return Math.floor(difference / 3600) + "h";
        }
        else if (difference > 60) {
            return Math.floor(difference / 60) + "m";
        }
        else {
            return Math.floor(difference) + "s";
        }
    };
    AppService = __decorate([
        core_1.Injectable(),
        __metadata('design:paramtypes', [])
    ], AppService);
    return AppService;
}());
exports.AppService = AppService;
//# sourceMappingURL=app.service.js.map
