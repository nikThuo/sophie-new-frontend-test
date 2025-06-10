import {Component, Input, ViewChild, NgZone} from "@angular/core";
import {Progress} from "../../util/progress";
import {ReportsService} from "../reports.service";
import {BaseChartDirective} from "ng2-charts";


@Component({
  //moduleId: module.id,
  selector: 'overview-report',
  templateUrl: 'overview-report.component.html',
  styleUrls: ['overview-report.component.css']
})

export class OverviewReportComponent {

  report: any;
  progress: Progress = new Progress();

  _dateStart: number;
  _dateEnd: number;

  //researchTypes data
  researchTypeLabels: string [];
  researchTypeData: number [];
  chartType: string = 'doughnut';

  //progress range
  barChartOptions: any = {
    scaleShowVerticalLines: false,
    responsive: true
  };

  progressRangeLabels: string[] = [];
  progressRangeChartType: string = 'bar';
  public barChartLegend: boolean = true;

  public progressRangeData: any = null;

  @ViewChild('myChart')
  myChart: BaseChartDirective;

  constructor(private service: ReportsService, private ngZone: NgZone) {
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

      this.service.getOverview(this._dateStart, this._dateEnd)
        .subscribe(
          (data: any) => {
            this.report = data;
            this.progress.onSuccess();
            this.initResearchTypesCount();
            this.initProgressRange();
          },
          error => {
            this.progress.onFailure(error);
          }
        );
    }
  }

  private initResearchTypesCount() {
    this.researchTypeLabels = [];
    this.researchTypeData = [];

    let researchTypes = this.report.count_per_research_type;
    for (let i = 0; i < researchTypes.length; ++i) {
      let item = researchTypes[i];
      this.researchTypeLabels.push(item.title);
      this.researchTypeData.push(item.count);
    }
  }

  private initProgressRange() {
    this.progressRangeLabels = [];
    this.progressRangeLabels.length = 0;
    let data = [];

    let progressRange = this.report.count_per_progress_range;

    this.progressRangeLabels.push('0-25%');
    data.push(progressRange['0-25']);

    this.progressRangeLabels.push('25-50%');
    data.push(progressRange['26-50']);

    this.progressRangeLabels.push('51-75%');
    data.push(progressRange['51-75']);

    this.progressRangeLabels.push('76-100%');
    data.push(progressRange['76-100']);

    this.progressRangeData = [
      {data: data, label: 'research count'}
    ];
  }
}
