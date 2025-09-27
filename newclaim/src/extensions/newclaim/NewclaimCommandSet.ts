import { override } from '@microsoft/decorators';
import { BaseListViewCommandSet } from '@microsoft/sp-listview-extensibility';

export interface INewclaimCommandSetProperties {
  // Any custom properties you want to pass from manifest
}

export default class NewclaimCommandSet extends BaseListViewCommandSet<INewclaimCommandSetProperties> {

  @override
  public onInit(): Promise<void> {
    console.log('Newclaim Command Set initialized');
    return Promise.resolve();
  }

  @override
  public onExecute(event: any): void {
    switch (event.itemId) {
      case 'NEWCLAIM':
        // Redirect to the NewForm.aspx of your list
        window.location.href = "https://sf71.sharepoint.com/sites/govtsite/Lists/Health%20claim/NewForm.aspx";
        break;

      default:
        throw new Error('Unknown command');
    }
  }
}
