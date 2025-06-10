import {Component, Injectable, Output, EventEmitter, OnInit, Input} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {Progress} from "../../util/progress";
import {Research, ResearchType} from "../../data/model";
import {ResearchTypeService} from "../research-type/research-type.service";
import {ResearchService} from "../research.service";

@Component({
  //moduleId: module.id,
  selector: 'research-create',
  templateUrl: 'research-create.component.html'
})

@Injectable()
export class ResearchCreateComponent implements OnInit {

  form: FormGroup;
  loadResearchTypesProgress: Progress = new Progress();
  addResearchProgress: Progress = new Progress();
  researchTypes: ResearchType[];
  private _studentId: number;

  @Output() onAdded: EventEmitter<Research> = new EventEmitter<Research>();

  constructor(private researchService: ResearchService, private researchTypeService: ResearchTypeService, private fb: FormBuilder) {
    this.createForm();
  }

  @Input()
  set studentId(studentId: number) {
    this._studentId = studentId;
  }

  /**
   * Initialize the form fields
   */
  createForm() {
    this.form = this.fb.group({
      researchTypeId: ['', [Validators.required]],
      title: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.loadResearchTypes();
  }

  loadResearchTypes() {
    this.loadResearchTypesProgress.start();
    this.researchTypeService.list()
      .subscribe(
        (data: any) => {
          this.researchTypes = [];
          for (let i = 0; i < data.length; ++i) {
            let item = data[i];
            let researchType = new ResearchType();
            researchType.parseFromJSON(item);
            this.researchTypes.push(researchType);
          }

          this.loadResearchTypesProgress.onSuccess();
        },
        (error: any) => {
          this.loadResearchTypesProgress.onFailure(error);
        }
      );
  }


  public add() {
    this.addResearchProgress.start();

    let params = {
      'researchTypeId': this.form.get('researchTypeId').value,
      'studentId': this._studentId,
      'title': this.form.get('title').value,
      'description': this.form.get('description').value
    };

    this.researchService.add(params)
      .subscribe(
        data => this.onSuccess(data),
        error => this.onFailure(error)
      );
  }

  private onSuccess(data: any) {
    this.addResearchProgress.onSuccess("");

    this.form.get('researchTypeId').patchValue('');
    this.form.get('title').patchValue('');
    this.form.get('description').patchValue('');

    let research = new Research();
    research.parseFromJSON(data);
    this.onAdded.emit(research);
  }

  private onFailure(error: any) {
    this.addResearchProgress.onFailure(error);
  }
}
