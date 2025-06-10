import {Observable} from "rxjs/Observable";
import {Injectable} from "@angular/core";
import {Subject} from "rxjs/Subject";
import {AuthService} from "../../auth/auth.service";

@Injectable()
export class FileUploadService {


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
   * @param file
   * @returns {Promise<T>}
   */
  public upload(url: string, file: File, params: any): Promise<any> {
    return new Promise((resolve, reject) => {
      let formData: FormData = new FormData(),
        xhr: XMLHttpRequest = new XMLHttpRequest();

      //Add params if exist
      if(params != null){
        for (let i = 0; i < params.length; i < ++i) {
          formData.append(params[i].name, params[i].value);
        }
      }

      //Add file
      formData.append("upload", file, file.name);

      xhr.onreadystatechange = () => {
        if (xhr.readyState === 4) {
          resolve(xhr);
        }
      };

      FileUploadService.setUploadUpdateInterval(500);

      xhr.upload.onprogress = (event) => {
        this.progress = Math.round(event.loaded / event.total * 100);
        this.progressObserver.next(this.progress);
      };

      xhr.open('POST', url, true);
      console.log(formData);

      //add request headers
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
}
