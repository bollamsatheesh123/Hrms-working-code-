// import { ISPFxAdaptiveCard, BaseAdaptiveCardQuickView } from '@microsoft/sp-adaptive-card-extension-base';
// import * as strings from 'AdaptiveAdaptiveCardExtensionStrings';
// import {
//   IAdaptiveAdaptiveCardExtensionProps,
//   IAdaptiveAdaptiveCardExtensionState
// } from '../AdaptiveAdaptiveCardExtension';

// export interface IQuickViewData {
//   subTitle: string;
//   title: string;
// }

// export class QuickView extends BaseAdaptiveCardQuickView<
//   IAdaptiveAdaptiveCardExtensionProps,
//   IAdaptiveAdaptiveCardExtensionState,
//   IQuickViewData
// > {
//   public get data(): IQuickViewData {
//     return {
//       subTitle: strings.SubTitle,
//       title: strings.Title
//     };
//   }

//   public get template(): ISPFxAdaptiveCard {
//     return require('./template/QuickViewTemplate.json');
//   }
// }


// ✅ NEW: Use BaseAdaptiveCardQuickView





import {
  BaseAdaptiveCardQuickView,
  ISubmitActionArguments
} from '@microsoft/sp-adaptive-card-extension-base';

import template from '../template.json';

import { IAdaptiveAdaptiveCardExtensionProps, IAdaptiveAdaptiveCardExtensionState } from '../AdaptiveAdaptiveCardExtension';
import { sp } from "@pnp/sp/presets/all";

export class QuickView extends BaseAdaptiveCardQuickView<
  IAdaptiveAdaptiveCardExtensionProps,
  IAdaptiveAdaptiveCardExtensionState
> {
  public get data(): any {
    return {
      title: "Submit Employee Details"
    };
  }

  public get template(): any {
    return template;
  }

  public async onAction(action: ISubmitActionArguments): Promise<void> {
    if (action.type === 'Submit') {
      const { username, role, description } = action.data;

      try {
        await sp.web.lists.getByTitle("EmployeeList1").items.add({
          Title: username,
          Role: role,
          Description: description
        });

        alert("User added successfully!");
      } catch (err) {
        console.error("Error saving user data:", err);
        alert("Failed to save user.");
      }
    }
  }
}


