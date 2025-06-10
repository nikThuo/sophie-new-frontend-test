import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Research} from "../../data/model";
import {Progress} from "../../util/progress";
import {ResearchService} from "../research.service";

@Component({
  //moduleId: module.id,
  selector: 'research-delete',
  templateUrl: 'research-delete.component.html'
})

@Injectable()
export class ResearchDeleteComponent {

  record: Research;
  progress: Progress = new Progress();

  @Output() onDeleted: EventEmitter<Research> = new EventEmitter<Research>();

  constructor(private service: ResearchService) {
  }

  @Input()
  set research(research: Research) {
    this.record = research;
  }


  public deleteRecord() {
    this.progress.start();

    this.service.deleteResearch(this.record.id)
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
