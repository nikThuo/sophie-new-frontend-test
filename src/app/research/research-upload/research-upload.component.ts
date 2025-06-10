import {Component, Injectable, Input, ViewChild, NgZone, Output, EventEmitter} from "@angular/core";
import {ResearchStageUpload, StudentUpload} from "../../data/model";
import {BsModalComponent} from "ng2-bs3-modal";
import {FileUploadService} from "./file-upload.service";
import {AppService} from "../../shared/app/app.service";
import {Progress} from "../../util/progress";
import {ErrorService} from "../../shared/app/error.service";
import {ResearchService} from "../research.service";
import {UploadCommentsComponent} from "../upload-comments/upload-comments.component";

@Component({
  //moduleId: module.id,
  selector: 'research-upload',
  templateUrl: 'research-upload.component.html',
  styleUrls: ['research-upload.component.css'],
  providers: [FileUploadService]
})

@Injectable()
export class ResearchUploadComponent {

  private _researchStageUpload: ResearchStageUpload;
  private studentUpload: StudentUpload;
  private _studentId;

  //File upload
  private file: File = null;
  private progress: number = 0;
  private url: string = AppService.API_ENDPOINT() + "/research/{researchId}/student-uploads/{researchStageUploadId}/students/{studentId}";
  private maxFileSize: number = 50000000;
  private fileSize: string = null;
  private uploadingProgress: Progress = new Progress();

  //Info
  @ViewChild('modalInfo')
  modalInfo: BsModalComponent;

  private info: string;

  //Comments
  @ViewChild('modalComments')
  modalComments: BsModalComponent;

  @ViewChild('uploadComments')
  uploadComments: UploadCommentsComponent;

  //For upload update
  @Output() onStudentUploadUpdated: EventEmitter<StudentUpload> = new EventEmitter<StudentUpload>();

  //permission info
  _isSupervisor: boolean = false;

  //Status
  _researchId: any;
  progressStatus: Progress = new Progress();

  //Input enabled
  private inputEnabled: boolean = false;

  constructor(private fileUploadService: FileUploadService, private ngZone: NgZone, private appService: AppService,
              private researchService: ResearchService) {
    //Subscribe for progress updates
    this.fileUploadService.getObserver()
      .subscribe(progress => {
        this.progress = progress;
      });
  }

  @Input()
  set researchStageUpload(researchStageUpload: ResearchStageUpload) {
    this._researchStageUpload = researchStageUpload;
    this.studentUpload = researchStageUpload.studentUpload;
    if (this.studentUpload != null) {
      this.fileSize = this.appService.humanFileSize(this.studentUpload.upload.size);
    }
  }

  @Input()
  set studentId(studentId: number) {
    this._studentId = studentId;
  }

  @Input()
  set isSupervisor(isSupervisor: boolean) {
    this._isSupervisor = isSupervisor;
  }

  @Input()
  set researchId(researchId: number) {
    this._researchId = researchId;
  }

  @Input()
  set enabled(enabled: boolean) {
    this.inputEnabled = enabled;
  }

  showModalInfo(info: string) {
    this.info = info;
    this.modalInfo.open();
  }

  uploadFile() {
    this.uploadingProgress.start();

    let url = this.url.replace("{researchStageUploadId}", this._researchStageUpload.id + "");
    url = url.replace("{studentId}", this._studentId);
    url = url.replace("{researchId}", this._researchId);

    this.ngZone.run(() => {
      this.fileUploadService.upload(url, this.file, null).then(
        (xhr: XMLHttpRequest) => {
          this.progress = 0;
          this.file = null;
          if (xhr.status == 201 || xhr.status == 200) {
            console.log(xhr.responseText);

            let json = JSON.parse(xhr.responseText);
            let studentUpload = new StudentUpload();
            studentUpload.parseFromJSON(json);
            this.onStudentUploadUpdated.emit(studentUpload);
            this._researchStageUpload.studentUpload = studentUpload;
            this.studentUpload = studentUpload;

            this.uploadingProgress.onSuccess();
          }
          else {
            let error = {
              status: xhr.status,
              _body: xhr.responseText
            };

            let errorMessage = ErrorService.getErrorMessage(error);
            this.removeFile();
            this.uploadingProgress.onFailure(errorMessage);
          }
        }
      );
    });
  }

  /**
   * Remove already selected attachment
   */
  private removeFile() {
    this.file = null;
    this.progress = 0;
    this.fileSize = null;
  }

  /**
   * Select a file
   * @param $event
   */
  selectFile($event: any): void {
    this.removeFile();
    this.uploadingProgress = new Progress();

    var inputValue = $event.target;
    if (null == inputValue || null == inputValue.files[0]) {
      this.removeFile();
      this.uploadingProgress.onFailure("Sorry, unable to attach file. Please try again.");
      return;
    } else {
      this.file = inputValue.files[0];

      if (this.file.size > this.maxFileSize) {
        this.uploadingProgress.onFailure("Sorry, file size limit: 50MB");
        this.removeFile();
      }
      else {
        this.progress = 0;
        this.fileSize = this.appService.humanFileSize(this.file.size);
        console.debug("Input File name: " + this.file.name + " type:" + this.file.size + " size:" + this.file.size);
        this.uploadFile();
      }
    }
  }

  updateStatus(status) {
    this.progressStatus.start();

    let params = {
      status: status,
      researchId: this._researchId
    };

    this.researchService.updateStudentUploadStatus(this.studentUpload.id, params)
      .subscribe(
        (data: any) => {
          let studentUpload = new StudentUpload();
          studentUpload.parseFromJSON(data);
          studentUpload.upload = this.studentUpload.upload;
          this.onStudentUploadUpdated.emit(studentUpload);
          this._researchStageUpload.studentUpload = studentUpload;
          this.studentUpload = studentUpload;

          this.progressStatus.onSuccess();
        },
        error => {
          this.progressStatus.onFailure(error);
        }
      );
  }

  /**
   * Show the comments menu
   */
  showComments() {
    this.modalComments.open();
    this.uploadComments.list();
  }

  onCommentCountUpdated(count: number) {
    this.studentUpload.commentCount = count;
    this._researchStageUpload.studentUpload = this.studentUpload;

    this.onStudentUploadUpdated.emit(this.studentUpload);
  }

  /**
   * Download file
   */
  private downloadFile() {
    let url = AppService.API_ENDPOINT() + "/uploads/" + this.studentUpload.upload.id;
    var win = window.open(url, '_blank');
    win.focus();
  }
}
