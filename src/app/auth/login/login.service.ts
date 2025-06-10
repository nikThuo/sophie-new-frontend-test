import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {HttpClient} from "../../shared/app/http-client.service";
import {AppService} from "../../shared/app/app.service";
import {Observable} from "rxjs";
import {ErrorService} from "../../shared/app/error.service";

@Injectable()
export class LoginService {

  private BASE_URL: string;
  private URL_LOGIN_EMAIL: string;
  private URL_LOGIN_PASSWORD: string;
  private URL_LOGIN_STRATHMORE: string;


  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_LOGIN_EMAIL = this.BASE_URL + "/login-email?email={email}";
    this.URL_LOGIN_PASSWORD = this.BASE_URL + "/login-password";
    this.URL_LOGIN_STRATHMORE = this.BASE_URL + "/login-strathmore?token={token}&service={service}";
  }

  loginEmail(email: any): Observable<string> {
    let url = this.URL_LOGIN_EMAIL.replace("{email}", email);
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  loginPassword(params: any): Observable<string> {
    return this.http.put(this.URL_LOGIN_PASSWORD, params)
      .map(this.extractData)
      .catch(this.handleError);
  }

  loginStrathmore(token: any, service: any): Observable<string> {
    let url = this.URL_LOGIN_STRATHMORE.replace("{token}", token);
    url = url.replace("{service}", service);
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
