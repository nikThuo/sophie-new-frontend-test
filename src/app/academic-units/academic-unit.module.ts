import {NgModule} from "@angular/core";
import {SharedModule} from "../shared/shared.module";
import {academicUnitRouting} from "./academic-unit.routes";
import {AcademicUnitListComponent} from "./list/academic-unit-list.component";
import {AcademicUnitService} from "./academic-unit.service";
import {AcademicUnitViewComponent} from "./view/academic-unit-view.component";
import {AcademicUnitHeadListComponent} from "./academic-unit-head/list/academic-unit-head-list.component";
import {AcademicUnitHeadService} from "./academic-unit-head/academic-unit-head.service";
import {ChildrenAcademicUnitListComponent} from "./children-list/children-academic-unit-list.component";
import {AcademicUnitAddComponent} from "./add/academic-unit-add.component";
import {AcademicUnitHeadAddComponent} from "./academic-unit-head/add/academic-unit-head-add.component";
import {AcademicUnitDeleteComponent} from "./delete/academic-unit-delete.component";
import {AcademicUnitHeadDeleteComponent} from "./academic-unit-head/delete/academic-unit-head-delete.component";
import {AcademicUnitEditComponent} from "./edit/academic-unit-edit.component";

@NgModule({
  imports: [
    academicUnitRouting,
    SharedModule
  ],

  declarations: [
    AcademicUnitListComponent,
    AcademicUnitViewComponent,
    AcademicUnitHeadListComponent,
    ChildrenAcademicUnitListComponent,
    AcademicUnitAddComponent,
    AcademicUnitHeadAddComponent,
    AcademicUnitDeleteComponent,
    AcademicUnitHeadDeleteComponent,
    AcademicUnitEditComponent
  ],

  providers: [AcademicUnitService, AcademicUnitHeadService]
})

export class AcademicUnitModule {
}
