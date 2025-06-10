import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Specialization} from "../../../data/model";
import {Progress} from "../../../util/progress";
import {SpecializationService} from "../specialization.service";

@Component({
  //moduleId: module.id,
  selector: 'specialization-edit',
  templateUrl: 'specialization-edit.component.html'
})

@Injectable()
export class SpecializationEditComponent {

  _specialization: Specialization;
  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onUpdated: EventEmitter<Specialization> = new EventEmitter<Specialization>();

  constructor(private service: SpecializationService, private fb: FormBuilder) {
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
  set specialization(specialization: Specialization){
    this._specialization = specialization;
    if(this._specialization != null){
      this.form.get('title').patchValue(specialization.title);
    }
  }

  public update() {
    this.progress.start();

    let params = {
      'title': this.form.get('title').value,
    };

    this.service.update(this._specialization.id, params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    let specialization = new Specialization();
    specialization.parseFromJSON(data);
    this.onUpdated.emit(specialization);
    this.form.get('title').patchValue('');

    this.progress.onSuccess();
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
