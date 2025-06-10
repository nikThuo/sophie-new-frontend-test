import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {ResearchSupervisor} from "../../../data/model";
import {ResearchSupervisorService} from "../research-supervisor.service";

@Component({
  //moduleId: module.id,
  selector: 'research-supervisor-add',
  templateUrl: 'research-supervisor-add.component.html'
})

@Injectable()
export class ResearchSupervisorAddComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onAdded: EventEmitter<ResearchSupervisor> = new EventEmitter<ResearchSupervisor>();

  _researchId: number;

  constructor(private service: ResearchSupervisorService, private fb: FormBuilder) {
    this.createForm();
  }

  @Input()
  set researchId(researchId: number){
    this._researchId = researchId;
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      supervisorId: ['', [Validators.required]]
    });
  }

  public add() {
    this.progress.start();

    let supervisorId = this.form.get('supervisorId').value;

    this.service.add(this._researchId, supervisorId)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess();

    let researchSupervisor = new ResearchSupervisor();
    researchSupervisor.parseFromJSON(data);
    this.onAdded.emit(researchSupervisor);

    this.form.get('supervisorId').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }

  onUserSelected(user: any){
    this.form.get('supervisorId').patchValue(user.supervisorId);
  }

  onUserDeSelected(data: any){
    this.form.get('supervisorId').patchValue('');
  }
}
