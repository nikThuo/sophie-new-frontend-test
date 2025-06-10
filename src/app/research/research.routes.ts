import {ModuleWithProviders} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {AuthGuard} from "../auth-guard.service";
import {ResearchComponent} from "./research/research.component";
import {ResourceListComponent} from "./resource/list/resource-list.component";
import {ResearchTypeListComponent} from "./research-type/list/research-type-list.component";
import {ResearchTypeGetComponent} from "./research-type/get/research-type-get.component";
import {ResearchTypeAddComponent} from "./research-type/add/research-type-add.component";
import {ResearchListComponent} from "./list/research-list.component";
import {ResearchGetComponent} from "./get/research-get.component";
import {SupervisingComponent} from "./supervising/supervising.component";

const researchRoutes: Routes = [
  {path: '', redirectTo: 'research', pathMatch: 'full'},
  {

    path: 'research', component: ResearchComponent, canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'my-research',
        pathMatch: 'full',
        canActivate: [AuthGuard],
      },
      {
        path: 'my-research',
        pathMatch: 'full',
        component: ResearchListComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'supervising',
        pathMatch: 'full',
        component: SupervisingComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'resources',
        pathMatch: 'full',
        component: ResourceListComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'research-types',
        pathMatch: 'full',
        component: ResearchTypeListComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'research-types/new',
        pathMatch: 'full',
        component: ResearchTypeAddComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'research-types/:researchTypeId',
        pathMatch: 'full',
        component: ResearchTypeGetComponent,
        canActivate: [AuthGuard],
      }
    ]
  },
  {
    path: 'research/:researchId',
    pathMatch: 'full',
    component: ResearchGetComponent,
    canActivate: [AuthGuard],
  }
];

export const researchRouting: ModuleWithProviders = RouterModule.forChild(researchRoutes);
