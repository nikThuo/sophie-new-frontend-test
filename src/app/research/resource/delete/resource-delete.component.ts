import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Resource} from "../../../data/model";
import {ResourceService} from "../resource.service";
import {Progress} from "../../../util/progress";

@Component({
  //moduleId: module.id,
  selector: 'resource-delete',
  templateUrl: 'resource-delete.component.html'
})

@Injectable()
export class ResourceDeleteComponent {

  record: Resource;
  progress: Progress = new Progress();

  @Output() onDeleted: EventEmitter<Resource> = new EventEmitter<Resource>();

  constructor(private service: ResourceService) {
  }

  @Input()
  set resource(resource: Resource) {
    this.record = resource;
  }

  public deleteRecord() {
    this.progress.start();

    this.service.deleteResource(this.record.id)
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
