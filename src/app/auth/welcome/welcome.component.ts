import {Component, Injectable} from "@angular/core";
import {Router} from "@angular/router";


@Component({
  //moduleId: module.id,
  templateUrl: 'welcome.component.html',
  styleUrls: ['welcome.component.css']
})

@Injectable()
export class WelcomeComponent {

  constructor(private router: Router) {
  }

  loginStrathmore() {
    let casURL = CAS_URL + "";
    let service = CAS_SERVICE_URL + "";

    window.location.href = casURL + "?service=" + service;
  }

  loginEmail() {
    this.router.navigate(['/login']);
  }
}
