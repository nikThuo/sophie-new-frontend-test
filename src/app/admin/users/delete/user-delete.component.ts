import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Progress} from "../../../util/progress";
import {User} from "../../../data/model";
import {UsersService} from "../users.service";

@Component({
  //moduleId: module.id,
  selector: 'user-delete',
  templateUrl: 'user-delete.component.html'
})

@Injectable()
export class UserDeleteComponent {

  _user: User;
  progress: Progress = new Progress();

  @Output() onDeleted: EventEmitter<User> = new EventEmitter<User>();

  constructor(private service: UsersService) {
  }

  @Input()
  set user(user: User) {
    this._user = user;
  }


  public deleteRecord() {
    this.progress.start();

    this.service.deleteUser(this._user.id)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess("Record deleted successfully");
    this.onDeleted.emit(this._user);
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
