import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {HttpClient} from "../../shared/app/http-client.service";
import {AppService} from "../../shared/app/app.service";
import {ErrorService} from "../../shared/app/error.service";

@Injectable()
export class AcademicUnitHeadService {

  private BASE_URL: string;
  private URL_ADD: string;
  private URL_LIST: string;
  private URL_UPDATE: string;
  private URL_DELETE: string;

  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_ADD = this.BASE_URL + "/academic-unit-heads";
    this.URL_LIST = this.BASE_URL + "/academic-units/{academicUnitId}/academic-unit-heads";
    this.URL_UPDATE = this.BASE_URL + "/academic-unit-heads/{academicUnitHeadId}";
    this.URL_DELETE = this.BASE_URL + "/academic-unit-heads/{academicUnitHeadId}";
  }

  add(params: any): Observable<string> {
    return this.http.post(this.URL_ADD, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  list(academicUnitId): Observable<string> {
    let url = this.URL_LIST.replace("{academicUnitId}", academicUnitId);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  update(id, params): Observable<string> {
    let url = this.URL_UPDATE.replace("{academicUnitHeadId}", id);

    return this.http.put(url, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  deleteAcademicUnitHead(id): Observable<string> {
    let url = this.URL_DELETE.replace("{academicUnitHeadId}", id);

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
