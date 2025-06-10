import {Injectable} from "@angular/core";

declare var $: any;

@Injectable()
export class AppService {

  /**
   * Get the current app version
   * @returns {string}
   * @constructor
   */
  static APP_VERSION(): string {
    return 'v0.0.1';
  }

  /**
   * Get the current platform version
   * @returns {string}
   * @constructor
   */
  static PLATFORM_NAME(): string {
    return 'Web App';
  }

  /**
   * Returns api base url
   * @returns {string}
   * @constructor
   */
  static API_ENDPOINT(): string {
    return BASE_URL + "";
  }

  /**
   * Get the current platform version
   * @returns {string}
   * @constructor
   */
  static DEFAULT_ERROR_MESSAGE(): string {
    return 'Unable to connect. Please try again';
  }

  public  humanFileSize(bytes: number) {
    var si = true;
    var thresh = si ? 1000 : 1024;
    if (Math.abs(bytes) < thresh) {
      return bytes + ' B';
    }
    var units = si
      ? ['kB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
      : ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
    var u = -1;
    do {
      bytes /= thresh;
      ++u;
    } while (Math.abs(bytes) >= thresh && u < units.length - 1);
    return bytes.toFixed(1) + ' ' + units[u];
  }
}
