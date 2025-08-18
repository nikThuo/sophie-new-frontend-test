import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {HttpClient} from "../../shared/app/http-client.service";
import {AppService} from "../../shared/app/app.service";
import {Observable} from "rxjs";
import {ErrorService} from "../../shared/app/error.service";

@Injectable()
export class RegisterService {

  private BASE_URL: string;
  private URL_REGISTER: string;

  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_REGISTER = this.BASE_URL + "/users/register";
  }

  register(registrationData: any): Observable<string> {
    return this.http.post(this.URL_REGISTER, registrationData)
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
    // Return the original error object to preserve API response details
    return Observable.throw(error);
  }
}
