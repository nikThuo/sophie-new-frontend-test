import {Component, OnInit, ViewChild} from "@angular/core";
import {AcademicUnit} from "../../data/model";
import {Progress} from "../../util/progress";
import {AcademicUnitService} from "../academic-unit.service";
import {ActivatedRoute, Params} from "@angular/router";
import {BsModalComponent} from "ng2-bs3-modal";
import {AuthService} from "../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'children-academic-unit-list.component.html'
})

export class ChildrenAcademicUnitListComponent implements OnInit {

  parentAcademicUnitId = 0;
  parentAcademicUnit: AcademicUnit;
  results: AcademicUnit[] = [];
  progress: Progress = new Progress();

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
    this.parentAcademicUnit = service.getAcademicUnit();

    let user = this.authService.getUser();
    this.canEdit = user.role == "admin" || user.role == "super_admin";
  }

  ngOnInit() {
    this.route.parent.params.forEach((params: Params) => {
      if(params['academicUnitId']){
        this.parentAcademicUnitId = params['academicUnitId'];
      }
      this.list();
    });
  }

  list() {
    this.progress.start();

    this.service.list(this.parentAcademicUnitId)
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
}
