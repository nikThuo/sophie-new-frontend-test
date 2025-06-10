import {Component, Injectable, OnInit, Input, ViewChild, EventEmitter, Output} from "@angular/core";
import {
  Research, ResearchType, CheckMark, UserCheckMark, ResearchStage, User,
  ResearchSupervisor, ResearchTypeCheckMark
} from "../../data/model";
import {ResearchSupervisorListComponent} from "../research-supervisor/list/research-supervisor-list.component";
import {AuthService} from "../../auth/auth.service";

@Component({
  //moduleId: module.id,
  selector: 'overview',
  templateUrl: 'overview.component.html',
  styleUrls: ['overview.component.css']
})

@Injectable()
export class OverviewComponent{


  private research: Research;
  private researchType: ResearchType;
  private researchStages: ResearchStage[];
  private stageDone: boolean = false;
  private _user: User;

  //Research check marks
  checkMarks: CheckMark[];
  checkMarksEnabled: boolean;

  @ViewChild('researchSupervisors')
  researchSupervisors: ResearchSupervisorListComponent;

  @Output() onSupervisorUpdated: EventEmitter<ResearchSupervisor[]> = new EventEmitter<ResearchSupervisor[]>();
  @Output() onResearchTypeCheckMarksUpdated: EventEmitter<ResearchTypeCheckMark[]> = new EventEmitter<ResearchTypeCheckMark[]>();

  constructor(private authService: AuthService) {
  }

  @Input()
  set currentResearch(research: Research) {
    this.research = research;
    this.researchType = research.researchType;
    this.researchStages = research.researchType.researchStages;
    this.initCheckMarks();

    //Enable/Disable check marks based on current stage
    let user = this.authService.getUser();
    if(this.research.currentStageId == 0 && (user.student && user.student.id == research.studentId)){
      this.checkMarksEnabled = true;
    }
  }

  @Input()
  set user(user: User) {
    this._user = user;
  }

  /**
   * Initialize the check marks for the current stage
   */
  initCheckMarks() {
    this.checkMarks = [];

    let checkMarks = [];
    checkMarks = this.researchType.researchTypeCheckMarks;

    for (let i = 0; i < checkMarks.length; ++i) {
      let checkMark = checkMarks[i];
      this.checkMarks.push(checkMark.checkmark);
    }
  }

  /**
   * Call when the supervisor list is updated
   */
  onSupervisorListUpdated(results: ResearchSupervisor[]) {
    this.onSupervisorUpdated.emit(results);
  }

  /**
   * Update check marks on user check marks updated
   * @param userCheckMarks
   */
  onCheckMarksUpdate(userCheckMarks: UserCheckMark[]) {
    for (let i = 0; i < userCheckMarks.length; ++i) {
      let userCheckMark = userCheckMarks[i];
      for (let j = 0; j < this.checkMarks.length; ++j) {
        let checkMark = this.checkMarks[j];
        if (checkMark.id == userCheckMark.checkMarkId) {
          this.checkMarks[j].userCheckMark = userCheckMark;
          this.researchType.researchTypeCheckMarks[j].checkmark = this.checkMarks[j];
          break;
        }
      }
    }

    this.onResearchTypeCheckMarksUpdated.emit(this.researchType.researchTypeCheckMarks);
  }
}
