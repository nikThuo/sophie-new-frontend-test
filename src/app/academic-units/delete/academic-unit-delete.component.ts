import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {AcademicUnit} from "../../data/model";
import {Progress} from "../../util/progress";
import {AcademicUnitService} from "../academic-unit.service";

@Component({
  //moduleId: module.id,
  selector: 'academic-unit-delete',
  templateUrl: 'academic-unit-delete.component.html'
})

@Injectable()
export class AcademicUnitDeleteComponent {

  record: AcademicUnit;
  progress: Progress = new Progress();

  @Output() onDeleted: EventEmitter<AcademicUnit> = new EventEmitter<AcademicUnit>();

  constructor(private service: AcademicUnitService) {
  }

  @Input()
  set academicUnit(academicUnit: AcademicUnit) {
    this.record = academicUnit;
  }


  public deleteRecord() {
    this.progress.start();

    this.service.deleteAcademicUnit(this.record.id)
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
