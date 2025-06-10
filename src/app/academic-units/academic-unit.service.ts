import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {HttpClient} from "../shared/app/http-client.service";
import {AppService} from "../shared/app/app.service";
import {ErrorService} from "../shared/app/error.service";
import {AcademicUnit} from "../data/model";

@Injectable()
export class AcademicUnitService {

  private BASE_URL: string;
  private URL_ADD: string;
  private URL_GET: string;
  private URL_LIST: string;
  private URL_UPDATE: string;
  private URL_DELETE: string;
  private URL_SEARCH: string;
  private URL_UPDATE_UNITS: string;

  private _academicUnit: AcademicUnit;

  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_ADD = this.BASE_URL + "/academic-units";
    this.URL_GET = this.BASE_URL + "/academic-units/{academicUnitId}";
    this.URL_LIST = this.BASE_URL + "/academic-units?parentAcademicUnitId={parentAcademicUnitId}";
    this.URL_UPDATE = this.BASE_URL + "/academic-units/{academicUnitId}";
    this.URL_DELETE = this.BASE_URL + "/academic-units/{academicUnitId}";
    this.URL_SEARCH = this.BASE_URL + "/academic-units/search?keyword={keyword}";
    this.URL_UPDATE_UNITS = this.BASE_URL + "/academic-units";
  }

  add(params: any): Observable<string> {
    return this.http.post(this.URL_ADD, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  get(id): Observable<string> {
    let url = this.URL_GET.replace("{academicUnitId}", id);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  list(parentAcademicUnitId): Observable<string> {
    let url = this.URL_LIST.replace("{parentAcademicUnitId}", parentAcademicUnitId);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  update(id, params): Observable<string> {
    let url = this.URL_UPDATE.replace("{academicUnitId}", id);

    return this.http.put(url, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  deleteAcademicUnit(id): Observable<string> {
    let url = this.URL_DELETE.replace("{academicUnitId}", id);

    return this.http.delete(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  search(keyword): Observable<string> {
    let url = this.URL_SEARCH.replace("{keyword}", keyword);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  updateAcademicUnits(): Observable<string> {
    let url = this.URL_UPDATE_UNITS;

    return this.http.put(url, null)
      .map(this.extractData)
      .catch(this.handleError);
  }

  public getAcademicUnit(): AcademicUnit {
    return this._academicUnit;
  }

  public setAcademicUnit(value: AcademicUnit) {
    this._academicUnit = value;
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
