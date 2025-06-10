import {ModuleWithProviders} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {AdminComponent} from "./admin/admin.component";
import {UserListComponent} from "./users/list/user-list.component";
import {AuditLogListComponent} from "./audit-log/list/audit-log-list.component";
import {ReportComponent} from "./report/report.component";
import {AuthGuard} from "../auth-guard.service";

const reportsRoutes: Routes = [
  {
    path: 'reports/:type', component: ReportComponent, canActivate: [AuthGuard],
  }
];

export const reportsRouting: ModuleWithProviders = RouterModule.forChild(reportsRoutes);
