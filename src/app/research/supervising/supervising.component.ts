import {Component, OnInit, ViewChild} from "@angular/core";
import {Research} from "../../data/model";
import {Progress} from "../../util/progress";
import {ResearchService} from "../research.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'supervising.component.html'
})

export class SupervisingComponent implements OnInit {

  results: Research[] = [];
  progress: Progress = new Progress();

  constructor(private service: ResearchService) {
  }

  ngOnInit() {
    this.list();
  }

  list() {
    this.progress.start();

    this.service.listSupervising()
      .subscribe(
        (data: any) => {

          //Populate
          for(let i = 0; i < data.length; ++i){
            let result = new Research();
            result.parseFromJSON(data[i]);
            this.results.push(result);
          }

          this.progress.onSuccess();
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }
}
