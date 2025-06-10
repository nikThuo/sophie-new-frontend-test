import {Injectable} from "@angular/core";
import {Subject} from "rxjs";
import {Avatar} from "../../../data/model";

@Injectable()
export class AvatarService {

  private avatarObservable$ = new Subject<Avatar>();

  constructor() {
  }

  public getAvatarObservable$(): Subject<Avatar> {
    return this.avatarObservable$;
  }

  public onAvatarUpdated(updatedAvatar: Avatar){
    this.avatarObservable$.next(updatedAvatar);
  }
}
