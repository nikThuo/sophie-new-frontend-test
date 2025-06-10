import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {HttpClient} from "../../shared/app/http-client.service";
import {AppService} from "../../shared/app/app.service";
import {ErrorService} from "../../shared/app/error.service";

@Injectable()
export class ResearchSupervisorService {

  private BASE_URL: string;
  private URL_LIST: string;
  private URL_SEARCH: string;
  private URL_ADD: string;
  private URL_REMOVE: string;

  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_LIST = this.BASE_URL + "/research/{researchId}/supervisors";
    this.URL_SEARCH = this.BASE_URL + "/supervisors/search?keyword={keyword}";
    this.URL_ADD = this.BASE_URL + "/research/{researchId}/supervisors/{supervisorId}";
    this.URL_REMOVE = this.BASE_URL + "/research/{researchId}/supervisors/{supervisorId}";
  }

  list(researchId): Observable<string> {
    let url = this.URL_LIST.replace("{researchId}", researchId);

    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  search(keyword): Observable<string> {
    let url = this.URL_SEARCH.replace("{keyword}", keyword);

    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  add(researchId, supervisorId): Observable<string> {
    let url = this.URL_ADD.replace("{researchId}", researchId);
    url = url.replace("{supervisorId}", supervisorId);

    return this.http.post(url, null)
      .map(this.extractData)
      .catch(this.handleError);
  }

  remove(researchId, supervisorId): Observable<string> {
    let url = this.URL_ADD.replace("{researchId}", researchId);
    url = url.replace("{supervisorId}", supervisorId);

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
