import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {HttpClient} from "../../shared/app/http-client.service";
import {AppService} from "../../shared/app/app.service";
import {ErrorService} from "../../shared/app/error.service";

@Injectable()
export class AuditLogService {

  private BASE_URL: string;
  private URL_LIST: string;


  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_LIST = this.BASE_URL + "/audit-logs?userId={userId}";
  }

  list(userId): Observable<string> {
    let url = this.URL_LIST.replace("{userId}", userId);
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
