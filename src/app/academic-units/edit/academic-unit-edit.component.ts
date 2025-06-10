import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../util/progress";
import {AcademicUnit} from "../../data/model";
import {AcademicUnitService} from "../academic-unit.service";

@Component({
  //moduleId: module.id,
  selector: 'academic-unit-edit',
  templateUrl: 'academic-unit-edit.component.html'
})

@Injectable()
export class AcademicUnitEditComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onUpdated: EventEmitter<AcademicUnit> = new EventEmitter<AcademicUnit>();

  _academicUnit: AcademicUnit;
  parentAcademicUnitId = 0;

  constructor(private service: AcademicUnitService, private fb: FormBuilder) {
    this.createForm();
  }

  @Input()
  set academicUnit(academicUnit: AcademicUnit){
    this._academicUnit = academicUnit;
    if(this._academicUnit != null){
      this.form.get('title').patchValue(academicUnit.title);
      this.form.get('shortForm').patchValue(academicUnit.shortForm);
      this.form.get('type').patchValue(academicUnit.type);

      if(this._academicUnit.parentAcademicUnitId != null){
        this.parentAcademicUnitId = this._academicUnit.parentAcademicUnitId;
      }
    }
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      title: ['', [Validators.required]],
      shortForm: [''],
      type: ['', [Validators.required]]
    });
  }

  public update() {
    this.progress.start();

    let params = {
      'parentAcademicUnitId': this.parentAcademicUnitId,
      'title': this.form.get('title').value,
      'shortForm': this.form.get('shortForm').value,
      'type': this._academicUnit.type,
      'description': this._academicUnit.description
    };

    this.service.update(this._academicUnit.id, params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess();

    let academicUnit = new AcademicUnit();
    academicUnit.parseFromJSON(data);
    this.onUpdated.emit(academicUnit);

    this.form.get('title').patchValue('');
    this.form.get('shortForm').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
