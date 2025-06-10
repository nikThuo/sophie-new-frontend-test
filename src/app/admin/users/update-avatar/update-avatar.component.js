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
var cropperSettings_1 = require("ng2-img-cropper/src/cropperSettings");
var avatar_upload_service_1 = require("./avatar-upload.service");
var app_service_1 = require("../app/app.service");
var EditAvatarComponent = (function () {
    function EditAvatarComponent(avatarUploadService, ngZone) {
        var _this = this;
        this.avatarUploadService = avatarUploadService;
        this.ngZone = ngZone;
        this.url = app_service_1.AppService.API_ENDPOINT() + "/avatar/";
        this.progress = 0;
        this.onAvatarUpdated = new core_1.EventEmitter();
        //Cropper settings
        this.cropperSettings = new cropperSettings_1.CropperSettings();
        this.cropperSettings.width = 250;
        this.cropperSettings.height = 250;
        this.cropperSettings.croppedWidth = 250;
        this.cropperSettings.croppedHeight = 250;
        this.cropperSettings.canvasWidth = 500;
        this.cropperSettings.canvasHeight = 300;
        this.cropperSettings.rounded = false;
        this.cropperSettings.keepAspect = true;
        this.cropperSettings.preserveSize = false;
        this.data = {};
        //Subscribe for progress updates
        this.avatarUploadService.getObserver()
            .subscribe(function (progress) {
            _this.progress = progress;
        });
    }
    Object.defineProperty(EditAvatarComponent.prototype, "avatarId", {
        set: function (value) {
            this.avatar_id = value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(EditAvatarComponent.prototype, "type", {
        set: function (value) {
            this.avatarType = value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(EditAvatarComponent.prototype, "entityId", {
        set: function (value) {
            this.avatarEntityId = value;
        },
        enumerable: true,
        configurable: true
    });
    EditAvatarComponent.prototype.submit = function () {
        if (this.selectedImageUrl) {
            this.errorMessage = null;
            this.progress = 0;
            this.uploadAvatar();
        }
        else {
            this.errorMessage = "Please select an image";
        }
    };
    /**
     * Upload avatar
     */
    EditAvatarComponent.prototype.uploadAvatar = function () {
        var _this = this;
        var params = [
            { name: "type", value: this.avatarType },
            { name: "id", value: this.avatarEntityId }
        ];
        this.ngZone.run(function () {
            _this.avatarUploadService.upload(_this.url + _this.avatar_id, _this.selectedImageUrl, params).then(function (result) {
                _this.progress = 0;
                if (result.code == 201 || result.code == 200) {
                    //Tell parent
                    _this.onAvatarUpdated.emit(result.data);
                }
                else {
                    _this.errorMessage = "Unable to connect. Please try again";
                }
            });
        });
    };
    EditAvatarComponent.prototype.cropped = function (event) {
        console.log("Image cropped");
        this.selectedImageUrl = null;
        this.image = new Image();
        if (this.data.image) {
            this.image.src = this.data.image;
            var canvas = this.convertImageToCanvas(this.image);
            var image = this.convertCanvasToImage(canvas);
            this.selectedImageUrl = image.src;
        }
    };
    // Converts image to canvas; returns new canvas element
    EditAvatarComponent.prototype.convertImageToCanvas = function (image) {
        var canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        canvas.getContext("2d").drawImage(image, 0, 0);
        return canvas;
    };
    // Converts canvas to an image
    EditAvatarComponent.prototype.convertCanvasToImage = function (canvas) {
        var image = new Image();
        image.src = canvas.toDataURL("image/jpeg");
        return image;
    };
    __decorate([
        core_1.Input(), 
        __metadata('design:type', Number), 
        __metadata('design:paramtypes', [Number])
    ], EditAvatarComponent.prototype, "avatarId", null);
    __decorate([
        core_1.Input(), 
        __metadata('design:type', String), 
        __metadata('design:paramtypes', [String])
    ], EditAvatarComponent.prototype, "type", null);
    __decorate([
        core_1.Input(), 
        __metadata('design:type', Number), 
        __metadata('design:paramtypes', [Number])
    ], EditAvatarComponent.prototype, "entityId", null);
    __decorate([
        core_1.Output(), 
        __metadata('design:type', Object)
    ], EditAvatarComponent.prototype, "onAvatarUpdated", void 0);
    EditAvatarComponent = __decorate([
        core_1.Component({
            //moduleId: module.id,
            selector: 'edit-avatar',
            providers: [avatar_upload_service_1.AvatarUploadService],
            template: "\n    <div class=\"edit-avatar\">\n        <img-cropper [image]=\"data\" [settings]=\"cropperSettings\" (onCrop)=\"cropped($event)\"></img-cropper>\n        <br>\n        <img id=\"imgAvatarPreview\" class=\"avatar-preview\" *ngIf=\"data.image\" [src]=\"data.image\"/>\n        <br>\n        <button class=\"btn btn-primary text-uppercase\" (click)=\"submit()\">update</button>\n        <pep-spinner [isVisible]=\"progress > 0\"></pep-spinner>\n        <span class=\"percent-progress\" *ngIf=\"progress > 0\"> {{progress}}% </span>\n        <div class=\"pep-alert angular-with-newlines\" *ngIf=\"errorMessage\">{{errorMessage}}</div>\n    </div>\n  ",
            styles: [
                "\n      .edit-avatar{\n        padding: 20px;\n      }\n      \n      .avatar-preview{\n        width: 70px;\n        height: 70px;\n        margin-top: 10px;\n        margin-bottom: 10px;\n      }\n    "
            ]
        }), 
        __metadata('design:paramtypes', [avatar_upload_service_1.AvatarUploadService, core_1.NgZone])
    ], EditAvatarComponent);
    return EditAvatarComponent;
}());
exports.EditAvatarComponent = EditAvatarComponent;
//# sourceMappingURL=edit-avatar.component.js.map
