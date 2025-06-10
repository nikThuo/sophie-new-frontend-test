import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {ResearchStage} from "../../../../data/model";
import {CustomValidators} from "ng2-validation";

@Component({
  //moduleId: module.id,
  selector: 'research-stage-add',
  templateUrl: 'research-stage-add.component.html'
})

@Injectable()
export class ResearchStageAddComponent {

  form: FormGroup;

  @Output() onAdded: EventEmitter<ResearchStage> = new EventEmitter<ResearchStage>();

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      title: ['', [Validators.required]],
      description: [''],
      timeLimit: ['', [Validators.required]]
    });
  }

  public add() {
    let researchStage = new ResearchStage();
    researchStage.title = this.form.get('title').value;
    researchStage.description = this.form.get('description').value;
    researchStage.timeLimit = this.form.get('timeLimit').value * 2592000; // Convert to seconds;

    this.onAdded.emit(researchStage);

    this.form.get('title').patchValue('');
    this.form.get('description').patchValue('');
    this.form.get('timeLimit').patchValue('');
  }
}
