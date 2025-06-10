import {Component, NgZone, Input, Output, EventEmitter} from "@angular/core";
import {CropperSettings} from "ng2-img-cropper/src/cropperSettings";
import {AvatarUploadService} from "./avatar-upload.service";
import {AppService} from "../../../shared/app/app.service";
import {Avatar} from "../../../data/model";
import {AvatarService} from "./avatar.service";

@Component({
  //moduleId: module.id,
  selector: 'update-avatar',
  providers: [AvatarUploadService],
  template: `
    <div class="edit-avatar">
        <img-cropper [image]="data" [settings]="cropperSettings" (onCrop)="cropped($event)"></img-cropper>
        <br>
        <img id="imgAvatarPreview" class="avatar-preview" *ngIf="data.image" [src]="data.image"/>
        <br>
        <button class="btn btn-primary text-uppercase" (click)="submit()">update</button>&nbsp;
        <button class="btn btn-standard text-uppercase" (click)="cancelAvatarUpdate()">cancel</button>
        <spinner [isVisible]="progress > 0"></spinner>
        <span class="percent-progress" *ngIf="progress > 0"> {{progress}}% </span>
        <div class="pep-alert angular-with-newlines" *ngIf="errorMessage">{{errorMessage}}</div>
    </div>
  `,
  styles: [
    `
      .edit-avatar{
        padding: 20px;
      }
      
      .avatar-preview{
        width: 70px;
        height: 70px;
        margin-top: 10px;
        margin-bottom: 10px;
      }
    `
  ]
})

export class UpdateAvatarComponent {

  //Cropper
  public data: any;
  public cropperSettings: CropperSettings;
  private image: any;
  private selectedImageUrl: any;

  //Avatar upload
  private avatar_id: number;
  private url: string = AppService.API_ENDPOINT() + "/avatars/";

  private progress: number = 0;
  private errorMessage: string;

  @Output() onAvatarUpdated = new EventEmitter<Avatar>();
  @Output() onAvatarUpdateCanceled = new EventEmitter<any>();

  constructor(private avatarUploadService: AvatarUploadService,
              private ngZone: NgZone, private avatarService: AvatarService) {

    //Cropper settings
    this.cropperSettings = new CropperSettings();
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
      .subscribe(progress => {
        this.progress = progress;
      });
  }

  @Input()
  public set avatarId(value: number) {
    this.avatar_id = value;
  }

  private submit() {
    if (this.selectedImageUrl) {
      this.errorMessage = null;
      this.progress = 0;

      this.uploadAvatar();
    }
    else {
      this.errorMessage = "Please select an image";
    }
  }

  /**
   * Upload avatar
   */
  private uploadAvatar() {

    this.ngZone.run(() => {
      this.avatarUploadService.upload(this.url + this.avatar_id, this.selectedImageUrl).then(
        result => {
          this.progress = 0;
          if (result.code == 201 || result.code == 200) {
            let avatar = new Avatar();
            avatar.parseFromJSON(result.data);
            avatar.linkNormal = avatar.linkNormal + "?_ts=" + new Date().getTime();
            this.avatarService.onAvatarUpdated(avatar);
            this.onAvatarUpdated.emit(avatar);
          }
          else {
            this.errorMessage = "Unable to connect. Please try again";
          }
        }
      );
    });
  }

  private cropped(event: any) {
    console.log("Image cropped");
    this.selectedImageUrl = null;
    this.image = new Image();
    if (this.data.image) {
      this.image.src = this.data.image;
      let canvas = this.convertImageToCanvas(this.image);
      let image = this.convertCanvasToImage(canvas);
      this.selectedImageUrl = image.src;
    }
  }

  // Converts image to canvas; returns new canvas element
  private convertImageToCanvas(image: any) {
    var canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext("2d").drawImage(image, 0, 0);
    return canvas;
  }

  // Converts canvas to an image
  private convertCanvasToImage(canvas: any) {
    var image = new Image();
    image.src = canvas.toDataURL("image/jpeg");
    return image;
  }

  cancelAvatarUpdate() {
    this.onAvatarUpdateCanceled.emit({});
  }
}
