import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {AcademicUnitHead, AcademicUnit} from "../../../data/model";
import {AcademicUnitHeadService} from "../academic-unit-head.service";
import {AcademicUnitService} from "../../academic-unit.service";

@Component({
  //moduleId: module.id,
  selector: 'academic-unit-head-add',
  templateUrl: 'academic-unit-head-add.component.html'
})

@Injectable()
export class AcademicUnitHeadAddComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onAdded: EventEmitter<AcademicUnitHead> = new EventEmitter<AcademicUnitHead>();
  @Output() onCloseRequested: EventEmitter<any> = new EventEmitter<any>();

  addMore: boolean = false;
  academicUnit: AcademicUnit;

  constructor(private service: AcademicUnitHeadService, private academicUnitService: AcademicUnitService, private fb: FormBuilder) {
    this.createForm();
    this.academicUnit = this.academicUnitService.getAcademicUnit();
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      userId: ['', [Validators.required]],
      title: ['', [Validators.required]]
    });
  }

  public add() {
    this.progress.start();

    let params = {
      'userId': this.form.get('userId').value,
      'academicUnitId': this.academicUnit.id,
      'title': this.form.get('title').value,
    };

    this.service.add(params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess("Record added successfully");

    let academicUnitHead = new AcademicUnitHead();
    academicUnitHead.parseFromJSON(data);
    this.onAdded.emit(academicUnitHead);

    if(!this.addMore){
      this.onCloseRequested.emit();
    }

    this.form.get('title').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }

  onUserSelected(user: any){
    this.form.get('userId').patchValue(user.id);
  }

  onUserDeSelected(data: any){
    this.form.get('userId').patchValue('');
  }
}
