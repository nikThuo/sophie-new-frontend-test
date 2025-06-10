import {Component, OnInit, ViewChild} from "@angular/core";
import {ResearchType} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {ResearchTypeService} from "../research-type.service";
import {AuthService} from "../../../auth/auth.service";
import {BsModalComponent} from "ng2-bs3-modal";

@Component({
  //moduleId: module.id,
  templateUrl: 'research-type-list.component.html'
})

export class ResearchTypeListComponent implements OnInit {

  results: ResearchType[] = [];
  progress: Progress = new Progress();
  user: any;
  canEdit: boolean = false;

  //Delete
  @ViewChild('modalArchive')
  modalArchive: BsModalComponent;

  researchTypeArchive: ResearchType;

  constructor(private service: ResearchTypeService, private authService: AuthService) {
    this.user = this.authService.getUser();
    this.canEdit = this.user.role == "admin" || this.user.role == "super_admin";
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
            let result = new ResearchType();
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

  //Archive
  showArchive(researchType: ResearchType){
    this.researchTypeArchive = researchType;
    this.modalArchive.open();
  }

  onArchived(researchType: ResearchType){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == researchType.id){
        this.results.splice(i, 1);
      }
    }

    this.modalArchive.dismiss();
  }
}
