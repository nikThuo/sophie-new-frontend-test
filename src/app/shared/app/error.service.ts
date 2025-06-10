import {Injectable} from "@angular/core";

@Injectable()
export class ErrorService {

  /**
   * Get the current error message from an error response
   * @param error
   */
  public static getErrorMessage(error: any): string {
    let errorMessage = "Unable to connect. Please try again";

    //General errors
    switch (error.status) {
      case 401:
        errorMessage = "Unauthorized";
        break;
      case 403:
        errorMessage = "Sorry, permission denied";
        break;
      case 404:
        errorMessage = "Sorry, not found";
        break;
      case 400:
        errorMessage = "Error, Invalid input";
        break;
    }

    //Bad request
    if (error.status == 400) {
      try {
        errorMessage = "";
        let errors = JSON.parse(error._body);
        for (var item of errors) {
          errorMessage += item.field + ": " + item.message + "\n";
        }
      }
      catch (error) {
        errorMessage = "Error, Invalid input";
      }
    }

    return errorMessage;
  }
}
