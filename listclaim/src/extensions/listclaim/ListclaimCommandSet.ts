import { override } from '@microsoft/decorators';
import { BaseListViewCommandSet, IListViewCommandSetExecuteEventParameters } from '@microsoft/sp-listview-extensibility';

export interface IListclaimCommandSetProperties {}

export default class ListclaimCommandSet extends BaseListViewCommandSet<IListclaimCommandSetProperties> {

  @override
  public onInit(): Promise<void> {
    console.log("✅ ListclaimCommandSet initialized");
    return Promise.resolve();
  }

  @override
  public onExecute(event: IListViewCommandSetExecuteEventParameters): void {
    switch (event.itemId) {
      case 'NEW_CLAIM':
        window.location.href = `${this.context.pageContext.web.absoluteUrl}/Lists/healthclaims/NewForm.aspx`;
        break;
    }
  }
}
