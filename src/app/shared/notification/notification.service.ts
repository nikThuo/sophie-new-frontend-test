import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {AppService} from "../app/app.service";
import {HttpClient} from "../app/http-client.service";
import {ErrorService} from "../app/error.service";

@Injectable()
export class NotificationService {

  private BASE_URL: string;
  private URL_LIST: string;
  private URL_READ_NOTIFICATIONS: string;


  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_LIST = this.BASE_URL + "/notifications";
    this.URL_READ_NOTIFICATIONS = this.BASE_URL + "/notifications";
  }

  list(): Observable<string> {
    return this.http.get(this.URL_LIST)
      .map(this.extractData)
      .catch(this.handleError);
  }

  readNotifications(params): Observable<string> {
    return this.http.put(this.URL_READ_NOTIFICATIONS, params)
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
