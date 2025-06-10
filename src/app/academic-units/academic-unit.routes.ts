import {ModuleWithProviders} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {AuthGuard} from "../auth-guard.service";
import {AcademicUnitListComponent} from "./list/academic-unit-list.component";
import {AcademicUnitViewComponent} from "./view/academic-unit-view.component";
import {AcademicUnitHeadListComponent} from "./academic-unit-head/list/academic-unit-head-list.component";
import {ChildrenAcademicUnitListComponent} from "./children-list/children-academic-unit-list.component";

const academicUnitRoutes: Routes = [
  {
    path: 'academic-units', component: AcademicUnitListComponent, canActivate: [AuthGuard]},
  {
    path: 'academic-units/:academicUnitId', component: AcademicUnitViewComponent, canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'academic-units',
        pathMatch: 'full',
        canActivate: [AuthGuard],
      },
      {
        path: 'academic-units',
        pathMatch: 'full',
        component: ChildrenAcademicUnitListComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'heads',
        pathMatch: 'full',
        component: AcademicUnitHeadListComponent,
        canActivate: [AuthGuard],
      }
    ]
  }
];

export const academicUnitRouting: ModuleWithProviders = RouterModule.forChild(academicUnitRoutes);
