import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {FormControl} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Resource} from "../../../data/model";
import {ResourceService} from "../resource.service";

@Component({
  //moduleId: module.id,
  selector: 'resource-select',
  templateUrl: 'resource-select.component.html'
})

@Injectable()
export class ResourceSelectComponent {

  selectorCtl: FormControl;
  progress: Progress = new Progress();

  results: Resource[] = [];
  selected: Resource = null;
  @Output() onSelected: EventEmitter<Resource> = new EventEmitter<Resource>();
  @Output() onDeSelected: EventEmitter<any> = new EventEmitter<any>();

  constructor(private service: ResourceService) {
    this.selectorCtl = new FormControl();

    this.selectorCtl
      .valueChanges
      .debounceTime(500)
      .subscribe(value => this.search(value));
  }

  public search(keyword) {
    this.results = [];
    this.progress.start();

    this.service.search(keyword)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.results = [];

    for(let i = 0; i < data.length; ++i){
      let item = data[i];
      let resource = new Resource();
      resource.id = item.id;
      resource.title = item.title;
      resource.link = item.link;

      this.results.push(resource);
    }

    this.progress.onSuccess();
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }

  selectedRecord(resource: Resource){
    this.selected = resource;
    this.results = [];
    this.onSelected.emit(resource);
  }

  deselect(){
    this.selected = null;
    this.onDeSelected.emit({});
  }
}
