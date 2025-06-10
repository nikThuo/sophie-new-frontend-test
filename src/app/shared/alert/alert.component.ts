import {Component, Input} from "@angular/core";

@Component({
  //moduleId: module.id,
  selector: 'alert',
  templateUrl: 'alert.component.html',
  styleUrls: ['alert.component.css']
})

export class AlertComponent {

  private message: string = null;

  @Input()
  public set msg(value: string) {
    this.message = value;
  }

}

