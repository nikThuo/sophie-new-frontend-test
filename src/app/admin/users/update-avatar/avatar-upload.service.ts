import {Observable} from "rxjs/Observable";
import {Injectable} from "@angular/core";
import {Subject} from "rxjs/Subject";
import {AuthService} from "../../../auth/auth.service";

@Injectable()
export class AvatarUploadService {


  /**
   * @type {number}
   */
  private progress: number = 0;

  private progressObserver = new Subject<number>();
  private progress$ = this.progressObserver.asObservable();

  constructor(private authService: AuthService) {
  }

  /**
   * @returns {Observable<number>}
   */
  public getObserver(): Observable<number> {
    return this.progress$;
  }

  /**
   * Upload files through XMLHttpRequest
   *
   * @param url
   * @param image
   * @returns {Promise<T>}
   */
  public upload(url: string, image: any): Promise<any> {
    return new Promise((resolve, reject) => {
      let formData: FormData = new FormData(),
        xhr: XMLHttpRequest = new XMLHttpRequest();

      //Add file
      var file = this.dataURItoBlob(image, 'image/jpeg');
      formData.append("avatar", file);

      xhr.onreadystatechange = () => {
        if (xhr.readyState === 4) {
          console.log(xhr.response);
          let result = {
            code: xhr.status,
            data: JSON.parse(xhr.response)
          };
          resolve(result);
        }
      };

      AvatarUploadService.setUploadUpdateInterval(500);

      xhr.upload.onprogress = (event) => {
        this.progress = Math.round(event.loaded / event.total * 100);
        this.progressObserver.next(this.progress);
      };

      xhr.open('POST', url, true);

      //add request headers
      console.log(this.authService.getToken());
      xhr.setRequestHeader("Authorization", this.authService.getToken());
      xhr.send(formData);
    });
  }

  /**
   * Set interval for frequency with which Observable inside Promise will share data with subscribers.
   *
   * @param interval
   */
  private static setUploadUpdateInterval(interval: number): void {
    setInterval(() => {
    }, interval);
  }

  /**
   * Convert data URI to blob
   * @param dataURI
   * @param type
   * @returns {Blob}
   */
  private dataURItoBlob(dataURI: any, type: any) {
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
    var bb = new Blob([ab], {type: type});
    return bb;
  }
}

