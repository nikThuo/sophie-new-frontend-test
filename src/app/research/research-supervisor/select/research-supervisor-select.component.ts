import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {FormControl} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {ResearchSupervisorService} from "../research-supervisor.service";

@Component({
  //moduleId: module.id,
  selector: 'research-supervisor-select',
  templateUrl: 'research-supervisor-select.component.html',
  providers: [ResearchSupervisorService]
})

@Injectable()
export class ResearchSupervisorSelectComponent {

  userSelectorCtl: FormControl;
  progress: Progress = new Progress();

  results: any = [];
  selected: any = null;
  @Output() onSelected: EventEmitter<any> = new EventEmitter<any>();
  @Output() onDeSelected: EventEmitter<any> = new EventEmitter<any>();

  constructor(private service: ResearchSupervisorService) {
    this.userSelectorCtl = new FormControl();

    this.userSelectorCtl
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
    this.results = data;
    this.progress.onSuccess();
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }

  selectedUser(user: any){
    this.selected = user;
    this.results = [];
    this.onSelected.emit(user);
  }

  deselect(){
    this.selected = null;
    this.onDeSelected.emit({});
  }
}
