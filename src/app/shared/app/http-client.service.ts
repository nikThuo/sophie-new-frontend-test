
import {Injectable} from "@angular/core";
import {Http, Headers, Response} from "@angular/http";
import {AuthService} from "../../auth/auth.service";
import {Observable} from "rxjs";
import {Router} from "@angular/router";

@Injectable()
export class HttpClient{

  constructor(private http: Http, private authService: AuthService, public router: Router) {}

  setupHeader(headers:Headers) {
    headers.append('Content-Type', 'application/json');
    headers.append('Authorization', this.authService.getToken());
  }

  get(url: string) {
    let headers = new Headers();
    this.setupHeader(headers);
    return this.intercept(this.http.get(url, {
      headers: headers
    }));
  }

  delete(url: string) {
    let headers = new Headers();
    this.setupHeader(headers);
    return this.intercept(this.http.delete(url, {
      headers: headers
    }));
  }

  post(url: string, data: any) {
    let headers = new Headers();
    this.setupHeader(headers);
    return this.intercept(this.http.post(url, data, {
      headers: headers
    }));
  }

  put(url: string, data: any) {
    let headers = new Headers();
    this.setupHeader(headers);
    return this.intercept(this.http.put(url, data, {
      headers: headers
    }));
  }

  /**
   * Response interceptor
   * @param observable
   * @returns {Observable<R>}
   */
  intercept(observable: Observable<Response>): Observable<Response> {
    return observable.catch((err, source) => {

      //Redirect user to login page if authorized
      if (err.status  == 401 && !err.url.endsWith("login-password")) {
        //Logout
        this.authService.logout();

        //Redirect to login
        this.router.navigate(['/welcome']);
        return Observable.empty();
      } else {
        return Observable.throw(err);
      }
    });
  }
}


