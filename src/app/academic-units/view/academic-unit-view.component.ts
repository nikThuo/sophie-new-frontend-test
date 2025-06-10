import {Component, OnInit} from "@angular/core";
import {AcademicUnit} from "../../data/model";
import {Progress} from "../../util/progress";
import {AcademicUnitService} from "../academic-unit.service";
import {ActivatedRoute, Params} from "@angular/router";

@Component({
  //moduleId: module.id,
  templateUrl: 'academic-unit-view.component.html'
})

export class AcademicUnitViewComponent implements OnInit {

  academicUnitID: number;
  result: AcademicUnit;
  progress: Progress = new Progress();

  constructor(private service: AcademicUnitService, private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.route.params.forEach((params: Params) => {
      this.academicUnitID = params['academicUnitId'];
      this.get()
    });
  }

  get() {
    this.progress.start();

    this.service.get(this.academicUnitID)
      .subscribe(
        (data: any) => {
          this.result = new AcademicUnit();
          this.result.parseFromJSON(data);
          this.progress.onSuccess();

          this.service.setAcademicUnit(this.result);
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }
}
