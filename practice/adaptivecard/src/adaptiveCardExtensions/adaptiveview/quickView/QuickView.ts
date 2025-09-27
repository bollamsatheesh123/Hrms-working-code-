import { ISPFxAdaptiveCard, BaseAdaptiveCardQuickView } from '@microsoft/sp-adaptive-card-extension-base';
import * as strings from 'AdaptivecardAdaptiveCardExtensionStrings';

import {
  IAdaptivecardAdaptiveCardExtensionProps,
  IAdaptivecardAdaptiveCardExtensionState,
  QUICK_VIEW_REGISTRY_ID
} from '../AdaptivecardAdaptiveCardExtension';

import { SharePointService } from '../service/SharePointService';

export interface IQuickViewData {
  title: string;
  subTitle: string;
}

export class QuickView extends BaseAdaptiveCardQuickView<
  IAdaptivecardAdaptiveCardExtensionProps,
  IAdaptivecardAdaptiveCardExtensionState,
  IQuickViewData
> {
  public get data(): IQuickViewData {
    return {
      title: this.properties.title || 'Enter User Data',
      subTitle: 'Please fill out the form below'
    };
  }

  public get template(): ISPFxAdaptiveCard {
    return require('./template/QuickViewTemplate.json');
  }

  // Handle submit from Adaptive Card action
  public async onAction(action: any): Promise<void> {
    if (action && action.data && action.data.action === 'submitUserData') {
      const name = action.data.userName;
      const userTitle = action.data.userTitle;

      // Save to SharePoint list
      await SharePointService.saveUserData(this.context, {
        Title: name,
        Age: userTitle // Assuming Age column is used to store title, change as needed
      });

      // Update state and close quick view or give feedback
      this.setState({ name, userTitle });
      this.quickViewNavigator.replace(QUICK_VIEW_REGISTRY_ID); // or close view
    }
  }
}
