import {ModuleWithProviders} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {AuthGuard} from "../auth-guard.service";
import {AdminComponent} from "./admin/admin.component";
import {UserListComponent} from "./users/list/user-list.component";
import {AuditLogListComponent} from "./audit-log/list/audit-log-list.component";

const adminRoutes: Routes = [
  {

    path: 'admin', component: AdminComponent, canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'users',
        pathMatch: 'full',
        canActivate: [AuthGuard],
      },
      {
        path: 'users',
        pathMatch: 'full',
        component: UserListComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'audit-log',
        pathMatch: 'full',
        component: AuditLogListComponent,
        canActivate: [AuthGuard],
      }
    ]
  },
];

export const adminRouting: ModuleWithProviders = RouterModule.forChild(adminRoutes);
