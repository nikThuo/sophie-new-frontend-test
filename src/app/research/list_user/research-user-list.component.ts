import {Component, OnInit, Input, Output, EventEmitter} from "@angular/core";
import {Research, Student} from "../../data/model";
import {Progress} from "../../util/progress";
import {ResearchService} from "../research.service";
import {Router} from "@angular/router";

@Component({
  //moduleId: module.id,
  selector: 'research-user-list',
  templateUrl: 'research-user-list.component.html',
  styleUrls: ['research-user-list.component.css']
})

export class ResearchUserListComponent{

  results: Research[] = [];
  progress: Progress = new Progress();

  @Output()
  onCloseRequested: EventEmitter<any> = new EventEmitter<any>();

  constructor(private service: ResearchService, private router: Router) {
  }

  public list(student) {
    this.results = [];
    this.progress.start();

    this.service.list(student.id)
      .subscribe(
        (data: any) => {

          //Populate
          for (let i = 0; i < data.length; ++i) {
            let result = new Research();
            result.parseFromJSON(data[i]);
            this.results.push(result);
          }

          console.log(this.results);

          this.progress.onSuccess();
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }

  /**
   * Open research
   * @param id
   */
  public openResearch(id) {
    this.onCloseRequested.emit({});
    this.router.navigate(["/research/" + id]);
  }
}
