import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Degree} from "../../../data/model";
import {DegreeService} from "../degree.service";

@Component({
  //moduleId: module.id,
  selector: 'degree-add',
  templateUrl: 'degree-add.component.html'
})

@Injectable()
export class DegreeAddComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onAdded: EventEmitter<Degree> = new EventEmitter<Degree>();
  @Output() onCloseRequested: EventEmitter<any> = new EventEmitter<any>();

  addMore: boolean = false;

  constructor(private service: DegreeService, private fb: FormBuilder) {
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

    let degree = new Degree();
    degree.parseFromJSON(data);
    this.onAdded.emit(degree);

    if(!this.addMore){
      this.onCloseRequested.emit();
    }

    this.form.get('title').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
