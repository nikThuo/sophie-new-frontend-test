import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {FormControl} from "@angular/forms";
import {AcademicUnit} from "../../data/model";
import {AcademicUnitService} from "../academic-unit.service";
import {Progress} from "../../util/progress";

@Component({
  //moduleId: module.id,
  selector: 'academic-unit-select',
  templateUrl: 'academic-unit-select.component.html'
})

@Injectable()
export class AcademicUnitSelectComponent {

  selectorCtl: FormControl;
  progress: Progress = new Progress();

  results: AcademicUnit[] = [];
  selected: AcademicUnit = null;
  @Output() onSelected: EventEmitter<AcademicUnit> = new EventEmitter<AcademicUnit>();
  @Output() onDeSelected: EventEmitter<any> = new EventEmitter<any>();

  constructor(private service: AcademicUnitService) {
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
      let academicUnit = new AcademicUnit();
      academicUnit.id = item.id;
      academicUnit.title = item.title;
      academicUnit.type = item.type;

      this.results.push(academicUnit);
    }

    this.progress.onSuccess();
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }

  selectedRecord(academicUnit: AcademicUnit){
    this.selected = academicUnit;
    this.results = [];
    this.onSelected.emit(academicUnit);
  }

  deselect(){
    this.selected = null;
    this.onDeSelected.emit({});
  }
}
