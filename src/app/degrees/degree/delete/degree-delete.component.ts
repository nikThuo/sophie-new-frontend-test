import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Progress} from "../../../util/progress";
import {Degree} from "../../../data/model";
import {DegreeService} from "../degree.service";

@Component({
  //moduleId: module.id,
  selector: 'degree-delete',
  templateUrl: 'degree-delete.component.html'
})

@Injectable()
export class DegreeDeleteComponent {

  record: Degree;
  progress: Progress = new Progress();

  @Output() onDeleted: EventEmitter<Degree> = new EventEmitter<Degree>();

  constructor(private service: DegreeService) {
  }

  @Input()
  set degree(degree: Degree) {
    this.record = degree;
  }


  public deleteRecord() {
    this.progress.start();

    this.service.deleteDegree(this.record.id)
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
