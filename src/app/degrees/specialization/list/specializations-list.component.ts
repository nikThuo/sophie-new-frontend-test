import {Component, OnInit, ViewChild} from "@angular/core";
import {Specialization} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {SpecializationService} from "../specialization.service";
import {BsModalComponent} from "ng2-bs3-modal";
import {AuthService} from "../../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'specializations-list.component.html'
})

export class SpecializationsListComponent implements OnInit {

  results: Specialization[] = [];
  progress: Progress = new Progress();

  //add
  @ViewChild('modalAdd')
  modalAdd: BsModalComponent;

  //Delete
  @ViewChild('modalDelete')
  modalDelete: BsModalComponent;

  specializationDelete: Specialization;

  //Update
  @ViewChild('modalUpdate')
  modalUpdate: BsModalComponent;

  specializationUpdate: Specialization;

  canEdit: boolean = false;

  constructor(private service: SpecializationService, private authService: AuthService) {
    let user = this.authService.getUser();
    this.canEdit = user.role == "admin" || user.role == "super_admin";
  }

  ngOnInit() {
    this.list();
  }

  list() {
    this.progress.start();

    this.service.list()
      .subscribe(
        (data: any) => {

          //Populate users
          for(let i = 0; i < data.length; ++i){
            let result = new Specialization();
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

  onAdded(specialization: Specialization){
    this.results.unshift(specialization);
  }

  onCloseAddRequested(){
    this.modalAdd.dismiss();
  }

  //Delete
  showDelete(specialization: Specialization){
    this.specializationDelete = specialization;
    this.modalDelete.open();
  }

  onDeleted(specialization: Specialization){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == specialization.id){
        this.results.splice(i, 1);
      }
    }

    this.modalDelete.dismiss();
  }

  //Update
  showUpdate(specialization: Specialization){
    this.specializationUpdate = specialization;
    this.modalUpdate.open();
  }

  onUpdated(specialization: Specialization){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == specialization.id){
        this.results[i] = specialization;
        break;
      }
    }

    this.specializationUpdate = null;
    this.modalUpdate.dismiss();
  }
}
