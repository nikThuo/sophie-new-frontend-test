import {NgModule} from "@angular/core";
import {SharedModule} from "../shared/shared.module";
import {ResearchComponent} from "./research/research.component";
import {researchRouting} from "./research.routes";
import {ResourceService} from "./resource/resource.service";
import {ResourceListComponent} from "./resource/list/resource-list.component";
import {ResourceAddComponent} from "./resource/add/resource-add.component";
import {ResearchTypeListComponent} from "./research-type/list/research-type-list.component";
import {ResearchTypeService} from "./research-type/research-type.service";
import {ResearchTypeGetComponent} from "./research-type/get/research-type-get.component";
import {ResearchTypeAddComponent} from "./research-type/add/research-type-add.component";
import {ResearchStageAddComponent} from "./research-type/research_stage/add/research-stage-add.component";
import {ResearchTypeCheckMarkAddComponent} from "./research-type/research_type_check_mark/add/research-type-check_mark-add.component";
import {ResearchStageCheckMarkAddComponent} from "./research-type/research_stage_check_mark/add/research-stage-check_mark-add.component";
import {ResearchStageReminderAddComponent} from "./research-type/research_stage_reminder/add/research-stage-reminder-add.component";
import {ResearchStageUploadAddComponent} from "./research-type/research_stage_upload/add/research-stage-upload-add.component";
import {ResearchStageResourceAddComponent} from "./research-type/research_stage_resource/add/research-stage-resource-add.component";
import {ResourceSelectComponent} from "./resource/select/resource-select.component";
import {ResearchCreateComponent} from "./create/research-create.component";
import {ResearchService} from "./research.service";
import {ResearchListComponent} from "./list/research-list.component";
import {ResearchGetComponent} from "./get/research-get.component";
import {ResourceDeleteComponent} from "./resource/delete/resource-delete.component";
import {ResourceEditComponent} from "./resource/edit/resource-edit.component";
import {ResearchSupervisorListComponent} from "./research-supervisor/list/research-supervisor-list.component";
import {ResearchSupervisorService} from "./research-supervisor/research-supervisor.service";
import {ResearchSupervisorSelectComponent} from "./research-supervisor/select/research-supervisor-select.component";
import {ResearchSupervisorAddComponent} from "./research-supervisor/add/research-supervisor-add.component";
import {ResearchSupervisorDeleteComponent} from "./research-supervisor/delete/research-supervisor-delete.component";
import {CheckMarksComponent} from "./check-marks/check-marks.component";
import {ResearchUploadComponent} from "./research-upload/research-upload.component";
import {UploadCommentsComponent} from "./upload-comments/upload-comments.component";
import {OverviewComponent} from "./overview/overview.component";
import {CurrentStageComponent} from "./current-stage/current-stage.component";
import {SupervisingComponent} from "./supervising/supervising.component";
import {ResearchDeleteComponent} from "./delete/research-delete.component";
import {ResearchTypeArchiveComponent} from "./research-type/archive/research-type-archive.component";

@NgModule({
  imports: [
    researchRouting,
    SharedModule
  ],

  declarations: [
    ResearchComponent,
    ResourceListComponent,
    ResourceAddComponent,
    ResearchTypeListComponent,
    ResearchTypeGetComponent,
    ResearchTypeAddComponent,
    ResearchStageAddComponent,
    ResearchTypeCheckMarkAddComponent,
    ResearchStageCheckMarkAddComponent,
    ResearchStageReminderAddComponent,
    ResearchStageUploadAddComponent,
    ResearchStageResourceAddComponent,
    ResourceSelectComponent,
    ResearchCreateComponent,
    ResearchListComponent,
    ResearchGetComponent,
    ResourceDeleteComponent,
    ResourceEditComponent,
    ResearchSupervisorListComponent,
    ResearchSupervisorAddComponent,
    ResearchSupervisorDeleteComponent,
    CheckMarksComponent,
    ResearchUploadComponent,
    UploadCommentsComponent,
    OverviewComponent,
    CurrentStageComponent,
    SupervisingComponent,
    ResearchDeleteComponent,
    ResearchTypeArchiveComponent
  ],

  providers: [
    ResourceService, ResearchTypeService, ResearchService, ResearchSupervisorService
  ]
})

export class ResearchModule {
}
