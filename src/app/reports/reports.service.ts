import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {HttpClient} from "../shared/app/http-client.service";
import {AppService} from "../shared/app/app.service";
import {ErrorService} from "../shared/app/error.service";

@Injectable()
export class ReportsService {

  private BASE_URL: string;
  private URL_OVERVIEW: string;
  private URL_BROWSE: string;
  private URL_UPLOADS: string;

  constructor(private http: HttpClient) {
    this.BASE_URL = AppService.API_ENDPOINT();
    this.URL_OVERVIEW = this.BASE_URL + "/reports/overview";
    this.URL_BROWSE = this.BASE_URL + "/reports/browse";
    this.URL_UPLOADS = this.BASE_URL + "/reports/uploads";
  }

  getOverview(dateStart, dateEnd): Observable<string> {
    let url = this.URL_OVERVIEW + "?dateStart=" + dateStart + "&dateEnd=" + dateEnd;
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  getBrowse(dateStart, dateEnd, minProgress, maxProgress, academicUnitId, researchTypeId, supervisorId): Observable<string> {
    let url = this.URL_BROWSE + "?dateStart=" + dateStart + "&dateEnd=" + dateEnd + "&minProgress=" + minProgress
      + "&maxProgress=" + maxProgress + "&academicUnitId=" + academicUnitId + "&researchTypeId=" + researchTypeId
      + "&supervisorId=" + supervisorId;
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  getUploads(dateStart, dateEnd, minProgress, maxProgress, academicUnitId, researchTypeId, researchStageId, supervisorId): Observable<string> {
    let url = this.URL_UPLOADS + "?dateStart=" + dateStart + "&dateEnd=" + dateEnd + "&minProgress=" + minProgress
      + "&maxProgress=" + maxProgress + "&academicUnitId=" + academicUnitId + "&researchTypeId=" + researchTypeId
      + "&researchStageId=" + researchStageId + "&supervisorId=" + supervisorId;
    return this.http.get(url)
      .map(this.extractData)
      .catch(this.handleError);
  }

  private extractData(res: Response) {
    console.log(res);
    let body = res.json();
    return body || {};
  }

  private handleError(error: any) {
    console.error(error);
    let errMessage = ErrorService.getErrorMessage(error);
    return Observable.throw(errMessage);
  }

  public printElem(elem)
  {
    var mywindow = window.open('', 'PRINT', 'height=400,width=600');

    mywindow.document.write('<html><head><title>' + document.title  + '</title>');
    mywindow.document.write('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet"/>');
    mywindow.document.write('<link rel="stylesheet" href="styles/main.css"/>');
    mywindow.document.write('<link rel="stylesheet" href="styles/styles.css"/>');
    mywindow.document.write('<style>.file-download{visibility: hidden;}</style>');
    mywindow.document.write('</head><body >');
    mywindow.document.write('<h1>' + document.title  + '</h1>');
    mywindow.document.write(document.getElementById(elem).innerHTML);
    mywindow.document.write('</body></html>');

    mywindow.document.close(); // necessary for IE >= 10
    mywindow.focus(); // necessary for IE >= 10*/

    mywindow.print();
    mywindow.close();

    return true;
  }
}
