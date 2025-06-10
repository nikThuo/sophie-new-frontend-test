import {Component, OnInit, ViewChild} from "@angular/core";
import {ActivatedRoute, Params} from "@angular/router";
import {
  Research,
  User,
  ResearchType,
  ResearchStage,
  ResearchSupervisor,
  ResearchTypeCheckMark,
  ResearchStageUpload,
  ResearchStageCheckMark
} from "../../data/model";
import {Progress} from "../../util/progress";
import {ResearchService} from "../research.service";
import {BsModalComponent} from "ng2-bs3-modal";


@Component({
  //moduleId: module.id,
  templateUrl: 'research-get.component.html',
  styleUrls: ['research-get.component.css']
})

export class ResearchGetComponent implements OnInit {

  researchId: number;
  research: Research;
  user: User;
  researchType: ResearchType;
  researchStages: ResearchStage[] = [];
  leftPaneStages = [];

  selectedStage: ResearchStage;
  currentTabIndex: number = 0; //Current tab index
  currentStageIndex: number = 0; //Actual current stage index

  progress: Progress = new Progress();

  //Progress
  currentProgress: number = 0;
  currentStageCompleted: boolean = false;

  //Next
  nextProgress: Progress = new Progress();

  @ViewChild('modalNextError')
  modalNextError: BsModalComponent;

  constructor(private service: ResearchService, private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.route.params.forEach((params: Params) => {
      this.researchId = params['researchId'];
      this.get();
    });
  }

  /**
   * Load the research
   */
  get() {
    this.progress.start();

    this.service.get(this.researchId)
      .subscribe(
        (data: any) => {
          this.research = new Research();
          this.research.parseFromJSON(data);
          this.user = this.research.user;
          this.researchType = this.research.researchType;
          this.researchStages = this.researchType.researchStages;
          this.initResearch();
          this.progress.onSuccess();
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }

  /**
   * Initialize the research components
   */
  initResearch() {
    this.updateProgress(this.research.progress);
    this.initStages();
    this.updateCurrentStageIndex();
    this.checkCurrentStageCompleted();
  }

  /**
   * Update project progress circle
   * @param progress
   */
  updateProgress(progress) {
    if (progress == null || progress == "") {
      progress = 0;
    }

    this.currentProgress = progress;
  }

  initStages() {
    let totalTime = 0;

    for (let i = 0; i < this.researchStages.length; ++i) {
      let researchStage = this.researchStages[i];
      totalTime += researchStage.timeLimit;

      this.leftPaneStages.push({
        id: researchStage.id,
        title: researchStage.title,
        time: researchStage.timeLimit
      });
    }


    //Add overview stage
    this.leftPaneStages.unshift({
      id: 0,
      title: 'Overview',
      time: totalTime
    });
  }

  setCurrentStage(index) {
    this.currentTabIndex = index;

    if (this.currentTabIndex > 0) {
      this.selectedStage = this.researchStages[this.currentTabIndex-1];
    }
  }

  /**
   * Go to the next stage in the research
   */
  next() {
    this.nextProgress.start();

    this.service.next(this.researchId)
      .subscribe(
        (data: any) => {
          this.research.dateStart = data.dateStart;
          this.research.progress = data.progress;
          this.research.currentStageId = data.currentStageId;
          this.updateCurrentStageIndex();
          this.updateProgress(this.research.progress);
          this.checkCurrentStageCompleted();
          this.nextProgress.onSuccess();
        },
        error => {
          this.nextProgress.onFailure(error);
          this.modalNextError.open();
        }
      );
  }

  /**
   * Update the index of the current stage
   */
  updateCurrentStageIndex() {
    if (this.research.currentStageId == 0) {
      this.currentTabIndex = 0;
    }
    else {
      for (let i = 0; i < this.researchStages.length; ++i) {
        if (this.researchStages[i].id == this.research.currentStageId) {
          this.currentStageIndex = i;
          this.currentTabIndex = this.currentStageIndex + 1;
          break;
        }
      }
    }

    this.setCurrentStage(this.currentTabIndex);
  }

  /**
   * On supervisors updated
   * @param researchSupervisors
   */
  onSupervisorsUpdated(researchSupervisors: ResearchSupervisor[]) {
    this.research.researchSupervisors = researchSupervisors;
    this.checkCurrentStageCompleted();
  }

  /**
   * On Research type check marks updated
   * @param researchTypeCheckMarks
   */
  onResearchTypeCheckMarksUpdated(researchTypeCheckMarks: ResearchTypeCheckMark[]) {
    this.research.researchType.researchTypeCheckMarks = researchTypeCheckMarks;
    this.checkCurrentStageCompleted();
  }

  /**
   * On Research stage upload updated
   * @param data
   */
  onResearchStageUploadsUpdated(data: any) {
    let researchStageId = data.researchStageId;
    let researchStageUploads: ResearchStageUpload[] = data.researchStageUploads;
    for (let i = 0; i < this.research.researchType.researchStages.length; ++i) {
      if (researchStageId == this.research.researchType.researchStages[i].id) {
        this.research.researchType.researchStages[i].researchStageUploads = researchStageUploads;
      }
    }

    this.checkCurrentStageCompleted();
  }

  /**
   * On Research stage check marks updated
   * @param data
   */
  onResearchStageCheckMarksUpdated(data: any) {
    let researchStageId = data.researchStageId;
    let researchStageCheckMarks: ResearchStageCheckMark[] = data.researchStageCheckMarks;
    for (let i = 0; i < this.research.researchType.researchStages.length; ++i) {
      if (researchStageId == this.research.researchType.researchStages[i].id) {
        this.research.researchType.researchStages[i].researchStageCheckMarks = researchStageCheckMarks;
      }
    }

    this.checkCurrentStageCompleted();
  }

  /**
   * Check if the next stage has been enabled
   */
  checkCurrentStageCompleted() {
    let stageDone = false;

    //Overview
    if (this.research.currentStageId == 0) {

      //Supervisors
      let supervisorsOk = this.research.researchSupervisors.length > 0;

      //Research stage check marks
      let checkMarksOk = true;
      let checkMarks = this.researchType.researchTypeCheckMarks;
      for (let i = 0; i < checkMarks.length; ++i) {
        let checkMark = checkMarks[i].checkmark;
        checkMarksOk = (checkMark.userCheckMark != null) && (checkMark.userCheckMark.checked == true);
        if(checkMarksOk){
          //Check input
          if(checkMark.hasInput && (checkMark.userCheckMark.input == null || checkMark.userCheckMark.input == "")){
            checkMarksOk = false;
          }
        }

        if (!checkMarksOk) {
          break;
        }
      }

      stageDone = supervisorsOk && checkMarksOk;
    }
    else {

      //Research stage
      let researchStage = this.research.researchType.researchStages[this.currentStageIndex];

      //Research stage check marks
      let checkMarksOk = true;
      let checkMarks = researchStage.researchStageCheckMarks;
      for (let i = 0; i < checkMarks.length; ++i) {
        let checkMark = checkMarks[i].checkmark;
        checkMarksOk = (checkMark.userCheckMark != null) && (checkMark.userCheckMark.checked == true);
        if(checkMarksOk){
          //Check input
          if(checkMark.hasInput && (checkMark.userCheckMark.input == null || checkMark.userCheckMark.input == "")){
            checkMarksOk = false;
          }
        }
        if (!checkMarksOk) {
          break;
        }
      }

      //Uploads
      let uploadsOk = true;
      for (let i = 0; i < researchStage.researchStageUploads.length; ++i) {
        let researchStageUpload = researchStage.researchStageUploads[i];
        if (!researchStageUpload.studentUpload) {
          uploadsOk = false;
          break;
        }
        else {
          let studentUpload = researchStageUpload.studentUpload;
          uploadsOk = studentUpload.status == "approved";
          if (!uploadsOk) {
            break;
          }
        }
      }

      stageDone = checkMarksOk && uploadsOk;
    }

    this.currentStageCompleted = stageDone;
  }
}
