import {Component, Injectable} from "@angular/core";
import {ActivatedRoute, Params, Router} from "@angular/router";
import {AuthService} from "../auth.service";
import {Progress} from "../../util/progress";
import {LoginService} from "../login/login.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'login-strathmore.component.html',
  providers: [LoginService]
})

@Injectable()
export class LoginStrathmoreComponent {

  progress: Progress = new Progress();
  private token: any;
  private service: any;

  constructor(private loginService: LoginService, private authService: AuthService,
              private router: Router, private route: ActivatedRoute) {
    this.service = CAS_SERVICE_URL + "";
  }

  ngOnInit(): void {
    this.route.queryParams.forEach((params: Params) => {
      this.token = params['token'];
    });

    this.loginStrathmore();
  }

  public loginStrathmore() {
    this.progress.start('Logging in...');

    this.loginService.loginStrathmore(this.token, this.service)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess('Logged in successfully');

    let user = data.user;
    let token = data.session.apiToken;
    this.authService.login(token, user);

    let redirect = this.authService.redirectUrl ? this.authService.redirectUrl : '/research';
    this.router.navigate([redirect]);
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }

  private cancel(){
    this.router.navigate(['/welcome']);
  }
}
