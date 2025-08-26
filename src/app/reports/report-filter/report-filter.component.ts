import {Component, Output, EventEmitter, ViewChild, OnInit, Input} from "@angular/core";
import {BsModalComponent} from "ng2-bs3-modal";
import {AcademicUnit, ResearchType, ResearchStage} from "../../data/model";
import {Progress} from "../../util/progress";
import {ResearchTypeService} from "../../research/research-type/research-type.service";


@Component({
  //moduleId: module.id,
  selector: 'report-filter',
  templateUrl: 'report-filter.component.html',
  styleUrls: ['report-filter.component.css'],
  providers: [ResearchTypeService]
})

export class ReportFilterComponent implements OnInit{

  @ViewChild('modalFilters')
  modalFilters: BsModalComponent;

  //Progress
  private minProgress = 0;
  private maxProgress = 100;

  //Academic unit id
  private academicUnitId = -1;
  private academicUnit: AcademicUnit;

  //Research type
  private researchType: ResearchType = null;
  private progressResearchType = new Progress();
  private researchTypes: ResearchType[];

  //Research stage
  private researchStage: ResearchStage = null;
  private progressResearchStage = new Progress();
  private researchStages: ResearchStage[];

  //Research supervisor
  private supervisorId = -1;
  private supervisor: any;

  //Output updates
  @Output() onFiltersUpdated: EventEmitter<any> = new EventEmitter<any>();

  private type: string;

  constructor(private researchTypeService: ResearchTypeService) {
    this.researchType = this.getResearchTypeAny();
  }

  ngOnInit() {
    this.loadResearchTypes();
  }

  @Input()
  set reportType(type: any){
    this.type = type;
  }

  showFilters(){
    this.modalFilters.open();
  }

  loadResearchTypes() {
    this.progressResearchType.start();
    this.researchTypeService.list()
      .subscribe(
        (data: any) => {
          this.researchTypes = [];

          //Add research type any first as default value
          this.researchTypes.push(this.getResearchTypeAny());

          //Add load Product Development Stage
          for (let i = 0; i < data.length; ++i) {
            let item = data[i];
            let researchType = new ResearchType();
            researchType.parseFromJSON(item);
            this.researchTypes.push(researchType);
          }

          this.progressResearchType.onSuccess();
        },
        (error: any) => {
          this.progressResearchType.onFailure(error);
        }
      );
  }

  private getResearchTypeAny(){
    let researchType = new ResearchType();
    researchType.title = "Any";
    researchType.id = -1;

    return researchType;
  }

  loadResearchStages() {

    this.researchStage = this.getResearchStageAny();

    //Check if the research stage is already set
    if(this.researchType == null || this.researchType.id == -1){
      return;
    }

    this.progressResearchStage.start();
    this.researchTypeService.getResearchStages(this.researchType.id)
      .subscribe(
        (data: any) => {
          this.researchStages = [];

          //Add research stage any first as default value
          this.researchStages.push(this.getResearchStageAny());

          //Add load research stages
          for (let i = 0; i < data.length; ++i) {
            let item = data[i];
            let researchStage = new ResearchStage();
            researchStage.parseFromJSON(item);
            this.researchStages.push(researchStage);
          }

          this.progressResearchStage.onSuccess();
        },
        (error: any) => {
          this.progressResearchStage.onFailure(error);
        }
      );
  }

  private getResearchStageAny(){
    let researchStage = new ResearchStage();
    researchStage.title = "Any";
    researchStage.id = -1;

    return researchStage;
  }

  /**
   * Get the current filter values
   */
  public getFilterValues(){
    return {
      minProgress: this.minProgress,
      maxProgress: this.maxProgress,
      academicUnitId: this.academicUnitId,
      researchTypeId: this.researchType != null ? this.researchType.id : -1,
      researchStageId: this.researchStage != null ? this.researchStage.id : -1,
      supervisorId: this.supervisorId,
    };
  }

  updateFilters(){
    this.onFiltersUpdated.emit(this.getFilterValues());
    this.modalFilters.dismiss();

    console.log(this.getFilterValues());
  }

  //Academic unit
  public onAcademicUnitSelected(academicUnit: AcademicUnit){
    this.academicUnit = academicUnit;
    this.academicUnitId = academicUnit.id;
  }

  public onAcademicUnitDeSelected(data: any){
    this.academicUnit = null;
    this.academicUnitId = -1;
  }

  //Supervisor
  public onSupervisorSelected(supervisor: any){
    this.supervisor = supervisor;
    this.supervisorId = supervisor.supervisorId;
  }

  public onSupervisorDeSelected(data: any){
    this.supervisor = null;
    this.supervisorId = -1;
  }
}
