import {Component, Injectable, Output, EventEmitter, Input} from "@angular/core";
import {FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {User} from "../../../data/model";
import {UsersService} from "../users.service";
import {IMyDpOptions, IMyDateModel} from "mydatepicker";
import * as moment from 'moment';

@Component({
  //moduleId: module.id,
  selector: 'basic-update',
  templateUrl: 'basic-update.component.html',
  styleUrls: ['basic-update.component.css']
})

@Injectable()
export class BasicUpdateComponent {

  form: FormGroup;
  progress: Progress = new Progress();
  user: User = new User;
  @Output() onUpdated: EventEmitter<User> = new EventEmitter<User>();

  //Roles
  roles = [
    {name: 'User', value: 'user'},
    {name: 'Admin', value: 'admin'},
    {name: 'Super Admin', value: 'super_admin'},
  ];

  //gender
  genders = [
    {name: 'Male', value: 'male'},
    {name: 'Female', value: 'female'}
  ];

  //Date of birth
  dateOfBirth: number;
  selDate: string;

  myDatePickerOptions: IMyDpOptions = {
    dateFormat: 'dd-mm-yyyy',
    maxYear: (new Date()).getFullYear() - 10
  };


  constructor(private service: UsersService, private fb: FormBuilder) {
    this.createForm();
  }

  @Input()
  set record(user: User) {
    this.user = user;

    this.form.get('username').patchValue(user.username);
    this.form.get('firstName').patchValue(user.firstName);
    this.form.get('lastName').patchValue(user.lastName);
    this.form.get('role').patchValue(user.role);
    this.form.get('telephone').patchValue(user.telephone);
    this.form.get('gender').patchValue(user.gender);


    if(user.dateOfBirth > 0){
      this.dateOfBirth = user.dateOfBirth;
      let t = moment.unix(user.dateOfBirth);
      this.selDate = t.format('DD-MM-YYYY');
    }
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      username: [''],
      firstName: [''],
      lastName: [''],
      role: [''],
      telephone: [''],
      gender: ['']
    });
  }

  onDateChanged(event: IMyDateModel) {
    this.dateOfBirth = event.epoc;
  }

  public update() {
    this.progress.start();

    let params = {
      'username': this.form.get('username').value,
      'firstName': this.form.get('firstName').value,
      'lastName': this.form.get('lastName').value,
      'role': this.form.get('role').value,
      'telephone': this.form.get('telephone').value,
      'gender': this.form.get('gender').value,
      'dateOfBirth': this.dateOfBirth
    };

    this.service.update(this.user.id, params)
      .subscribe(
        data => this.onSuccess(data, params),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any, params) {
    this.progress.onSuccess("Record updated successfully");

    this.user.username = params.username;
    this.user.firstName = params.firstName;
    this.user.lastName = params.lastName;
    this.user.role = params.role;
    this.user.telephone = params.telephone;
    this.user.gender = params.gender;
    this.user.dateOfBirth = params.dateOfBirth;
    this.user.dateUpdated = data.dateUpdated;

    this.onUpdated.emit(this.user);
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
