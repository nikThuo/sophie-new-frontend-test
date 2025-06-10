import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {ResearchSupervisor} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {ResearchSupervisorService} from "../research-supervisor.service";

@Component({
  //moduleId: module.id,
  selector: 'research-supervisor-delete',
  templateUrl: 'research-supervisor-delete.component.html'
})

@Injectable()
export class ResearchSupervisorDeleteComponent {

  _researchId: number;
  record: ResearchSupervisor;
  progress: Progress = new Progress();

  @Output() onDeleted: EventEmitter<ResearchSupervisor> = new EventEmitter<ResearchSupervisor>();

  constructor(private service: ResearchSupervisorService) {
  }

  @Input()
  set researchId(researchId: number) {
    this._researchId = researchId;
  }

  @Input()
  set researchSupervisor(researchSupervisor: ResearchSupervisor) {
    this.record = researchSupervisor;
  }

  public deleteRecord() {
    this.progress.start();

    this.service.remove(this._researchId, this.record.supervisorId)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess();
    this.onDeleted.emit(this.record);
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
