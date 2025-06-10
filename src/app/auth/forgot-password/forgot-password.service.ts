import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {HttpClient} from "../../shared/app/http-client.service";
import {AppService} from "../../shared/app/app.service";
import {Observable} from "rxjs";
import {ErrorService} from "../../shared/app/error.service";

@Injectable()
export class ForgotPasswordService {

  private BASE_URL: string;
  private URL_FORGOT_PASSWORD: string;


  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_FORGOT_PASSWORD = this.BASE_URL + "/password-reset/send";
  }

  forgotPassword(params: any): Observable<string> {
    return this.http.post(this.URL_FORGOT_PASSWORD, params)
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
