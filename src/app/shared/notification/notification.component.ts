import {Component, Input, NgZone} from "@angular/core";
import {NotificationService} from "./notification.service";
import {Progress} from "../../util/progress";
import {Notification} from "../../data/model";
import {NotificationParserService} from "./notification-parser.service";

declare var $: any;

@Component({
  //moduleId: module.id,
  selector: 'notifications',
  templateUrl: 'notification.component.html',
  styleUrls: ['notification.component.css'],
  providers: [NotificationService, NotificationParserService]
})

export class NotificationComponent {

  results: any = [];
  progress: Progress = new Progress();
  unReadCount: number = 0;
  showNotifications: boolean = false;
  firstTimeLoading: boolean = true;

  constructor(private service: NotificationService, private ngZone: NgZone, private notificationParser: NotificationParserService) {
    this.handleNotificationsVisibility();
  }

  @Input()
  set visible(visible: boolean) {
    this.showNotifications = visible;
  }

  ngOnInit() {
    this.list();
  }

  public list() {
    this.progress.start();
    this.results = [];

    this.service.list()
      .subscribe(
        (data: any) => {

          this.unReadCount = 0;

          //Populate records
          for (let i = 0; i < data.length; ++i) {
            let result = new Notification();
            result.parseFromJSON(data[i]);

            //Process unread
            if (!result.isRead)
              ++this.unReadCount;

            let parsed = this.notificationParser.parse(result);

            this.results.push(parsed);
          }

          this.progress.onSuccess();

          //Read notifications
          if(this.unReadCount > 0 && this.results.length > 0){
            if(this.firstTimeLoading){
              this.firstTimeLoading = false;
            }
            else {
              this.readNotifications();
            }
          }
        },
        error => {
          this.progress.onFailure(error);
        }
      );
  }

  toggleShowNotifications() {
    this.showNotifications = !this.showNotifications;
    if(this.showNotifications){
      this.list();
    }
  }

  handleNotificationsVisibility() {
    //Close notifications menu on click outside
    var self = this;
    $(document).click(function (event) {
      var id = event.target.id;
      if (id == "notification-trigger-1" || id == "notification-trigger-2" || id == "notification-trigger-3" ||
        id == "button-retry") {
        return;
      }

      if (!$(event.target).closest('#notifications').length) {
        if ($('#notifications').is(":visible")) {
          self.ngZone.run(() => {
            self.showNotifications = false;
          });
        }
      }
    });
  }

  public readNotifications() {
    let notification = this.results[0];
    let tillDate = notification.dateCreated;
    let params = {
      tillDate: tillDate
    };


    this.service.readNotifications(params)
      .subscribe(
        (data: any) => {
          this.unReadCount = 0;
        },
        error => {

        }
      );
  }
}
