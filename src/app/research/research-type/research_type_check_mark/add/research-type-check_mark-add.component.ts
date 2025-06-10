import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {ResearchTypeCheckMark, CheckMark} from "../../../../data/model";

@Component({
  //moduleId: module.id,
  selector: 'research-type-check-mark-add',
  templateUrl: 'research-type-check-mark-add.component.html'
})

@Injectable()
export class ResearchTypeCheckMarkAddComponent {

  form: FormGroup;

  @Output() onAdded: EventEmitter<ResearchTypeCheckMark> = new EventEmitter<ResearchTypeCheckMark>();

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

    let researchTypeCheckMark = new ResearchTypeCheckMark();
    researchTypeCheckMark.checkmark = checkMark;

    this.onAdded.emit(researchTypeCheckMark);

    this.form.get('title').patchValue('');
    this.form.get('description').patchValue('');
    this.form.get('hasInput').patchValue('');
  }
}
