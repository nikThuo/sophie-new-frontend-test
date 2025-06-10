// For vendors for example jQuery, Lodash, angular2-jwt just import them here unless you plan on
// chunking vendors files for async loading. You would need to import the async loaded vendors
// at the entry point of the async loaded file. Also see custom-typings.d.ts as you also need to
// run `typings install x` where `x` is your module

// TODO(gdi2290): switch to DLLs

// Angular 2
import "@angular/platform-browser";
import "@angular/platform-browser-dynamic";
import "@angular/core";
import "@angular/common";
import "@angular/forms";
import "@angular/http";
import "@angular/router";

// AngularClass
import "@angularclass/hmr";

//RXJS

import "rxjs/add/operator/map";
import "rxjs/add/observable/throw";
import "rxjs/add/operator/catch";
import "rxjs/add/operator/debounceTime";
import "rxjs/add/operator/distinctUntilChanged";
import "rxjs/add/operator/switchMap";
import "rxjs/add/operator/toPromise";

//App dependencies
import "ng2-bs3-modal";
import "ng2-validation";
import "ng2-img-cropper";
import "mydatepicker";
import "ng2-charts";
import "chart.js/dist/Chart.bundle"


if ('production' === ENV) {
  // Production


} else {
  // Development

}
