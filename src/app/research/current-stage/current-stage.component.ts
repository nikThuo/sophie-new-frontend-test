import {Component, Injectable, Input, EventEmitter, Output} from "@angular/core";
import {ResearchStage, ResearchType, Research, CheckMark, UserCheckMark, StudentUpload, User} from "../../data/model";
import {AuthService} from "../../auth/auth.service";

@Component({
  //moduleId: module.id,
  selector: 'current-stage',
  templateUrl: 'current-stage.component.html',
  styleUrls: ['current-stage.component.css']
})

@Injectable()
export class CurrentStageComponent {

  private selectedStage: ResearchStage;
  private research: Research;
  private researchType: ResearchType;
  private _user: User;

  //Research stage check marks
  checkMarks: CheckMark[];
  inputEnabled: boolean = false;

  @Output() onResearchStageUploadsUpdated: EventEmitter<any> = new EventEmitter<any>();
  @Output() onResearchStageCheckMarksUpdated: EventEmitter<any> = new EventEmitter<any>();

  isResearchSupervisor: boolean = false;

  constructor(private authService: AuthService) {
  }

  @Input()
  set user(user: User) {
    this._user = user;
  }

  @Input()
  set currentResearch(research: Research) {
    this.research = research;
    this.researchType = research.researchType;
  }

  @Input()
  set currentStage(currentStage: ResearchStage) {
    this.inputEnabled = false;
    this.selectedStage = currentStage;
    this.initCheckMarks();

    //Disable enable check marks
    let user = this.authService.getUser();
    if (this.research != null && this.research.currentStageId == currentStage.id && this.research.progress < 100 &&
      (user.student && user.student.id == this.research.studentId)) {
      this.inputEnabled = true;
    }

    if (this.research != null) {
      let user = this.authService.getUser();
      if (user.supervisor) {
        let supervisors = this.research.researchSupervisors;
        for (let i = 0; i < supervisors.length; ++i) {
          let researchSupervisor = supervisors[i];
          if (researchSupervisor.supervisorId == user.supervisor.id) {
            this.isResearchSupervisor = true;
            break;
          }
        }
      }
    }
  }

  /**
   * Initialize the check marks for the current stage
   */
  initCheckMarks() {
    this.checkMarks = [];

    let checkMarks = [];
    checkMarks = this.selectedStage.researchStageCheckMarks;

    for (let i = 0; i < checkMarks.length; ++i) {
      let checkMark = checkMarks[i];
      this.checkMarks.push(checkMark.checkmark);
    }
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
          this.selectedStage.researchStageCheckMarks[j].checkmark = this.checkMarks[j];
          break;
        }
      }
    }

    this.onResearchStageCheckMarksUpdated.emit({
      researchStageId: this.selectedStage.id,
      researchStageCheckMarks: this.selectedStage.researchStageCheckMarks
    });
  }

  /**
   * Called when a student upload has been updated.
   * @param studentUpload
   */
  onStudentUploadUpdated(studentUpload: StudentUpload) {
    if (this.selectedStage != null) {
      for (let i = 0; i < this.selectedStage.researchStageUploads.length; ++i) {
        let researchStageUpload = this.selectedStage.researchStageUploads[i];
        if (researchStageUpload.studentUpload != null) {
          if (studentUpload.id == researchStageUpload.studentUpload.id) {
            researchStageUpload.studentUpload = studentUpload;
            this.selectedStage.researchStageUploads[i] = researchStageUpload;
            break;
          }
        }
      }
    }

    this.onResearchStageUploadsUpdated.emit({
      researchStageId: this.selectedStage.id,
      researchStageUploads: this.selectedStage.researchStageUploads
    });
  }
}
