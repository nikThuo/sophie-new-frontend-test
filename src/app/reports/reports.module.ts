import {NgModule} from "@angular/core";
import {reportsRouting} from "./reports.routes";
import {SharedModule} from "../shared/shared.module";
import {ReportComponent} from "./report/report.component";
import {OverviewReportComponent} from "./overview/overview-report.component";
import {ReportsService} from "./reports.service";
import {ChartsModule} from "ng2-charts";
import {BrowseReportComponent} from "./browse/browse-report.component";
import {UploadsReportComponent} from "./uploads/uploads-report.component";
import {ReportFilterComponent} from "./report-filter/report-filter.component";
import {ResearchTypeService} from "../research/research-type/research-type.service";

@NgModule({
  imports: [
    reportsRouting,
    SharedModule,
    ChartsModule
  ],

  declarations: [
    ReportComponent,
    OverviewReportComponent,
    BrowseReportComponent,
    UploadsReportComponent,
    ReportFilterComponent
  ],

  providers: [ReportsService]
})

export class ReportsModule {
}
