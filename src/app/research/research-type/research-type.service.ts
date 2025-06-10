import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {AppService} from "../../shared/app/app.service";
import {HttpClient} from "../../shared/app/http-client.service";
import {Observable} from "rxjs";
import {ErrorService} from "../../shared/app/error.service";

@Injectable()
export class ResearchTypeService {

  private BASE_URL: string;
  private URL_LIST: string;
  private URL_GET: string;
  private URL_ARCHIVE: string;
  private URL_ADD: string;
  private URL_LOAD_RESEARCH_STAGES: string;

  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_LIST = this.BASE_URL + "/research-types";
    this.URL_GET = this.BASE_URL + "/research-types/{researchTypeId}";
    this.URL_ADD = this.BASE_URL + "/research-types";
    this.URL_ARCHIVE = this.BASE_URL + "/research-types/{researchTypeId}/archive";
    this.URL_LOAD_RESEARCH_STAGES = this.BASE_URL + "/research-types/{researchTypeId}/research-stages";
  }

  list(): Observable<string> {
    return this.http.get(this.URL_LIST)
      .map(this.extractData)
      .catch(this.handleError);
  }

  add(params: any): Observable<string> {
    return this.http.post(this.URL_ADD, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  get(id): Observable<string> {
    let url = this.URL_GET.replace("{researchTypeId}", id);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  archive(id): Observable<string> {
    let url = this.URL_ARCHIVE.replace("{researchTypeId}", id);
    return this.http.put(url, null)
      .map(this.extractData)
      .catch(this.handleError);
  }

  getResearchStages(researchTypeId): Observable<string> {
    let url = this.URL_LOAD_RESEARCH_STAGES.replace("{researchTypeId}", researchTypeId);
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
