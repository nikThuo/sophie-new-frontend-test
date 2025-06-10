import {Component, Input, ViewChild, EventEmitter, Output, NgZone} from "@angular/core";
import {User, Avatar} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {UsersService} from "../users.service";
import {UserAudiLogComponent} from "../../audit-log/user-list/audit-log-user-list.component";
import {ResearchUserListComponent} from "../../../research/list_user/research-user-list.component";
import {AuthService} from "../../../auth/auth.service";

@Component({
  //moduleId: module.id,
  selector: 'user-view',
  templateUrl: 'user-view.component.html',
  styleUrls: ['user-view.component.css'],
  providers: [UsersService]
})

export class UserViewComponent {

  userId;
  result: User = new User();
  progress: Progress = new Progress();
  tab: string = "basic";

  //Tab components
  @ViewChild('userAuditLog')
  userAuditLog: UserAudiLogComponent;

  @ViewChild('researchUserList')
  researchUserList: ResearchUserListComponent;

  //Avatar
  editingAvatar: boolean = false;

  @Output()
  onCloseRequested: EventEmitter<any> = new EventEmitter<any>();

  user: any;

  constructor(private service: UsersService, private authService: AuthService) {
    this.user = this.authService.getUser();
  }

  @Input()
  set id(id: string) {
    this.userId = id;
    this.result = new User();
  }

  @Input()
  set defaultTab(tab: string) {
    this.tab = tab;
  }

  public get(id = 0) {
    if (id == 0) {
      id = this.userId
    }
    else {
      this.userId = id;
    }

    this.result = new User();
    this.progress.start();

    this.service.get(this.userId)
      .subscribe(
        (data: any) => {
          this.result = new User();
          this.result.parseFromJSON(data);
          this.progress.onSuccess();

          this.showTab(this.tab);
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }

  public showTab(tab) {
    this.tab = tab;
    switch (tab) {
      case 'activity':
        this.userAuditLog.list();
        break;
      case 'research':
        this.showResearch();
        break;
    }
  }

  /**
   * Show user research
   */
  public showResearch(){
    if(this.result.student != null){
      this.researchUserList.list(this.result.student);
    }
    else {
      this.showTab('basic');
    }
  }

  onUpdated(user: User) {
    this.result = user;
  }

  //Update avatar
  showUpdateAvatar() {
    this.editingAvatar = true;
  }

  onAvatarUpdated(avatar: Avatar) {
    this.result.avatar = avatar;
    this.editingAvatar = false;
  }

  onAvatarUpdateCanceled(data: any) {
    this.editingAvatar = false;
  }

  //On close requested
  public onCloseProfileRequested(data: any) {
    this.onCloseRequested.emit({});
  }
}
