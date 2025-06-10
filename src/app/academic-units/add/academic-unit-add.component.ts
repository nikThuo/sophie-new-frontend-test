import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../util/progress";
import {AcademicUnit} from "../../data/model";
import {AcademicUnitService} from "../academic-unit.service";

@Component({
  //moduleId: module.id,
  selector: 'academic-unit-add',
  templateUrl: 'academic-unit-add.component.html'
})

@Injectable()
export class AcademicUnitAddComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onAdded: EventEmitter<AcademicUnit> = new EventEmitter<AcademicUnit>();
  @Output() onCloseRequested: EventEmitter<any> = new EventEmitter<any>();

  addMore: boolean = false;

  //Types
  types = [
    {name: 'Department', value: 'department'},
    {name: 'Institute', value: 'institute'},
    {name: 'Faculty', value: 'faculty'},
    {name: 'School', value: 'school'},
    {name: 'College', value: 'college'},
    {name: 'University', value: 'university'},
  ];

  parentAcademicUnitId = 0;
  parentAcademicUnit: AcademicUnit;

  constructor(private service: AcademicUnitService, private fb: FormBuilder) {
    this.createForm();
  }

  @Input()
  set academicUnit(academicUnit: AcademicUnit) {
    this.parentAcademicUnit = academicUnit;
    if(academicUnit != null){
      this.parentAcademicUnitId = academicUnit.id;
      //Update the types that can be accepted
      let newTypes = [];
      for(let i=0; i < this.types.length; ++i){
        let type = this.types[i];
        if(type.value == academicUnit.type){
          break;
        }
        else {
          newTypes.push(type);
        }
      }

      this.types = newTypes;
    }
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      title: ['', [Validators.required]],
      shortForm: [''],
      type: ['', [Validators.required]],
      email: ['']
    });
  }

  public add() {
    this.progress.start();

    let params = {
      'parentAcademicUnitId': this.parentAcademicUnitId,
      'title': this.form.get('title').value,
      'shortForm': this.form.get('shortForm').value,
      'type': this.form.get('type').value,
      'email': this.form.get('email').value,
    };

    this.service.add(params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess("Record added successfully");

    let academicUnit = new AcademicUnit();
    academicUnit.parseFromJSON(data);
    this.onAdded.emit(academicUnit);

    if(!this.addMore){
      this.onCloseRequested.emit();
    }

    this.form.get('title').patchValue('');
    this.form.get('shortForm').patchValue('');
    this.form.get('email').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
