import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {CheckMark, ResearchStageCheckMark} from "../../../../data/model";

@Component({
  //moduleId: module.id,
  selector: 'research-stage-check-mark-add',
  templateUrl: 'research-stage-check-mark-add.component.html'
})

@Injectable()
export class ResearchStageCheckMarkAddComponent {

  form: FormGroup;

  @Output() onAdded: EventEmitter<ResearchStageCheckMark> = new EventEmitter<ResearchStageCheckMark>();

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
      hasInput: ['', [Validators.required]]
    });
  }

  public add() {
    let checkMark = new CheckMark();
    checkMark.title = this.form.get('title').value;
    checkMark.description = this.form.get('description').value;
    checkMark.hasInput = this.form.get('hasInput').value; // Convert to seconds;

    let researchStageCheckMark = new ResearchStageCheckMark();
    researchStageCheckMark.checkmark = checkMark;

    this.onAdded.emit(researchStageCheckMark);

    this.form.get('title').patchValue('');
    this.form.get('description').patchValue('');
    this.form.get('hasInput').patchValue('');
  }
}
