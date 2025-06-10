import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {FormControl} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Degree} from "../../../data/model";
import {DegreeService} from "../degree.service";

@Component({
  //moduleId: module.id,
  selector: 'degree-select',
  templateUrl: 'degree-select.component.html'
})

@Injectable()
export class DegreeSelectComponent {

  selectorCtl: FormControl;
  progress: Progress = new Progress();

  results: Degree[] = [];
  selected: Degree = null;
  @Output() onSelected: EventEmitter<Degree> = new EventEmitter<Degree>();
  @Output() onDeSelected: EventEmitter<any> = new EventEmitter<any>();

  constructor(private service: DegreeService) {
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
      let degree = new Degree();
      degree.id = item.id;
      degree.title = item.title;

      this.results.push(degree);
    }

    this.progress.onSuccess();
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }

  selectedRecord(degree: Degree){
    this.selected = degree;
    this.results = [];
    this.onSelected.emit(degree);
  }

  deselect(){
    this.selected = null;
    this.onDeSelected.emit({});
  }
}
