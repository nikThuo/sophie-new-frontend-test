import {Component, Injectable, Output, EventEmitter} from "@angular/core";
import {LoginService} from "./login.service";
import {Angulartics2} from "angulartics2";
import {Validators, FormGroup, FormBuilder} from "@angular/forms";
import {Progress} from "../../../util/progress";
import {UsersService} from "../users.service";
import {User} from "../../../data/model";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

@Component({
  //moduleId: module.id,
  selector: 'user-add',
  templateUrl: 'user-add.component.html'
})

@Injectable()
export class UserAddComponent {

  form: FormGroup;
  progress: Progress = new Progress();

  @Output() onAdded: EventEmitter<User> = new EventEmitter<User>();
  @Output() onCloseRequested: EventEmitter<any> = new EventEmitter<any>();

  addMore: boolean = false;

  //Roles
  roles = [
    {name: 'User', value: 'user'},
    {name: 'Admin', value: 'admin'},
    {name: 'Super Admin', value: 'super_admin'},
  ];

  constructor(private service: UsersService, private fb: FormBuilder) {
    this.createForm();
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(EMAIL_REGEX)]],
      isStudent: [''],
      isSupervisor: [''],
      role: ['user', Validators.required]
    });
  }

  public add() {
    this.progress.start();

    let params = {
      'email': this.form.get('email').value,
      'isStudent': this.form.get('isStudent').value,
      'isSupervisor': this.form.get('isSupervisor').value,
      'role': this.form.get('role').value,
    };

    this.service.add(params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.progress.onSuccess("Record added successfully");

    let user = new User();
    user.parseFromJSON(data);
    this.onAdded.emit(user);

    if(!this.addMore){
      this.onCloseRequested.emit();
    }

    this.form.get('email').patchValue('');
  }

  private onFailure(error: any) {
    this.progress.onFailure(error);
  }
}
