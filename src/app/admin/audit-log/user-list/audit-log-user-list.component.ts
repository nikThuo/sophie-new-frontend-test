import {Component, OnInit, Input} from "@angular/core";
import {AuditLogService} from "../audit-log.service";
import {AuditLog} from "../../../data/model";
import {Progress} from "../../../util/progress";

@Component({
  //moduleId: module.id,
  selector: 'user-audit-log',
  templateUrl: 'audit-log-user-list.component.html',
  providers: [AuditLogService]
})

export class UserAudiLogComponent {

  _userId;
  results: AuditLog[] = [];
  progress: Progress = new Progress();

  constructor(private service: AuditLogService) {
  }

  @Input()
  set userId(userId: string) {
    this._userId = userId;
  }

  public list() {
    this.progress.start();

    this.service.list(this._userId)
      .subscribe(
        (data: any) => {
          this.results = [];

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
}
