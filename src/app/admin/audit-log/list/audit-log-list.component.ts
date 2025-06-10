import {Component, OnInit, ViewChild} from "@angular/core";
import {AuditLogService} from "../audit-log.service";
import {AuditLog} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {BsModalComponent} from "ng2-bs3-modal";
import {UserViewComponent} from "../../users/view/user-view.component";

@Component({
  //moduleId: module.id,
  templateUrl: 'audit-log-list.component.html',
  providers: [AuditLogService]
})

export class AuditLogListComponent implements OnInit {

  results: AuditLog[] = [];
  progress: Progress = new Progress();

  @ViewChild('modalProfile')
  modalProfile: BsModalComponent;

  @ViewChild('userView')
  userViewComponent: UserViewComponent;

  constructor(private service: AuditLogService) {
  }

  ngOnInit() {
    this.list();
  }

  list() {
    this.progress.start();

    this.service.list(0)
      .subscribe(
        (data: any) => {

          //Populate users
          for(let i = 0; i < data.length; ++i){
            let result = new AuditLog();
            result.parseFromJSON(data[i]);
            this.results.push(result);
          }

          this.progress.onSuccess();
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }

  showProfile(id) {
    this.modalProfile.open();
    this.userViewComponent.get(id);
  }

  /**
   * When user dialog is requested to be closed
   * @param data
   */
  onCloseProfileRequested(data:any){
    this.modalProfile.dismiss();
  }
}
