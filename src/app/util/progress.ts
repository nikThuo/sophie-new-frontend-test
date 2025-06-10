/**
 * Helper class for managing progress for long running
 * events
 */
export class Progress {

  loading: boolean = false;
  success: boolean = false;
  failure: boolean = false;
  message: string = null;

  public start(message: string = null){
    this.reset();
    this.loading = true;
    this.message = message;
  }

  public onSuccess(message: string = null){
    this.reset();
    this.success = true;
    this.message = message;
  }

  public onFailure(message: string = null){
    this.reset();
    this.failure = true;
    this.message = message;
  }

  private reset(){
    this.loading = false;
    this.success = false;
    this.failure = false;
    this.message = null;
  }
}
