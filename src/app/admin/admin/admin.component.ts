import {Component} from "@angular/core";
import {ModalComponent} from "ng2-bs3-modal/components/modal";
import {AuthService} from "../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'admin.component.html'
})

export class AdminComponent {

  user: any;

  constructor(private authService: AuthService) {
    this.user = this.authService.getUser();
  }
}
