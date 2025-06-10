import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Progress} from "../../../util/progress";
import {Specialization} from "../../../data/model";
import {SpecializationService} from "../specialization.service";

@Component({
  //moduleId: module.id,
  selector: 'specialization-delete',
  templateUrl: 'specialization-delete.component.html'
})

@Injectable()
export class SpecializationDeleteComponent {

  record: Specialization;
  progress: Progress = new Progress();

  @Output() onDeleted: EventEmitter<Specialization> = new EventEmitter<Specialization>();

  constructor(private service: SpecializationService) {
  }

  @Input()
  set specialization(specialization: Specialization) {
    this.record = specialization;
  }


  public deleteRecord() {
    this.progress.start();

    this.service.deleteSpecialization(this.record.id)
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
