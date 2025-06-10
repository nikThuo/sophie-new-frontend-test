import {Component} from "@angular/core";
import {ModalComponent} from "ng2-bs3-modal/components/modal";
import {IMyDpOptions, IMyDateModel} from "mydatepicker";
import * as moment from "moment";
import {ActivatedRoute, Params, Router} from "@angular/router";

@Component({
  //moduleId: module.id,
  templateUrl: 'report.component.html',
  styleUrls: ['report.component.css']
})

export class ReportComponent {

  //Report types
  types = [
    {name: 'Overview', value: 'overview'},
    {name: 'Browse', value: 'browse'},
    {name: 'Uploads', value: 'uploads'}
  ];

  currentType: string = null;

  //Date options
  defaultFromDate: string;
  defaultToDate: string;

  dateFrom: number = 0;
  dateTo: number = 0;

  myDatePickerOptions: IMyDpOptions = {
    dateFormat: 'mmm dd, yyyy'
  };

  constructor(private route: ActivatedRoute, private router: Router) {
    this.initDates();
  }

  ngOnInit() {
    this.route.params.forEach((params: Params) => {
      this.currentType = params['type'];
    });
  }

  /**
   * Initialize default values for dates
   */
  initDates(){
    let dateToday = moment();
    let dateFrom = moment().subtract(30, 'days');

    this.dateFrom = dateFrom.unix();
    this.dateTo = dateToday.unix();

    this.defaultFromDate = dateFrom.format('MMM DD, YYYY');
    this.defaultToDate = dateToday.format('MMM DD, YYYY');
  }

  /**
   * When from date value is changed
   * @param event
   */
  onDateFromChanged(event: IMyDateModel) {
    this.dateFrom = event.epoc;
  }

  /**
   * When to date value is changed
   * @param event
   */
  onDateToChanged(event: IMyDateModel) {
    this.dateTo = event.epoc;
  }

  onTypeChanged(data:any){
    this.router.navigate(['/reports/'+this.currentType]);
  }
}
