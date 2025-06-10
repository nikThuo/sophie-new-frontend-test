import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {ResearchStageUpload} from "../../../../data/model";

@Component({
  //moduleId: module.id,
  selector: 'research-stage-upload-add',
  templateUrl: 'research-stage-upload-add.component.html'
})

@Injectable()
export class ResearchStageUploadAddComponent {

  form: FormGroup;

  @Output() onAdded: EventEmitter<ResearchStageUpload> = new EventEmitter<ResearchStageUpload>();

  //Types
  types = [
    {name: 'Document', value: 'document'},
    {name: 'Image', value: 'image'},
    {name: 'Video', value: 'video'},
    {name: 'Audio', value: 'audio'},
    {name: 'Any', value: 'any'}
  ];

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      title: ['', [Validators.required]],
      type: ['', [Validators.required]],
      description: [''],
      approvalRequired: ['', [Validators.required]]
    });
  }

  public add() {
    let researchStageUpload = new ResearchStageUpload();
    researchStageUpload.title = this.form.get('title').value;
    researchStageUpload.type = this.form.get('type').value;
    researchStageUpload.description = this.form.get('description').value;
    researchStageUpload.approvalRequired = this.form.get('approvalRequired').value;

    this.onAdded.emit(researchStageUpload);

    this.form.get('title').patchValue('');
    this.form.get('type').patchValue('');
    this.form.get('description').patchValue('');
    this.form.get('approvalRequired').patchValue('');
  }
}
