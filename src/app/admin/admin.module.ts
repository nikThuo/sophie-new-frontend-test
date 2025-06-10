import {NgModule} from "@angular/core";
import {SharedModule} from "../shared/shared.module";
import {AdminComponent} from "./admin/admin.component";
import {adminRouting} from "./admin.routes";
import {UserListComponent} from "./users/list/user-list.component";
import {AuditLogListComponent} from "./audit-log/list/audit-log-list.component";
import {UsersService} from "./users/users.service";
import {UserAddComponent} from "./users/add/user-add.component";
import {UserDeleteComponent} from "./users/delete/user-delete.component";

@NgModule({
  imports: [
    adminRouting,
    SharedModule
  ],

  declarations: [
    AdminComponent,
    UserListComponent,
    AuditLogListComponent,
    UserAddComponent,
    UserDeleteComponent
  ],

  providers: [UsersService]
})

export class AdminModule {
}
