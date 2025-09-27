// import { Log } from '@microsoft/sp-core-library';
// import {
//   BaseListViewCommandSet,
//   type Command,
//   type IListViewCommandSetExecuteEventParameters,
//   type ListViewStateChangedEventArgs
// } from '@microsoft/sp-listview-extensibility';
// import { Dialog } from '@microsoft/sp-dialog';

// /**
//  * If your command set uses the ClientSideComponentProperties JSON input,
//  * it will be deserialized into the BaseExtension.properties object.
//  * You can define an interface to describe it.
//  */
// export interface INewclaimCommandSetProperties {
//   // This is an example; replace with your own properties
//   sampleTextOne: string;
//   sampleTextTwo: string;
// }

// const LOG_SOURCE: string = 'NewclaimCommandSet';

// export default class NewclaimCommandSet extends BaseListViewCommandSet<INewclaimCommandSetProperties> {

//   public onInit(): Promise<void> {
//     Log.info(LOG_SOURCE, 'Initialized NewclaimCommandSet');

//     // initial state of the command's visibility
//     const compareOneCommand: Command = this.tryGetCommand('COMMAND_1');
//     compareOneCommand.visible = false;

//     this.context.listView.listViewStateChangedEvent.add(this, this._onListViewStateChanged);

//     return Promise.resolve();
//   }

//   public onExecute(event: IListViewCommandSetExecuteEventParameters): void {
//     switch (event.itemId) {
//       case 'COMMAND_1':
//   window.location.href = 'https://sf71.sharepoint.com/sites/govtsite/Lists/healthclaims/NewForm.aspx';
//   break;

//         .catch(() => {
//           /* handle error */
//         });
//         break;
//       case 'COMMAND_2':
//         Dialog.alert(`${this.properties.sampleTextTwo}`).catch(() => {
//           /* handle error */
//         });
//         break;
//       default:
//         throw new Error('Unknown command');
//     }
//   }

//   private _onListViewStateChanged = (args: ListViewStateChangedEventArgs): void => {
//     Log.info(LOG_SOURCE, 'List view state changed');

//     const compareOneCommand: Command = this.tryGetCommand('COMMAND_1');
//     if (compareOneCommand) {
//       // This command should be hidden unless exactly one row is selected.
//       compareOneCommand.visible = this.context.listView.selectedRows?.length === 1;
//     }

//     // TODO: Add your logic here

//     // You should call this.raiseOnChage() to update the command bar
//     this.raiseOnChange();
//   }
// }

// correct code 

import { Log } from '@microsoft/sp-core-library';

import {
  BaseListViewCommandSet,
  type Command,
  type IListViewCommandSetExecuteEventParameters
} from '@microsoft/sp-listview-extensibility';


const LOG_SOURCE: string = 'NewclaimCommandSet';

export default class NewclaimCommandSet extends BaseListViewCommandSet<{}> {

  public onInit(): Promise<void> {
    Log.info(LOG_SOURCE, 'Initialized NewclaimCommandSet');

    // Make the "New Claim" button always visible
    const newClaimCommand: Command = this.tryGetCommand('COMMAND_1');
    if (newClaimCommand) {
      newClaimCommand.visible = true;
    }

    return Promise.resolve();
  }

  public onExecute(event: IListViewCommandSetExecuteEventParameters): void {
    switch (event.itemId) {
      case 'COMMAND_1':
        // Redirect to the new item form of the healthclaims list
        window.location.href = 'https://sf71.sharepoint.com/sites/govtsite/Lists/healthclaims/NewForm.aspx';
        break;

      default:
        throw new Error('Unknown command');
    }
  }
}

// import { Log } from '@microsoft/sp-core-library';
// import styles from './NewclaimCommandSet.module.scss';

// import {
//   BaseListViewCommandSet,
//   type Command,
//   type IListViewCommandSetExecuteEventParameters
// } from '@microsoft/sp-listview-extensibility';

// const LOG_SOURCE: string = 'NewclaimCommandSet';

// export default class NewclaimCommandSet extends BaseListViewCommandSet<{}> {

//   public onInit(): Promise<void> {
//     Log.info(LOG_SOURCE, 'Initialized NewclaimCommandSet');

//     const newClaimCommand: Command = this.tryGetCommand('COMMAND_1');
//     if (newClaimCommand) {
//       newClaimCommand.visible = true;
//     } else {
//       Log.warn(LOG_SOURCE, 'COMMAND_1 not found');
//     }

//     return Promise.resolve();
//   }

//   public onExecute(event: IListViewCommandSetExecuteEventParameters): void {
//     switch (event.itemId) {
//       case 'COMMAND_1':
//         this._injectStyledRedirectButton();
//         break;

//       default:
//         throw new Error(`Unknown command: ${event.itemId}`);
//     }
//   }

//   private _injectStyledRedirectButton(): void {
//     const container = document.createElement('div');
//     container.style.position = 'fixed';
//     container.style.bottom = '20px';
//     container.style.right = '20px';
//     container.style.zIndex = '1000';

//     const button = document.createElement('button');
//     button.className = styles.newClaimButton;
//     button.innerText = 'Go to New Claim Form';
//     button.onclick = () => {
//       window.location.href = 'https://sf71.sharepoint.com/sites/govtsite/Lists/healthclaims/NewForm.aspx';
//     };

//     container.appendChild(button);
//     document.body.appendChild(container);
//   }
// }
