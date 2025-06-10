import Raven = require('raven-js');
import "hammerjs";
import {NgModule} from "@angular/core";
import {AppComponent} from "./app.component";
import {AuthService} from "./auth/auth.service";
import {appRouting} from "./app.routes";
import {AuthGuard} from "./auth-guard.service";
import {AuthModule} from "./auth/auth.module";
import {BrowserModule} from "@angular/platform-browser";
import {PageNotFoundComponent} from "./shared/page-not-found/page-not-found.component";
import {TopBarComponent} from "./shared/top-bar/top-bar.component";
import {SharedModule} from "./shared/shared.module";
import {AppService} from "./shared/app/app.service";
import {HttpClient} from "./shared/app/http-client.service";
import {HttpModule} from "@angular/http";
import {AdminModule} from "./admin/admin.module";
import {AcademicUnitModule} from "./academic-units/academic-unit.module";
import {DegreeModule} from "./degrees/degree.module";
import {ResearchModule} from "./research/research.module";
import {WebSocketService} from "./sync/web-socket.service";
import {ReportsModule} from "./reports/reports.module";

@NgModule({
  imports: [
    BrowserModule,
    appRouting,
    AuthModule,
    SharedModule,
    HttpModule,
    AdminModule,
    AcademicUnitModule,
    DegreeModule,
    ResearchModule,
    ReportsModule
  ],

  declarations: [
    AppComponent,
    TopBarComponent,
    PageNotFoundComponent
  ],

  providers: [
    AuthService,
    AuthGuard,
    AppService,
    HttpClient,
    WebSocketService
  ],

  bootstrap: [AppComponent],
})

export class AppModule {
}
