import {Component, ViewChild} from "@angular/core";
import {
  ResearchType, ResearchStage, ResearchTypeCheckMark, ResearchStageCheckMark,
  ResearchStageReminder, ResearchStageUpload, ResearchStageResource
} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {ResearchTypeService} from "../research-type.service";
import {Router} from "@angular/router";
import {BsModalComponent} from "ng2-bs3-modal";

@Component({
  //moduleId: module.id,
  templateUrl: 'research-type-add.component.html'
})

export class ResearchTypeAddComponent {

  result: ResearchType = new ResearchType();
  progress: Progress = new Progress();

  i: number;

  //Research stage
  @ViewChild('modalResearchStageAdd')
  modalResearchStageAdd: BsModalComponent;

  //Research type check mark
  @ViewChild('modalResearchTypeCheckMarkAdd')
  modalResearchTypeCheckMarkAdd: BsModalComponent;

  //Research stage check mark
  @ViewChild('modalResearchStageCheckMarkAdd')
  modalResearchStageCheckMarkAdd: BsModalComponent;

  //Research stage reminder
  @ViewChild('modalResearchStageReminderAdd')
  modalResearchStageReminderAdd: BsModalComponent;

  //Research stage upload
  @ViewChild('modalResearchStageUploadAdd')
  modalResearchStageUploadAdd: BsModalComponent;

  //Research stage resource
  @ViewChild('modalResearchStageResourceAdd')
  modalResearchStageResourceAdd: BsModalComponent;

  constructor(private service: ResearchTypeService, private router: Router) {
  }

  add() {
    this.progress.start();
    let params = this.result.toJSON();
    console.log(params);

    this.service.add(params)
      .subscribe(
        (data: any) => {
          this.progress.onSuccess();
          this.router.navigate(['/research/research-types']);
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }

  /**
   * Research stage
   */
  removeResearchStage(index){
    this.result.researchStages.splice(index, 1);
  }

  showResearchStageAdd(){
    this.modalResearchStageAdd.open();
  }

  onResearchStageAdded(researchStage: ResearchStage){
    this.result.researchStages.push(researchStage);
    this.modalResearchStageAdd.dismiss();
  }

  /**
   * Research type check mark
   */
  removeResearchTypeCheckMark(index){
    this.result.researchTypeCheckMarks.splice(index, 1);
  }

  showResearchTypeCheckMarkAdd(){
    this.modalResearchTypeCheckMarkAdd.open();
  }

  onResearchTypeCheckMarkAdded(researchTypeCheckMark: ResearchTypeCheckMark){
    this.result.researchTypeCheckMarks.push(researchTypeCheckMark);
    this.modalResearchTypeCheckMarkAdd.dismiss();
  }

  /**
   * Research stage check mark
   */
  removeResearchStageCheckMark(i, j){
    this.result.researchStages[i].researchStageCheckMarks.splice(j, 1);
  }

  showResearchStageCheckMarkAdd(i){
    this.i = i;
    this.modalResearchStageCheckMarkAdd.open();
  }

  onResearchStageCheckMarkAdded(researchStageCheckMark: ResearchStageCheckMark){
    this.result.researchStages[this.i].researchStageCheckMarks.push(researchStageCheckMark);
    this.modalResearchStageCheckMarkAdd.dismiss();
  }

  /**
   * Research stage reminder
   */
  removeResearchStageReminder(i, j){
    this.result.researchStages[i].researchStageReminders.splice(j, 1);
  }

  showResearchStageReminderAdd(i){
    this.i = i;
    this.modalResearchStageReminderAdd.open();
  }

  onResearchStageReminderAdded(researchStageReminder: ResearchStageReminder){
    this.result.researchStages[this.i].researchStageReminders.push(researchStageReminder);
    this.modalResearchStageReminderAdd.dismiss();
  }

  /**
   * Research stage upload
   */
  removeResearchStageUpload(i, j){
    this.result.researchStages[i].researchStageUploads.splice(j, 1);
  }

  showResearchStageUploadAdd(i){
    this.i = i;
    this.modalResearchStageUploadAdd.open();
  }

  onResearchStageUploadAdded(researchStageUpload: ResearchStageUpload){
    this.result.researchStages[this.i].researchStageUploads.push(researchStageUpload);
    this.modalResearchStageUploadAdd.dismiss();
  }

  /**
   * Research stage resource
   */
  removeResearchStageResource(i, j){
    this.result.researchStages[i].researchStageResources.splice(j, 1);
  }

  showResearchStageResourceAdd(i){
    this.i = i;
    this.modalResearchStageResourceAdd.open();
  }

  onResearchStageResourceAdded(researchStageResource: ResearchStageResource){
    this.result.researchStages[this.i].researchStageResources.push(researchStageResource);
    this.modalResearchStageResourceAdd.dismiss();
  }
}
