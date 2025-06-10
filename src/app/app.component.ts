import {Component} from "@angular/core";
import {Angulartics2GoogleAnalytics} from "angulartics2/dist/providers";

@Component({
  selector: 'sophie-app',
  template: '<top-bar></top-bar><router-outlet></router-outlet>'
})

export class AppComponent {
}
