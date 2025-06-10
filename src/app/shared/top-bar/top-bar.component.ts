import {Component, NgZone, ViewChild} from "@angular/core";
import {Subscription} from "rxjs";
import {Router} from "@angular/router";
import {AuthService} from "../../auth/auth.service";
import {UserViewComponent} from "../../admin/users/view/user-view.component";
import {BsModalComponent} from "ng2-bs3-modal";
import {AvatarService} from "../../admin/users/update-avatar/avatar.service";
import {Avatar} from "../../data/model";

@Component({
  //moduleId: module.id,
  selector: 'top-bar',
  templateUrl: 'top-bar.component.html',
  styleUrls: ['top-bar.component.css']
})

export class TopBarComponent {

  private isLoggedIn: boolean = false;
  private isLoggedInSubscription: Subscription;
  private avatarUpdateSubscription: Subscription;

  private user: any;

  @ViewChild('modalProfile')
  modalProfile: BsModalComponent;

  @ViewChild('userView')
  userViewComponent: UserViewComponent;

  constructor(private authService: AuthService, private router: Router, private _ngZone: NgZone,
              private avatarService: AvatarService) {

    this.isLoggedIn = this.authService.isLoggedIn();
    this.loadUser();

    //Get notified of the login state
    this.isLoggedInSubscription = this.authService.getIsLoginObservable().subscribe(
      (isLoggedIn: boolean) => {
        this._ngZone.run(() => {
          this.isLoggedIn = isLoggedIn;
          this.loadUser();

          if (this.isLoggedIn) {
            this.checkProfileCompletion();
          }
        });
      });

    //Get notified when avatar is updated
    this.avatarUpdateSubscription = this.avatarService.getAvatarObservable$().subscribe(
      (avatar: Avatar) => {
        this._ngZone.run(() => {
          this.user.avatar = avatar;
        });
      });

  }

  /**
   * Load user from storage
   */
  loadUser() {
    if (this.isLoggedIn) {
      this.user = this.authService.getUser();
    }
  }

  logout() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/welcome']);
  }

  checkProfileCompletion() {
    let profileInComplete = (this.user.username == null || this.user.username == "")
      && (this.user.firstName == null || this.user.firstName == "")
      && (this.user.lastName == null || this.user.lastName == "");

    if (profileInComplete) {
      //Show profile not complete
    }
  }

  showProfile() {
    this.modalProfile.open();
    this.userViewComponent.get();
  }

  ngOnDestroy(): void {

    // prevent memory leak when component destroyed
    this.isLoggedInSubscription.unsubscribe();
    this.avatarUpdateSubscription.unsubscribe();
  }

  /**
   * When user dialog is requested to be closed
   * @param data
   */
  onCloseProfileRequested(data:any){
    this.modalProfile.dismiss();
  }
}
