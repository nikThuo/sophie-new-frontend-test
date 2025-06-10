import {Component, OnInit} from "@angular/core";
import {ResearchType} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {ResearchTypeService} from "../research-type.service";
import {ActivatedRoute, Params} from "@angular/router";

@Component({
  //moduleId: module.id,
  templateUrl: 'research-type-get.component.html'
})

export class ResearchTypeGetComponent implements OnInit {

  researchTypeID: number;
  result: ResearchType;
  progress: Progress = new Progress();


  constructor(private service: ResearchTypeService, private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.route.params.forEach((params: Params) => {
      this.researchTypeID = params['researchTypeId'];
      this.get()
    });
  }

  get() {
    this.progress.start();

    this.service.get(this.researchTypeID)
      .subscribe(
        (data: any) => {
          this.result = new ResearchType();
          this.result.parseFromJSON(data);
          this.progress.onSuccess();
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }
}
