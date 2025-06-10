import {Component, OnInit, ViewChild} from "@angular/core";
import {AcademicUnit} from "../../data/model";
import {Progress} from "../../util/progress";
import {AcademicUnitService} from "../academic-unit.service";
import {ActivatedRoute} from "@angular/router";
import {BsModalComponent} from "ng2-bs3-modal";
import {AuthService} from "../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'academic-unit-list.component.html'
})

export class AcademicUnitListComponent implements OnInit {

  results: AcademicUnit[] = [];
  progress: Progress = new Progress();

  progressUpdate: Progress = new Progress();

  //add
  @ViewChild('modalAdd')
  modalAdd: BsModalComponent;

  //Delete
  @ViewChild('modalDelete')
  modalDelete: BsModalComponent;

  academicUnitDelete: AcademicUnit;

  //Update
  @ViewChild('modalUpdate')
  modalUpdate: BsModalComponent;

  academicUnitUpdate: AcademicUnit;

  canEdit: boolean = false;

  constructor(private service: AcademicUnitService, private route: ActivatedRoute, private authService: AuthService) {
    let user = this.authService.getUser();
    this.canEdit = user.role == "admin" || user.role == "super_admin";
  }

  ngOnInit() {
      this.list();
  }

  list() {
    this.progress.start();

    this.service.list("0")
      .subscribe(
        (data: any) => {

          //Populate users
          for(let i = 0; i < data.length; ++i){
            let result = new AcademicUnit();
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



  //add
  showAdd(){
    this.modalAdd.open();
  }

  onAdded(academicUnit: AcademicUnit){
    this.results.unshift(academicUnit);
  }

  onCloseAddRequested(){
    this.modalAdd.dismiss();
  }

  //Delete
  showDelete(academicUnit: AcademicUnit){
    this.academicUnitDelete = academicUnit;
    this.modalDelete.open();
  }

  onDeleted(academicUnit: AcademicUnit){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == academicUnit.id){
        this.results.splice(i, 1);
      }
    }

    this.modalDelete.dismiss();
  }

  //Update
  showUpdate(academicUnit: AcademicUnit){
    this.academicUnitUpdate = academicUnit;
    this.modalUpdate.open();
  }

  onUpdated(academicUnit: AcademicUnit){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == academicUnit.id){
        this.results[i] = academicUnit;
        break;
      }
    }

    this.modalUpdate.dismiss();
  }

  updateAcademicUnits() {
    this.progressUpdate.start();

    this.service.updateAcademicUnits()
      .subscribe(
        (data: any) => {
          this.progressUpdate.onSuccess();
          this.list();
        },
        error => {
          this.progressUpdate.onFailure(error);
        }
      );
  }
}
