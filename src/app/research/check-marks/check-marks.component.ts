import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {CheckMark, UserCheckMark} from "../../data/model";
import {Progress} from "../../util/progress";
import {ResearchService} from "../research.service";

@Component({
  //moduleId: module.id,
  selector: 'check-marks',
  templateUrl: 'check-marks.component.html'
})

@Injectable()
export class CheckMarksComponent {

  _userId: number;
  _researchId: number;
  _checkMarks: CheckMark[];
  _enabled: boolean = false;

  @Output() onUpdated: EventEmitter<UserCheckMark[]> = new EventEmitter<UserCheckMark[]>();

  updateProgress: Progress = new Progress();

  userCheckMarks: UserCheckMark[];

  constructor(private researchService: ResearchService) {
  }

  @Input()
  set userId(userId: number){
    this._userId = userId;
  }

  @Input()
  set researchId(researchId: number){
    this._researchId = researchId;
  }

  @Input()
  set enabled(enabled: boolean){
    this._enabled = enabled;
  }

  @Input()
  set checkMarks(checkMarks: CheckMark[]){
    this._checkMarks = checkMarks;

    //Populate user check marks
    this.userCheckMarks = [];
    for(let i = 0; i < checkMarks.length; ++i){
      let checkMark = checkMarks[i];
      if(checkMark.userCheckMark != null){
        this.userCheckMarks.push(checkMark.userCheckMark);
      }
      else {
        let userCheckMark = new UserCheckMark();
        userCheckMark.checkMarkId = checkMark.id;
        userCheckMark.userId = this._userId;
        userCheckMark.researchId = this._researchId;
        userCheckMark.checked = false;
        userCheckMark.input = null;

        this.userCheckMarks.push(userCheckMark);
      }
    }
  }

  update() {
    this.updateProgress.start();
    console.log(this.userCheckMarks);
    this.researchService.updateCheckMarks(this.userCheckMarks)
      .subscribe(
        (data: any) => {
          this.updateProgress.onSuccess('Check marks successfully updated!');
          this.onUpdated.emit(this.userCheckMarks);
        },
        error => {
          this.updateProgress.onFailure(error);
        }
      );
  }
}

