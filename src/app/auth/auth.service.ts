
import {Injectable} from "@angular/core";
import {Subject} from "rxjs";

@Injectable()
export class AuthService{

  // store the URL so we can redirect after logging in
  redirectUrl: string;

  private isLoginObservable$ = new Subject();

  getIsLoginObservable() {
    return this.isLoginObservable$;
  }

  /**
   * Login in the user saving the token and user info
   * @param token
   * @param user
   */
  public login(token: string, user: any){
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    this.isLoginObservable$.next(true);
  }

  /**
   * Update user profile
   * @param user
   */
  public updateUser(user: any){
    localStorage.setItem('user', JSON.stringify(user));
  }

  /**
   * Logout a user by removing token and user info and notifying other parts of the app
   */
  public logout(){
    localStorage.removeItem('user');
    localStorage.removeItem('token');

    this.isLoginObservable$.next(false);
  }

  /**
   * Get user's current token
   * @returns {string}
   */
  public getToken() : string{
    return localStorage.getItem("token");
  }

  /**
   * Get the users profile in json string
   */
  public getUser() : any{
    try{
      return JSON.parse(localStorage.getItem("user"));
    }
    catch (e) {
      return null
    }

  }

  /**
   * Check if the user is logged in
   * @returns {boolean}
   */
  public isLoggedIn() : boolean{
    let user = this.getUser();
    var token  = this.getToken();
    return (token != null && user != null);
  }
}
