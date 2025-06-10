import {
  Component, Input, ViewContainerRef, OnInit, ViewChild, NgModule, Compiler, ComponentRef
} from "@angular/core";
import {RouterModule} from "@angular/router";
import {PollingService} from "../app/polling.service";

@Component({
  selector: 'my-ng-include',
  template: '<div class="angular-with-newlines" #myNgIncludeContent></div>'
})
export class MyNgIncludeComponent implements OnInit {

  @Input('htmlData')
  private dataSource: string;

  @ViewChild('myNgIncludeContent', { read: ViewContainerRef })
  protected container: ViewContainerRef;

  cmpRef: ComponentRef<Component>;

  constructor(private compiler: Compiler) {}

  ngOnInit() {
    this.cmpRef = this.addComponent(this.dataSource);
  }

  private addComponent(template: string) {
    @Component({template: template})
    class TemplateComponent {

      constructor(){}

      closePane(){

      }
    }

    @NgModule({
      imports: [RouterModule],
      declarations: [TemplateComponent]
    })
    class TemplateModule {}

    const mod = this.compiler.compileModuleAndAllComponentsSync(TemplateModule);
    const factory = mod.componentFactories.find((comp) =>
      comp.componentType === TemplateComponent
    );
    return this.container.createComponent(factory);
  }

  ngOnDestroy() {
    if(this.cmpRef) {
      this.cmpRef.destroy();
    }
  }
}
