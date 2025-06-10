import {Injectable} from "@angular/core";
import {User} from "../data/model";

@Injectable()
export class RolesService {

  //Roles
  static readonly ROLE_SUPER_ADMIN = "super_admin";
  static readonly ROLE_ADMIN = "admin";
  static readonly ROLE_USER = "user";

  //Permissions
  static readonly PERMISSION_CREATE = "create";
  static readonly PERMISSION_DELETE = "delete";
  static readonly PERMISSION_UPDATE = "update";
  static readonly PERMISSION_VIEW = "view";
  static readonly PERMISSION_VIEW_AUDIT_LOG = "view_audit_log";

}
