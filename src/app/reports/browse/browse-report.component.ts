import {Component, Input} from "@angular/core";
import {Progress} from "../../util/progress";
import {ReportsService} from "../reports.service";
import {Research} from "../../data/model";


@Component({
  //moduleId: module.id,
  selector: 'browse-report',
  templateUrl: 'browse-report.component.html',
  styleUrls: ['browse-report.component.css']
})

export class BrowseReportComponent {

  results: Research[] = [];
  progress: Progress = new Progress();

  //Report filters

  //Dates
  _dateStart: number;
  _dateEnd: number;

  //Progress
  minProgress = 0;
  maxProgress = 100;

  //Academic unit
  academicUnitId = -1;

  //research type
  researchTypeId = -1;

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

      this.service.getBrowse(this._dateStart, this._dateEnd, this.minProgress, this.maxProgress, this.academicUnitId,
        this.researchTypeId, this.supervisorId)
        .subscribe(
          (data: any) => {
            this.results = [];

            //Populate
            for(let i = 0; i < data.length; ++i){
              let result = new Research();
              result.parseFromJSON(data[i]);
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

    //Academic unit
    let researchTypeId = data.researchTypeId;
    let researchTypeChanged = this.researchTypeId != researchTypeId;
    this.researchTypeId = researchTypeId;

    //Supervisor
    let supervisorId = data.supervisorId;
    let supervisorChanged = this.supervisorId != supervisorId;
    this.supervisorId = supervisorId;

    let filtersChanged = progressChanged || academicUnitChanged || researchTypeChanged || supervisorChanged;
    if(filtersChanged){
      this.load();
    }
  }
}
