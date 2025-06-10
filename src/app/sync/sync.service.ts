import {Injectable} from "@angular/core";
import {WebSocketService} from "./web-socket.service";

const WS_URL = 'ws://127.0.0.1:7000';

@Injectable()
export class SyncService {

  constructor(private ws: WebSocketService) {
    this.ws.connect(WS_URL).subscribe(response => {
      //this.onMessageReceived(response);
    }, err => {
      //this.onError(err);
    });
  }

  onMessageReceived(response: MessageEvent) {
    alert(response.data);
  }

  onError(err) {
    alert('Disconnected');
    console.log(err);
  }
}
