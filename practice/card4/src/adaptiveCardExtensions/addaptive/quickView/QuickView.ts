// import {
//   ISPFxAdaptiveCard,
//   BaseAdaptiveCardQuickView,
//   IActionArguments
// } from '@microsoft/sp-adaptive-card-extension-base';
// import * as strings from 'AddaptiveAdaptiveCardExtensionStrings';
// import {
//   IAddaptiveAdaptiveCardExtensionProps,
//   IAddaptiveAdaptiveCardExtensionState
// } from '../AddaptiveAdaptiveCardExtension';

// import { sp } from '@pnp/sp/presets/all';

// export interface IQuickViewData {
//   title: string;
//   subTitle: string;
//   errorMessage?: string;
//   isLoading: boolean;
// }

// export class QuickView extends BaseAdaptiveCardQuickView<
//   IAddaptiveAdaptiveCardExtensionProps,
//   IAddaptiveAdaptiveCardExtensionState,
//   IQuickViewData
// > {
//   public constructor() {
//     super();
//     sp.setup({
//       spfxContext: this.context
//     });
//   }

//   public get data(): IQuickViewData {
//     return {
//       title: strings.Title,
//       subTitle: strings.SubTitle,
//       errorMessage: this.state.errorMessage,
//       isLoading: this.state.isLoading ?? false
//     };
//   }

//   public get template(): ISPFxAdaptiveCard {
//     return require('./template/QuickViewTemplate.json');
//   }

//   public async onAction(action: IActionArguments): Promise<void> {
//     if (action.type !== 'Submit') return;

//     const { action: actionType, Title, Name, Email } = action.data;

//     if (actionType === 'submitUserData') {
//       if (!Title || !Name || !Email) {
//         this.setState({ errorMessage: 'Please fill in all fields.' });
//         return;
//       }

//       this.setState({ isLoading: true, errorMessage: undefined });

//       try {
//         await sp.web.lists.getByTitle('UserData').items.add({
//           Title,
//           Name,
//           Email
//         });

//         this.quickViewNavigator.close();
//         alert('Data saved successfully!');
//       } catch (error: unknown) {
//         let errorMessage = 'An unknown error occurred.';
//         if (error instanceof Error) {
//           errorMessage = error.message;
//         }
//         this.setState({
//           errorMessage: `Failed to save data: ${errorMessage}`,
//           isLoading: false
//         });
//       }
//     } else if (actionType === 'cancel') {
//       this.quickViewNavigator.close();
//     }
//   }
// }


import {
  ISPFxAdaptiveCard,
  BaseAdaptiveCardQuickView,
  IActionArguments
} from '@microsoft/sp-adaptive-card-extension-base';

import * as strings from 'AddaptiveAdaptiveCardExtensionStrings';
import {
  IAddaptiveAdaptiveCardExtensionProps,
  IAddaptiveAdaptiveCardExtensionState
} from '../AddaptiveAdaptiveCardExtension';

import { sp } from '@pnp/sp/presets/all';

export interface IQuickViewData {
  title: string;
  subTitle: string;
  errorMessage?: string;
  isLoading: boolean;
}

export class QuickView extends BaseAdaptiveCardQuickView<
  IAddaptiveAdaptiveCardExtensionProps,
  IAddaptiveAdaptiveCardExtensionState,
  IQuickViewData
> {
  public get data(): IQuickViewData {
    return {
      title: strings.Title,
      subTitle: strings.SubTitle,
      errorMessage: this.state.errorMessage,
      isLoading: this.state.isLoading ?? false
    };
  }

  public get template(): ISPFxAdaptiveCard {
    return require('./template/QuickViewTemplate.json');
  }

  public async onAction(action: IActionArguments): Promise<void> {
    if (action.type !== 'Submit') return;

    console.log("Submitted action data:", action.data);

    const { action: actionType, Title, Name, Email } = action.data;

    if (actionType === 'submitUserData') {
      if (!Title || !Name || !Email) {
        this.setState({ errorMessage: 'Please fill in all fields.' });
        return;
      }

      this.setState({ isLoading: true, errorMessage: undefined });

      try {
        // ✅ Correct internal SharePoint column names
        await sp.web.lists.getByTitle('UserData1').items.add({
          Title: Title,
          Name: Name,
          Email: Email
        });

        this.quickViewNavigator.close();
        alert('Data saved successfully!');
      } catch (error: unknown) {
        let errorMessage = 'An unknown error occurred.';
        if (error instanceof Error) {
          errorMessage = error.message;
        } else if ((error as any)?.data?.odata?.error?.message?.value) {
          errorMessage = (error as any).data.odata.error.message.value;
        }

        console.error("Error saving to SharePoint list:", error);

        this.setState({
          errorMessage: `Failed to save data: ${errorMessage}`,
          isLoading: false
        });
      }
    } else if (actionType === 'cancel') {
      this.quickViewNavigator.close();
    }
  }
}
