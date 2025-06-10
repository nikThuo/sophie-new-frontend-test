import {Component, Injectable, Input} from "@angular/core";
import {FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {Supervisor} from "../../../data/model";
import {SupervisorService} from "../../supervisor/supervisor.service";
import * as moment from "moment";
import {IMyDpOptions, IMyDateModel} from "mydatepicker";

@Component({
  //moduleId: module.id,
  selector: 'supervisor-update',
  templateUrl: 'supervisor-update.component.html',
  styleUrls: ['supervisor-update.component.css'],
  providers: [SupervisorService]
})

@Injectable()
export class SupervisorUpdateComponent {

  form: FormGroup;
  progress: Progress = new Progress();
  supervisor: Supervisor = new Supervisor;

  //Date of contract
  dateContract: number;
  selDate: string;

  myDatePickerOptions: IMyDpOptions = {
    dateFormat: 'dd-mm-yyyy'
  };

  constructor(private service: SupervisorService, private fb: FormBuilder) {
    this.createForm();
  }

  @Input()
  set record(supervisor: Supervisor) {
    this.supervisor = supervisor;

    this.form.get('institutionAffiliation').patchValue(supervisor.institutionAffiliation);
    this.form.get('contractRenewed').patchValue(supervisor.contractRenewed);
    this.form.get('external').patchValue(supervisor.external);
    this.form.get('publications').patchValue(supervisor.publications);

    if(supervisor.dateContract > 0){
      this.dateContract = supervisor.dateContract;
      let t = moment.unix(supervisor.dateContract);
      this.selDate = t.format('DD-MM-YYYY');
    }
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      institutionAffiliation: [''],
      contractRenewed: [''],
      external: [''],
      publications: ['']
    });
  }

  onDateChanged(event: IMyDateModel) {
    this.dateContract = event.epoc;
  }

  public update() {
    this.progress.start();

    let params = {
      'institutionAffiliation': this.form.get('institutionAffiliation').value,
      'dateContract': this.dateContract,
      'contractRenewed': this.form.get('contractRenewed').value,
      'external': this.form.get('external').value,
      'publications': this.form.get('publications').value,
    };

    this.service.update(this.supervisor.id, params)
      .subscribe(
        data => this.onSuccess(data, params),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any, params) {
    this.progress.onSuccess("Record updated successfully");
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
