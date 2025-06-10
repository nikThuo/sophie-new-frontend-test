import {Component, Input, Output, EventEmitter} from "@angular/core";
import {UploadCommentService} from "./upload-comment.service";
import {FormGroup, AbstractControl, FormBuilder, Validators} from "@angular/forms";
import {Progress} from "../../util/progress";
import {UploadComment} from "../../data/model";

declare var $: any;

@Component({
  selector: 'upload-comments',
  templateUrl: 'upload-comments.component.html',
  styleUrls: ['upload-comments.component.css'],
  providers: [UploadCommentService],
})

export class UploadCommentsComponent{

  private _researchId: number;
  private _studentUploadId: number;
  private uploadComments: UploadComment[] = [];

  //Comment form
  private form: FormGroup;
  private content: AbstractControl;

  //Add
  progressAdd: Progress = new Progress();

  //Load
  progressList: Progress = new Progress();

  //Delete
  deleteUploadCommentId = 0;
  progressDelete: Progress = new Progress();

  @Output() onCommentCountUpdate: EventEmitter<number> = new EventEmitter<number>();

  constructor(private service: UploadCommentService, private fb: FormBuilder) {
    this.createForm();
  }

  createForm(){
    this.form = this.fb.group({
      'content': ['', Validators.compose([Validators.required, Validators.minLength(1), Validators.maxLength(1000)])],
    });

    this.content = this.form.controls['content'];
  }

  /**
   * Set studentUploadId
   */
  @Input()
  set studentUploadId(studentUploadId) {
    this._studentUploadId = studentUploadId;
  }

  /**
   * Set research id
   */
  @Input()
  set researchId(researchId) {
    this._researchId = researchId;
  }

  public list(){
    this.uploadComments = [];
    this.progressList.start();

    this.service.list(this._studentUploadId)
      .subscribe(
        (data: any) => {

          //Populate records
          for(let i = 0; i < data.length; ++i){
            let uploadComment = new UploadComment();
            uploadComment.parseFromJSON(data[i]);
            this.uploadComments.push(uploadComment);
          }

          this.progressList.onSuccess();
          this.scrollToBottom();

          this.onCommentCountUpdate.emit(this.uploadComments.length);
        },
        error => {
          this.progressList.onFailure(error);
        }
      );
  }

  add(){
    this.progressAdd.start();

    let params = {
      content: this.form.get('content').value
    };

    this.service.add(this._researchId, this._studentUploadId, params)
      .subscribe(
        (data: any) => {
          let uploadComment = new UploadComment();
          uploadComment.parseFromJSON(data);

          this.uploadComments.push(uploadComment);
          this.progressAdd.onSuccess();

          this.form.get('content').patchValue('');
          this.scrollToBottom();

          this.onCommentCountUpdate.emit(this.uploadComments.length);
        },
        error => {
          this.progressAdd.onFailure(error);
        }
      );
  }

  public deleteUploadComment(uploadComment: UploadComment, index: number){
    if(this.deleteUploadCommentId > 0){
      return;
    }

    this.progressDelete.start();
    this.deleteUploadCommentId = uploadComment.id;

    this.service.deleteUploadComment(uploadComment.id)
      .subscribe(
        (data: any) => {
          this.deleteUploadCommentId = 0;
          this.uploadComments.splice(index, 1);
          this.progressDelete.onSuccess();

          this.onCommentCountUpdate.emit(this.uploadComments.length);
        },
        error => {
          this.deleteUploadCommentId = 0;
          this.progressDelete.onFailure(error);
        }
      );
  }

  private scrollToBottom(){
    setTimeout(function () {
      var objDiv = document.getElementById("commentList");
      objDiv.scrollTop = objDiv.scrollHeight;
    }, 10);
  }
}
