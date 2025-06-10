import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Resource} from "../../../data/model";
import {ResourceService} from "../resource.service";
import {CustomValidators} from "ng2-validation";

@Component({
  //moduleId: module.id,
  selector: 'resource-add',
  templateUrl: 'resource-add.component.html'
})

@Injectable()
export class ResourceAddComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onAdded: EventEmitter<Resource> = new EventEmitter<Resource>();
  @Output() onCloseRequested: EventEmitter<any> = new EventEmitter<any>();

  addMore: boolean = false;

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

  public add() {
    this.progress.start();

    let params = {
      'title': this.form.get('title').value,
      'link': this.form.get('link').value
    };

    this.service.add(params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess("Record added successfully");

    let resource = new Resource();
    resource.parseFromJSON(data);
    this.onAdded.emit(resource);

    if(!this.addMore){
      this.onCloseRequested.emit();
    }

    this.form.get('title').patchValue('');
    this.form.get('link').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
