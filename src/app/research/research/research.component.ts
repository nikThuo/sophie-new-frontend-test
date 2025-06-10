import {Component} from "@angular/core";
import {AuthService} from "../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'research.component.html'
})

export class ResearchComponent {

  private user: any;

  constructor(private authService: AuthService) {
    this.user = this.authService.getUser();
  }
}
