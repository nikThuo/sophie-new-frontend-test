import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {HttpClient} from "../../shared/app/http-client.service";
import {AppService} from "../../shared/app/app.service";
import {Observable} from "rxjs";
import {ErrorService} from "../../shared/app/error.service";

@Injectable()
export class PasswordResetService {

  private BASE_URL: string;
  private URL_PASSWORD_RESET: string;


  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_PASSWORD_RESET = this.BASE_URL + "/password-reset";
  }

  passwordReset(params: any): Observable<string> {
    return this.http.put(this.URL_PASSWORD_RESET, params)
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

    let errorMessage = ErrorService.getErrorMessage(error);
    return Observable.throw(errorMessage);
  }
}
