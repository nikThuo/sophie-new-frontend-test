import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Specialization} from "../../../data/model";
import {SpecializationService} from "../specialization.service";

@Component({
  //moduleId: module.id,
  selector: 'specialization-add',
  templateUrl: 'specialization-add.component.html'
})

@Injectable()
export class SpecializationAddComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onAdded: EventEmitter<Specialization> = new EventEmitter<Specialization>();
  @Output() onCloseRequested: EventEmitter<any> = new EventEmitter<any>();

  addMore: boolean = false;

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

  public add() {
    this.progress.start();

    let params = {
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

    let specialization = new Specialization();
    specialization.parseFromJSON(data);
    this.onAdded.emit(specialization);

    if(!this.addMore){
      this.onCloseRequested.emit();
    }

    this.form.get('title').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
