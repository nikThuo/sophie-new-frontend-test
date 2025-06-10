import {Component, OnInit, ViewChild} from "@angular/core";
import {AcademicUnitHead} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {AcademicUnitHeadService} from "../academic-unit-head.service";
import {Params, ActivatedRoute} from "@angular/router";
import {UserViewComponent} from "../../../admin/users/view/user-view.component";
import {BsModalComponent} from "ng2-bs3-modal";
import {AuthService} from "../../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'academic-unit-head-list.component.html'
})

export class AcademicUnitHeadListComponent implements OnInit {

  academicUnitId = 0;
  results: AcademicUnitHead[] = [];
  progress: Progress = new Progress();

  @ViewChild('modalProfile')
  modalProfile: BsModalComponent;

  @ViewChild('userView')
  userViewComponent: UserViewComponent;

  //add
  @ViewChild('modalAdd')
  modalAdd: BsModalComponent;

  //Delete
  @ViewChild('modalDelete')
  modalDelete: BsModalComponent;

  academicUnitHeadDelete: AcademicUnitHead;

  canEdit: boolean = false;

  constructor(private service: AcademicUnitHeadService, private route: ActivatedRoute, private authService: AuthService) {
    let user = this.authService.getUser();
    this.canEdit = user.role == "admin" || user.role == "super_admin";
  }

  ngOnInit() {
    this.route.parent.params.forEach((params: Params) => {
      this.academicUnitId = params['academicUnitId'];
      this.list();
    });
  }

  list() {
    this.progress.start();

    this.service.list(this.academicUnitId)
      .subscribe(
        (data: any) => {

          //Populate results
          for(let i = 0; i < data.length; ++i){
            let result = new AcademicUnitHead();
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

  showProfile(id) {
    this.modalProfile.open();
    this.userViewComponent.get(id);
  }

  //Add
  showAdd(){
    this.modalAdd.open();
  }

  onAdded(academicUnitHead: AcademicUnitHead){
    this.results.unshift(academicUnitHead);
  }

  onCloseAddRequested(){
    this.modalAdd.dismiss();
  }

  //Delete
  showDelete(academicUnitHead: AcademicUnitHead){
    this.academicUnitHeadDelete = academicUnitHead;
    this.modalDelete.open();
  }

  onDeleted(academicUnitHead: AcademicUnitHead){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == academicUnitHead.id){
        this.results.splice(i, 1);
      }
    }

    this.modalDelete.dismiss();
  }

  /**
   * When user dialog is requested to be closed
   * @param data
   */
  onCloseProfileRequested(data:any){
    this.modalProfile.dismiss();
  }
}
