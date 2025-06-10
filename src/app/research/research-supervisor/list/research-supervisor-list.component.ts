import {Component, Input, ViewChild, Output, EventEmitter} from "@angular/core";
import {ResearchSupervisor, Research} from "../../../data/model";
import {ResearchSupervisorService} from "../research-supervisor.service";
import {BsModalComponent} from "ng2-bs3-modal";
import {AuthService} from "../../../auth/auth.service";

@Component({
  //moduleId: module.id,
  selector: 'research-supervisors',
  templateUrl: 'research-supervisor-list.component.html',
  styleUrls: ['research-supervisor-list.component.css']
})

export class ResearchSupervisorListComponent {

  _research: Research;
  results: ResearchSupervisor[] = [];
  isResearchStudent: boolean = false;

  //add
  @ViewChild('modalAdd')
  modalAdd: BsModalComponent;

  //Delete
  @ViewChild('modalDelete')
  modalDelete: BsModalComponent;

  researchSupervisorDelete: ResearchSupervisor;

  @Output() onSupervisorListUpdated: EventEmitter<ResearchSupervisor[]> = new EventEmitter<ResearchSupervisor[]>();

  constructor(private service: ResearchSupervisorService, private authService: AuthService) {
  }

  @Input()
  set research(research: Research){
    this._research = research;
    this.results = research.researchSupervisors;

    let user = this.authService.getUser();
    if(user.student && user.student.id == research.studentId){
      this.isResearchStudent = true;
    }
  }

  //Add
  showAdd(){
    this.modalAdd.open();
  }

  onAdded(researchSupervisor: ResearchSupervisor){
    this.results.unshift(researchSupervisor);
    this.modalAdd.dismiss();
    this.onSupervisorListUpdated.emit(this.results);
  }

  //Delete
  showDelete(researchSupervisor: ResearchSupervisor){
    this.researchSupervisorDelete = researchSupervisor;
    this.modalDelete.open();
  }

  onDeleted(researchSupervisor: ResearchSupervisor){
    for(let i=0; i < this.results.length; ++i){
      let item = this.results[i];
      if(item.id == researchSupervisor.id){
        this.results.splice(i, 1);
      }
    }

    this.modalDelete.dismiss();
    this.onSupervisorListUpdated.emit(this.results);
  }
}
