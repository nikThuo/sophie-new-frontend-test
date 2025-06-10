import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Resource} from "../../../data/model";
import {ResourceService} from "../resource.service";
import {CustomValidators} from "ng2-validation";

@Component({
  //moduleId: module.id,
  selector: 'resource-edit',
  templateUrl: 'resource-edit.component.html'
})

@Injectable()
export class ResourceEditComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onUpdated: EventEmitter<Resource> = new EventEmitter<Resource>();

  private _resource: Resource;

  constructor(private service: ResourceService, private fb: FormBuilder) {
    this.createForm();
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      title: ['', [Validators.required]],
      link: ['', [Validators.required, CustomValidators.url]],
    });
  }

  @Input()
  set resource(resource: Resource){
    this._resource = resource;

    if(resource != null){
      this.form.get('title').patchValue(resource.title);
      this.form.get('link').patchValue(resource.link);
    }
  }

  public update() {
    this.progress.start();

    let params = {
      'title': this.form.get('title').value,
      'link': this.form.get('link').value
    };

    this.service.updateResource(this._resource.id, params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess("");

    let resource = new Resource();
    resource.parseFromJSON(data);
    this.onUpdated.emit(resource);

    this.form.get('title').patchValue('');
    this.form.get('link').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
