import {Component, OnInit, ViewChild} from "@angular/core";
import {Degree} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {DegreeService} from "../degree.service";
import {BsModalComponent} from "ng2-bs3-modal";
import {AuthService} from "../../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'degrees-list.component.html'
})

export class DegreesListComponent implements OnInit {

  results: Degree[] = [];
  progress: Progress = new Progress();

  //add
  @ViewChild('modalAdd')
  modalAdd: BsModalComponent;

  //Delete
  @ViewChild('modalDelete')
  modalDelete: BsModalComponent;

  degreeDelete: Degree;

  //Update
  @ViewChild('modalUpdate')
  modalUpdate: BsModalComponent;

  degreeUpdate: Degree;

  canEdit: boolean = false;

  constructor(private service: DegreeService, private authService: AuthService) {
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
            let result = new Degree();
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

  //Add
  showAdd(){
    this.modalAdd.open();
  }

  onAdded(degree: Degree){
    this.results.unshift(degree);
  }

  onCloseAddRequested(){
    this.modalAdd.dismiss();
  }

  //Delete
  showDelete(degree: Degree){
    this.degreeDelete = degree;
    this.modalDelete.open();
  }

  onDeleted(degree: Degree){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == degree.id){
        this.results.splice(i, 1);
      }
    }

    this.modalDelete.dismiss();
  }

  //Update
  showUpdate(degree: Degree){
    this.degreeUpdate = degree;
    this.modalUpdate.open();
  }

  onUpdated(degree: Degree){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == degree.id){
        this.results[i] = degree;
        break;
      }
    }

    this.modalUpdate.dismiss();
  }
}
