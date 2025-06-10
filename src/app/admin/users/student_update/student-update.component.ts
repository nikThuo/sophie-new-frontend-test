import {Component, Injectable, Input, ViewChild} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Student, AcademicUnit, Degree} from "../../../data/model";
import {StudentService} from "../../student/student.service";
import {AcademicUnitSelectComponent} from "../../../academic-units/select/academic-unit-select.component";
import {DegreeSelectComponent} from "../../../degrees/degree/select/degree-select.component";

@Component({
  //moduleId: module.id,
  selector: 'student-update',
  templateUrl: 'student-update.component.html',
  providers: [StudentService]
})

@Injectable()
export class StudentUpdateComponent {

  form: FormGroup;
  progress: Progress = new Progress();
  student: Student = new Student;
  selectedAcademicUnit: AcademicUnit;
  selectedDegree: Degree;

  @ViewChild('academicUnitSelect')
  academicUnitSelect: AcademicUnitSelectComponent;

  @ViewChild('degreeSelect')
  degreeSelect: DegreeSelectComponent;

  constructor(private service: StudentService, private fb: FormBuilder) {
    this.createForm();
  }

  @Input()
  set record(student: Student) {
    this.student = student;

    this.form.get('studentNo').patchValue(student.studentNo);
    this.form.get('staffNo').patchValue(student.staffNo);
    this.form.get('level').patchValue(student.level);

    //Academic unit
    if(student.academicUnit != null){
      this.academicUnitSelect.selectedRecord(student.academicUnit);
    }

    //Degree
    if(student.degree != null){
      this.degreeSelect.selectedRecord(student.degree);
    }
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      studentNo: [''],
      staffNo: [''],
      level: [''],
      academicUnitId: ['', [Validators.required]],
      degreeId: ['', [Validators.required]]
    });
  }

  public update() {
    this.progress.start();

    let params = {
      'studentNo': this.form.get('studentNo').value,
      'staffNo': this.form.get('staffNo').value,
      'level': this.form.get('level').value,
      'specializationId': 0,
      'academicUnitId': this.form.get('academicUnitId').value,
      'degreeId': this.form.get('degreeId').value
    };

    this.service.update(this.student.id, params)
      .subscribe(
        data => this.onSuccess(data, params),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any, params) {
    this.progress.onSuccess("Record updated successfully");
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }

  public onAcademicUnitSelected(academicUnit: AcademicUnit){
    this.selectedAcademicUnit = academicUnit;
    this.form.get('academicUnitId').patchValue(academicUnit.id);
  }

  public onAcademicUnitDeSelected(data: any){
    this.selectedAcademicUnit = null;
    this.form.get('academicUnitId').patchValue('');
  }

  public onDegreeSelected(degree: Degree){
    this.selectedDegree = degree;
    this.form.get('degreeId').patchValue(degree.id);
  }

  public onDegreeDeSelected(data: any){
    this.selectedDegree = null;
    this.form.get('degreeId').patchValue('');
  }
}
