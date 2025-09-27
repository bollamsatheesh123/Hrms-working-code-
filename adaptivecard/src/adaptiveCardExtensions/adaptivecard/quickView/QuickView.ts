import {
  BaseAdaptiveCardQuickView,
  IActionArguments,
  ISPFxAdaptiveCard
} from '@microsoft/sp-adaptive-card-extension-base';
import { sp } from '@pnp/sp/presets/all';

import {
  IAdaptivecardAdaptiveCardExtensionProps,
  IAdaptivecardAdaptiveCardExtensionState
} from '../AdaptivecardAdaptiveCardExtension';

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
      title: 'Enter your details',
      subTitle: 'Please fill in your name and title'
    };
  }

  public get template(): ISPFxAdaptiveCard {
    return require('./template/QuickViewTemplate.json');
  }

  public async onAction(action: IActionArguments): Promise<void> {
    if (action.type === 'Submit' && action.data.action === 'submitUserData') {
      const userName = action.data.userName;
      const userTitle = action.data.userTitle;

      try {
        await sp.web.lists.getByTitle('UserData').items.add({
          Title: userTitle, // Default Title column
          Name: userName    // Custom column "Name" in your list
        });

        this.quickViewNavigator.close();
        alert('Data saved successfully!');
      } catch (error) {
        console.error('Error saving data:', error);
        alert('Failed to save data.');
      }
    }
  }
}
