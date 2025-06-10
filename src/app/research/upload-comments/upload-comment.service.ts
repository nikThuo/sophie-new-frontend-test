import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {AppService} from "../../shared/app/app.service";
import {Observable} from "rxjs";
import {ErrorService} from "../../shared/app/error.service";
import {HttpClient} from "../../shared/app/http-client.service";

@Injectable()
export class UploadCommentService {

  private BASE_URL: string;
  private URL_ADD: string;
  private URL_LIST: string;
  private URL_DELETE: string;

  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_ADD = this.BASE_URL + "/research/{researchId}/student-uploads/{studentUploadId}/comments";
    this.URL_LIST = this.BASE_URL + "/student-uploads/{studentUploadId}/comments";
    this.URL_DELETE = this.BASE_URL + "/upload-comments/{uploadCommentId}";
  }

  add(researchId, studentUploadId, params: any): Observable<string> {
    let url = this.URL_ADD.replace("{researchId}", researchId);
    url = url.replace("{studentUploadId}", studentUploadId);
    return this.http.post(url, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  deleteUploadComment(uploadCommentId): Observable<string> {
    let url = this.URL_DELETE.replace("{uploadCommentId}", uploadCommentId);
    return this.http.delete(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  list(studentUploadId): Observable<string> {
    let url = this.URL_LIST.replace("{studentUploadId}", studentUploadId);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  private extractData(res: Response) {
    console.log(res);
    let body = res.json();
    return body || {};
  }

  private handleError(error: any) {
    console.error(error);
    let errMessage = ErrorService.getErrorMessage(error);
    return Observable.throw(errMessage);
  }
}
