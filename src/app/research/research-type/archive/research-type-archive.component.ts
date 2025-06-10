import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {ResearchType} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {ResearchTypeService} from "../research-type.service";

@Component({
  //moduleId: module.id,
  selector: 'research-type-archive',
  templateUrl: 'research-type-archive.component.html'
})

@Injectable()
export class ResearchTypeArchiveComponent {

  record: ResearchType;
  progress: Progress = new Progress();

  @Output() onArchived: EventEmitter<ResearchType> = new EventEmitter<ResearchType>();

  constructor(private service: ResearchTypeService) {
  }

  @Input()
  set researchType(researchType: ResearchType) {
    this.record = researchType;
  }


  public archiveRecord() {
    this.progress.start();

    this.service.archive(this.record.id)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess("Record archived successfully");
    this.onArchived.emit(this.record);
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
