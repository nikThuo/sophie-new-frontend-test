import {ModuleWithProviders} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {AuthGuard} from "../auth-guard.service";
import {DegreeHomeComponent} from "./home/degree-home.component";
import {DegreesListComponent} from "./degree/list/degrees-list.component";
import {SpecializationsListComponent} from "./specialization/list/specializations-list.component";

const degreeRoutes: Routes = [
  {
    path: 'degrees', component: DegreeHomeComponent, canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full',
        canActivate: [AuthGuard],
      },
      {
        path: 'list',
        pathMatch: 'full',
        component: DegreesListComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'specializations',
        pathMatch: 'full',
        component: SpecializationsListComponent,
        canActivate: [AuthGuard],
      }
    ]
  },
];

export const degreeRouting: ModuleWithProviders = RouterModule.forChild(degreeRoutes);
