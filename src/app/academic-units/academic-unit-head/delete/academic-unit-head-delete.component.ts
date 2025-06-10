import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {AcademicUnitHead} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {AcademicUnitHeadService} from "../academic-unit-head.service";

@Component({
  //moduleId: module.id,
  selector: 'academic-unit-head-delete',
  templateUrl: 'academic-unit-head-delete.component.html'
})

@Injectable()
export class AcademicUnitHeadDeleteComponent {

  record: AcademicUnitHead;
  progress: Progress = new Progress();

  @Output() onDeleted: EventEmitter<AcademicUnitHead> = new EventEmitter<AcademicUnitHead>();

  constructor(private service: AcademicUnitHeadService) {
  }

  @Input()
  set academicUnitHead(academicUnitHead: AcademicUnitHead) {
    this.record = academicUnitHead;
  }


  public deleteRecord() {
    this.progress.start();

    this.service.deleteAcademicUnitHead(this.record.id)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess("Record deleted successfully");
    this.onDeleted.emit(this.record);
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
