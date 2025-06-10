import {Injectable} from "@angular/core";
import {AppService} from "../app/app.service";

@Injectable()
export class NotificationParserService {

  //Notification types
  private TYPE_SUPERVISOR_ADDED = 'supervisor_added';
  private TYPE_UPLOAD_SUBMITTED = 'upload_submitted';
  private TYPE_COMMENT_ADDED = 'comment_added';
  private TYPE_UPLOAD_STATUS_UPDATED = 'upload_status_updated';
  private TYPE_RESEARCH_STAGE_REMINDER = 'research_stage_reminder';

  // Notifications info
  private notification;
  private meta;

  constructor(private appService: AppService) {
  }

  public parse(notification: any) : any {
    this.notification = notification;
    this.meta = JSON.parse(notification.meta);
    this.parseNotification();
    return this.notification;
  }

  /**
   * Render the different notification types
   */
  private parseNotification(){

    if(this.meta != null && this.meta.researchId) {
      this.replaceWithLink(this.meta.researchTitle, "research/" + this.meta.researchId);
    }
  }

  private replaceWithLink(strToReplace, linkToReplaceWith){
    this.notification.content = this.notification.content.replace(strToReplace, '<a routerLink="' + linkToReplaceWith + '"' + ' (click)="closePane()" > ' + strToReplace + '</a>');
  }
}
