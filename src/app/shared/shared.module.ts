import {NgModule} from "@angular/core";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {AlertComponent} from "./alert/alert.component";
import {BsModalModule} from "ng2-bs3-modal";
import {SpinnerComponent} from "./spinner/spinner.component";
import {UserViewComponent} from "../admin/users/view/user-view.component";
import {UserAudiLogComponent} from "../admin/audit-log/user-list/audit-log-user-list.component";
import {BasicUpdateComponent} from "../admin/users/basic_update/basic-update.component";
import {StudentUpdateComponent} from "../admin/users/student_update/student-update.component";
import {SupervisorUpdateComponent} from "../admin/users/supervisor_update/supervisor-update.component";
import {UserSelectComponent} from "../admin/users/select/user-select.component";
import {CustomFormsModule} from "ng2-validation";
import {AcademicUnitSelectComponent} from "../academic-units/select/academic-unit-select.component";
import {SvgIconComponent, SVG_ICON_REGISTRY_PROVIDER} from "./svg-icon/svg-icon.component";
import {NotificationComponent} from "./notification/notification.component";
import {UpdateAvatarComponent} from "../admin/users/update-avatar/update-avatar.component";
import {ImageCropperComponent} from "ng2-img-cropper";
import {AvatarService} from "../admin/users/update-avatar/avatar.service";
import {MyDatePickerModule} from "mydatepicker";
import {ResearchUserListComponent} from "../research/list_user/research-user-list.component";
import {RouterModule} from "@angular/router";
import {DegreeSelectComponent} from "../degrees/degree/select/degree-select.component";
import {MyNgIncludeComponent} from "./my-ng-include/my-ng-include.component";
import {ResearchSupervisorSelectComponent} from "../research/research-supervisor/select/research-supervisor-select.component";

@NgModule({
  imports: [
    FormsModule, ReactiveFormsModule, CommonModule, BsModalModule, CustomFormsModule, MyDatePickerModule,
    RouterModule
  ],

  declarations: [
    AlertComponent, SpinnerComponent, UserViewComponent, UserAudiLogComponent, BasicUpdateComponent,
    StudentUpdateComponent, SupervisorUpdateComponent, UserSelectComponent, AcademicUnitSelectComponent, SvgIconComponent,
    NotificationComponent, UpdateAvatarComponent, ImageCropperComponent, ResearchUserListComponent, DegreeSelectComponent,
    MyNgIncludeComponent, ResearchSupervisorSelectComponent
  ],

  exports: [
    FormsModule, ReactiveFormsModule, CommonModule, CustomFormsModule,
    AlertComponent, SpinnerComponent, BsModalModule, UserViewComponent, UserAudiLogComponent,
    BasicUpdateComponent, SupervisorUpdateComponent, UserSelectComponent, AcademicUnitSelectComponent,
    SvgIconComponent, NotificationComponent, UpdateAvatarComponent, ImageCropperComponent, MyDatePickerModule,
    ResearchUserListComponent, RouterModule, DegreeSelectComponent, MyNgIncludeComponent, ResearchSupervisorSelectComponent
  ],

  providers: [
    SVG_ICON_REGISTRY_PROVIDER, AvatarService
  ]
})

export class SharedModule {
}
