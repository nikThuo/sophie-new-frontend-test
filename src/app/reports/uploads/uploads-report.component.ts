import {Component, Input} from "@angular/core";
import {Progress} from "../../util/progress";
import {ReportsService} from "../reports.service";
import {AppService} from "../../shared/app/app.service";


@Component({
  //moduleId: module.id,
  selector: 'uploads-report',
  templateUrl: 'uploads-report.component.html',
  styleUrls: ['uploads-report.component.css']
})

export class UploadsReportComponent {

  results: any = [];
  progress: Progress = new Progress();

  //Filters

  //Dates
  _dateStart: number;
  _dateEnd: number;

  //Progress
  minProgress = 0;
  maxProgress = 100;

  //Academic unit
  academicUnitId = -1;

  //Research type id
  researchTypeId = -1;

  //Research stage id
  researchStageId = -1;

  //Supervisor
  supervisorId = -1;

  constructor(private service: ReportsService) {
  }



  @Input()
  set dateStart(dateStart) {
    this._dateStart = dateStart;
    this.load();
  }

  @Input()
  set dateEnd(dateEnd) {
    this._dateEnd = dateEnd;
    this.load();
  }

  load() {
    if (this._dateStart > 0 && this._dateEnd > 0) {
      this.progress.start();

      this.service.getUploads(this._dateStart, this._dateEnd, this.minProgress, this.maxProgress, this.academicUnitId,
        this.researchTypeId, this.researchStageId, this.supervisorId)
        .subscribe(
          (data: any) => {
            this.results = [];

            //Populate
            for(let i = 0; i < data.length; ++i){
              let result = data[i];
              this.results.push(result);
            }

            this.progress.onSuccess();
          },
          error => {
            this.progress.onFailure(error);
          }
        );
    }
  }

  /**
   * Download file
   */
  private downloadFile(id) {
    let url = AppService.API_ENDPOINT() + "/uploads/" + id;
    var win = window.open(url, '_blank');
    win.focus();
  }


  /**
   * On report filters updated
   * @param data
   */
  onReportFiltersUpdates(data: any){

    //Progress
    let minProgress = data.minProgress;
    let maxProgress = data.maxProgress;
    let progressChanged = this.minProgress != minProgress || this.maxProgress != maxProgress;
    this.minProgress = minProgress;
    this.maxProgress = maxProgress;

    //Academic unit
    let academicUnitId = data.academicUnitId;
    let academicUnitChanged = this.academicUnitId != academicUnitId;
    this.academicUnitId = academicUnitId;

    //Research type
    let researchTypeId = data.researchTypeId;
    let researchTypeChanged = this.researchTypeId != researchTypeId;
    this.researchTypeId = researchTypeId;

    //Research stage
    let researchStageId = data.researchStageId;
    let researchStageChanged = this.researchStageId != researchStageId;
    this.researchStageId = researchStageId;

    //Supervisor
    let supervisorId = data.supervisorId;
    let supervisorChanged = this.supervisorId != supervisorId;
    this.supervisorId = supervisorId;

    let filtersChanged = progressChanged || academicUnitChanged || researchTypeChanged || researchStageChanged || supervisorChanged;
    if(filtersChanged){
      this.load();
    }
  }
}
