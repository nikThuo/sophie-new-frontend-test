import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Degree} from "../../../data/model";
import {DegreeService} from "../degree.service";

@Component({
  //moduleId: module.id,
  selector: 'degree-edit',
  templateUrl: 'degree-edit.component.html'
})

@Injectable()
export class DegreeEditComponent {

  _degree: Degree;
  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onUpdated: EventEmitter<Degree> = new EventEmitter<Degree>();

  constructor(private service: DegreeService, private fb: FormBuilder) {
    this.createForm();
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      title: ['', [Validators.required]]
    });
  }

  @Input()
  set degree(degree: Degree) {

    this._degree = degree;
    if (this._degree != null) {
      this.form.get('title').patchValue(degree.title);
    }

  }

  public update() {
    this.progress.start();

    let params = {
      'title': this.form.get('title').value,
    };

    this.service.update(this._degree.id, params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    let degree = new Degree();
    degree.parseFromJSON(data);
    this.progress.onSuccess();

    this.onUpdated.emit(degree);
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
