import {Component, OnInit, ViewChild} from "@angular/core";
import {Resource} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {ResourceService} from "../resource.service";
import {BsModalComponent} from "ng2-bs3-modal";
import {AuthService} from "../../../auth/auth.service";

@Component({
  //moduleId: module.id,
  templateUrl: 'resource-list.component.html'
})

export class ResourceListComponent implements OnInit {

  results: Resource[] = [];
  progress: Progress = new Progress();

  //add
  @ViewChild('modalAdd')
  modalAdd: BsModalComponent;

  //Delete
  @ViewChild('modalDelete')
  modalDelete: BsModalComponent;

  deleteResource: Resource;

  //Update
  @ViewChild('modalUpdate')
  modalUpdate: BsModalComponent;

  resourceUpdate: Resource;

  canEdit: boolean = false;

  constructor(private service: ResourceService, private authService: AuthService) {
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

          //Populate records
          for(let i = 0; i < data.length; ++i){
            let result = new Resource();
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

  onAdded(resource: Resource){
    this.results.unshift(resource);
  }

  onCloseAddRequested(){
    this.modalAdd.dismiss();
  }

  //Delete
  showDelete(resource: Resource){
    this.deleteResource = resource;
    this.modalDelete.open();
  }

  onDeleted(resource: Resource){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == resource.id){
        this.results.splice(i, 1);
      }
    }

    this.modalDelete.dismiss();
  }

  //Update
  showUpdate(resource: Resource){
    this.resourceUpdate = resource;
    this.modalUpdate.open();
  }

  onUpdated(resource: Resource){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == resource.id){
        this.results[i] = resource;
        break;
      }
    }

    this.modalUpdate.dismiss();
  }
}
