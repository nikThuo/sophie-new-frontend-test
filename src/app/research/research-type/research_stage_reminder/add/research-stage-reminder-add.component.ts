import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {ResearchStageReminder} from "../../../../data/model";

@Component({
  //moduleId: module.id,
  selector: 'research-stage-reminder-add',
  templateUrl: 'research-stage-reminder-add.component.html'
})

@Injectable()
export class ResearchStageReminderAddComponent {

  form: FormGroup;

  @Output() onAdded: EventEmitter<ResearchStageReminder> = new EventEmitter<ResearchStageReminder>();

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      message: ['', [Validators.required]],
      timeAfterStageStart: ['', [Validators.required]]
    });
  }

  public add() {
    let researchStageReminder = new ResearchStageReminder();
    researchStageReminder.message = this.form.get('message').value;
    researchStageReminder.timeAfterStageStart = this.form.get('timeAfterStageStart').value * 2592000;

    this.onAdded.emit(researchStageReminder);

    this.form.get('message').patchValue('');
    this.form.get('timeAfterStageStart').patchValue('');
  }
}
