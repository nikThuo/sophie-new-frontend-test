import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {ResearchStageResource, Resource} from "../../../../data/model";

@Component({
  //moduleId: module.id,
  selector: 'research-stage-resource-add',
  templateUrl: 'research-stage-resource-add.component.html'
})

@Injectable()
export class ResearchStageResourceAddComponent {

  form: FormGroup;
  selectedResource: Resource;

  @Output() onAdded: EventEmitter<ResearchStageResource> = new EventEmitter<ResearchStageResource>();

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      resourceId: ['', [Validators.required]]
    });
  }

  public add() {
    let researchStageResource = new ResearchStageResource();
    researchStageResource.resource = this.selectedResource;

    this.onAdded.emit(researchStageResource);

    this.form.get('resourceId').patchValue('');
  }

  public onResourceSelected(resource: Resource){
    this.selectedResource = resource;
    this.form.get('resourceId').patchValue(resource.id);
  }

  public onResourceDeSelected(data: any){
    this.selectedResource = null;
    this.form.get('resourceId').patchValue('');
  }
}
