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
var Subject_1 = require("rxjs/Subject");
var auth_service_1 = require("../../auth/auth.service");
var AvatarUploadService = (function () {
    function AvatarUploadService(authService) {
        this.authService = authService;
        /**
         * @type {number}
         */
        this.progress = 0;
        this.progressObserver = new Subject_1.Subject();
        this.progress$ = this.progressObserver.asObservable();
    }
    /**
     * @returns {Observable<number>}
     */
    AvatarUploadService.prototype.getObserver = function () {
        return this.progress$;
    };
    /**
     * Upload files through XMLHttpRequest
     *
     * @param url
     * @param image
     * @param params
     * @returns {Promise<T>}
     */
    AvatarUploadService.prototype.upload = function (url, image, params) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            var formData = new FormData(), xhr = new XMLHttpRequest();
            //Add params if exist
            for (var i = 0; i < params.length; i < ++i) {
                formData.append(params[i].name, params[i].value);
                console.log(params[i].name + ": " + params[i].value);
            }
            //Add file
            var file = _this.dataURItoBlob(image, 'image/jpeg');
            formData.append("avatar", file);
            xhr.onreadystatechange = function () {
                if (xhr.readyState === 4) {
                    console.log(xhr.response);
                    var result = {
                        code: xhr.status,
                        data: JSON.parse(xhr.response)
                    };
                    resolve(result);
                }
            };
            AvatarUploadService.setUploadUpdateInterval(500);
            xhr.upload.onprogress = function (event) {
                _this.progress = Math.round(event.loaded / event.total * 100);
                _this.progressObserver.next(_this.progress);
            };
            xhr.open('POST', url, true);
            //add request headers
            console.log(_this.authService.getToken());
            xhr.setRequestHeader("X-API-TOKEN", _this.authService.getToken());
            xhr.send(formData);
        });
    };
    /**
     * Set interval for frequency with which Observable inside Promise will share data with subscribers.
     *
     * @param interval
     */
    AvatarUploadService.setUploadUpdateInterval = function (interval) {
        setInterval(function () {
        }, interval);
    };
    /**
     * Convert data URI to blob
     * @param dataURI
     * @param type
     * @returns {Blob}
     */
    AvatarUploadService.prototype.dataURItoBlob = function (dataURI, type) {
        // convert base64 to raw binary data held in a string
        var byteString = atob(dataURI.split(',')[1]);
        // separate out the mime component
        var mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];
        // write the bytes of the string to an ArrayBuffer
        var ab = new ArrayBuffer(byteString.length);
        var ia = new Uint8Array(ab);
        for (var i = 0; i < byteString.length; i++) {
            ia[i] = byteString.charCodeAt(i);
        }
        // write the ArrayBuffer to a blob, and you're done
        var bb = new Blob([ab], { type: type });
        return bb;
    };
    AvatarUploadService = __decorate([
        core_1.Injectable(), 
        __metadata('design:paramtypes', [auth_service_1.AuthService])
    ], AvatarUploadService);
    return AvatarUploadService;
}());
exports.AvatarUploadService = AvatarUploadService;
//# sourceMappingURL=avatar-upload.service.js.map