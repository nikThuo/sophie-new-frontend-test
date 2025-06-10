import {NgModule} from "@angular/core";
import {SharedModule} from "../shared/shared.module";
import {degreeRouting} from "./degree.routes";
import {DegreeHomeComponent} from "./home/degree-home.component";
import {DegreeService} from "./degree/degree.service";
import {DegreesListComponent} from "./degree/list/degrees-list.component";
import {SpecializationService} from "./specialization/specialization.service";
import {SpecializationsListComponent} from "./specialization/list/specializations-list.component";
import {DegreeAddComponent} from "./degree/add/degree-add.component";
import {SpecializationAddComponent} from "./specialization/add/specialization-add.component";
import {DegreeDeleteComponent} from "./degree/delete/degree-delete.component";
import {SpecializationDeleteComponent} from "./specialization/delete/specialization-delete.component";
import {DegreeUpdateComponent} from "./degree/edit/degree-update.component";
import {DegreeEditComponent} from "./degree/edit/degree-edit.component";
import {SpecializationEditComponent} from "./specialization/edit/specialization-edit.component";

@NgModule({
  imports: [
    degreeRouting,
    SharedModule
  ],

  declarations: [
    DegreeHomeComponent,
    DegreesListComponent,
    SpecializationsListComponent,
    DegreeAddComponent,
    SpecializationAddComponent,
    DegreeDeleteComponent,
    SpecializationDeleteComponent,
    DegreeEditComponent,
    SpecializationEditComponent
  ],

  providers: [DegreeService, SpecializationService]
})

export class DegreeModule {
}
