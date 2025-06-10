import {Component, OnInit, ViewChild} from "@angular/core";
import {BsModalComponent} from "ng2-bs3-modal";
import {Research} from "../../data/model";
import {Progress} from "../../util/progress";
import {ResearchService} from "../research.service";
import {AuthService} from "../../auth/auth.service";
import {Router} from "@angular/router";

@Component({
  //moduleId: module.id,
  templateUrl: 'research-list.component.html'
})

export class ResearchListComponent implements OnInit {

  results: Research[] = [];
  progress: Progress = new Progress();

  //add
  @ViewChild('modalAdd')
  modalAdd: BsModalComponent;

  //Delete
  @ViewChild('modalDelete')
  modalDelete: BsModalComponent;

  researchDelete: Research;

  private studentId = null;

  constructor(private service: ResearchService, private authService: AuthService, private router: Router) {
    let user = this.authService.getUser();
    if(user.student){
     this.studentId = user.student.id;
    }
  }

  ngOnInit() {
    this.list();
  }

  list() {
    if(this.studentId == null){
      this.navigateTo();
      return;
    }

    this.progress.start();

    this.service.list(this.studentId)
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

  navigateTo(){
    if(this.authService.isLoggedIn()){
      let user = this.authService.getUser();
      if(user.student == null && user.supervisor != null){
        this.router.navigate(['/research/supervising']);
      }
      else {
        this.router.navigate(['/research/research-types']);
      }
    }
  }

  //Add
  showAdd(){
    this.modalAdd.open();
  }

  onAdded(research: Research){
    this.results.unshift(research);
    this.modalAdd.dismiss();
  }

  //Delete
  showDelete(research: Research){
    this.researchDelete = research;
    this.modalDelete.open();
  }

  onDeleted(research: Research){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == research.id){
        this.results.splice(i, 1);
      }
    }

    this.modalDelete.dismiss();
  }
}
