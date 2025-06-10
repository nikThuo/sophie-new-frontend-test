import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {HttpClient} from "../shared/app/http-client.service";
import {AppService} from "../shared/app/app.service";
import {Observable} from "rxjs";
import {ErrorService} from "../shared/app/error.service";

@Injectable()
export class ResearchService {

  private BASE_URL: string;
  private URL_ADD: string;
  private URL_GET: string;
  private URL_LIST: string;
  private URL_UPDATE_CHECK_MARKS: string;
  private URL_NEXT: string;
  private URL_DELETE: string;
  private URL_UPDATE_UPLOAD_STATUS: string;
  private URL_GET_UPLOAD: string;
  private URL_GET_SUPERVISING: string;


  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_ADD = this.BASE_URL + "/research";
    this.URL_LIST = this.BASE_URL + "/research/students/{studentId}";
    this.URL_GET = this.BASE_URL + "/research/{researchId}";
    this.URL_UPDATE_CHECK_MARKS = this.BASE_URL + "/user-check-marks";
    this.URL_NEXT = this.BASE_URL + "/research/{researchId}/next";
    this.URL_UPDATE_UPLOAD_STATUS = this.BASE_URL + "/student-uploads/{studentUploadId}/status";
    this.URL_GET_UPLOAD = this.BASE_URL + "/uploads/{uploadId}";
    this.URL_GET_SUPERVISING = this.BASE_URL + "/supervising";
    this.URL_DELETE = this.BASE_URL + "/research/{researchId}";
  }

  add(params: any): Observable<string> {
    return this.http.post(this.URL_ADD, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  list(studentId): Observable<string> {
    let url = this.URL_LIST.replace("{studentId}", studentId);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  get(researchId): Observable<string> {
    let url = this.URL_GET.replace("{researchId}", researchId);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  updateCheckMarks(params): Observable<string> {
    return this.http.put(this.URL_UPDATE_CHECK_MARKS, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  next(researchId): Observable<string> {
    let url = this.URL_NEXT.replace("{researchId}", researchId);
    return this.http.put(url, null)
      .map(this.extractData)
      .catch(this.handleError);
  }

  updateStudentUploadStatus(studentUploadId, params): Observable<string> {
    let url = this.URL_UPDATE_UPLOAD_STATUS.replace("{studentUploadId}", studentUploadId);
    return this.http.put(url, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  getUpload(uploadId): Observable<string> {
    let url = this.URL_GET_UPLOAD.replace("{uploadId}", uploadId);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  listSupervising(): Observable<string> {
    return this.http.get(this.URL_GET_SUPERVISING)
      .map(this.extractData)
      .catch(this.handleError);
  }

  deleteResearch(researchId): Observable<string> {
    let url = this.URL_DELETE.replace("{researchId}", researchId);
    return this.http.delete(url)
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
