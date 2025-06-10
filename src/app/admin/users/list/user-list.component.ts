import {Component, OnInit, ViewChild} from "@angular/core";
import {UsersService} from "../users.service";
import {User} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {UserViewComponent} from "../view/user-view.component";
import {BsModalComponent} from "ng2-bs3-modal";
import {UserAddComponent} from "../add/user-add.component";
import {AuthService} from "../../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'user-list.component.html',
  providers: [UsersService]
})

export class UserListComponent implements OnInit {

  users: User[] = [];
  progress: Progress = new Progress();

  //user view
  @ViewChild('modalProfile')
  modalProfile: BsModalComponent;

  @ViewChild('userView')
  userViewComponent: UserViewComponent;

  //user add
  @ViewChild('modalAdd')
  modalAdd: BsModalComponent;

  @ViewChild('userAdd')
  userAddComponent: UserAddComponent;

  //Delete
  @ViewChild('modalDelete')
  modalDelete: BsModalComponent;

  userDelete: User;

  canEdit: boolean = false;

  constructor(private service: UsersService, private authService: AuthService) {
    let user = this.authService.getUser();
    this.canEdit = user.role == "super_admin";
  }

  ngOnInit() {
    this.list();
  }

  list() {
    this.progress.start();

    this.service.list()
      .subscribe(
        (data: any) => {

          //Populate users
          for(let i = 0; i < data.length; ++i){
            let user = new User();
            user.parseFromJSON(data[i]);
            this.users.push(user);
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

  //Add
  showUserAdd(){
    this.modalAdd.open();
  }

  onAdded(user: User){
    this.users.unshift(user);
  }

  onCloseAddRequested(){
    this.modalAdd.dismiss();
  }

  //Delete
  showDeleteUser(user: User){
    this.userDelete = user;
    this.modalDelete.open();
  }

  onDeleted(user: User){
    for(let i=0; i < this.users.length; ++i){
      let item = this.users[i];
      if(item.id == user.id){
        this.users.splice(i, 1);
      }
    }

    this.modalDelete.dismiss();
  }

  /**
   * When user dialog is requested to be closed
   * @param data
   */
  onCloseProfileRequested(data:any){
    this.modalProfile.dismiss();
  }
}
