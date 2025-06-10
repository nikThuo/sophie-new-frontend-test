'use strict';

import {Component, Input} from '@angular/core';

@Component({
  //moduleId: module.id,
  selector: 'spinner',
  template: `
    <div  [hidden]="!visible" class="show-box">
      <div  [hidden]="!visible" class="loader">
        <svg  class="circular" viewBox="25 25 50 50">
            <circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="5" stroke-miterlimit="10"/>
        </svg>
      </div>
     </div> `,
  styleUrls: ['spinner.component.css']
})

export class SpinnerComponent {

  private visible : boolean = false;

  @Input()
  public set isVisible(value: boolean) {
    this.visible = value;
  }
}
