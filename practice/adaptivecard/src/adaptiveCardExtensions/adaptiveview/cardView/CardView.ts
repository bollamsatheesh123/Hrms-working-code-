import {
  BaseBasicCardView,
  IBasicCardParameters,
  IQuickViewCardAction
} from '@microsoft/sp-adaptive-card-extension-base';

import {
  IAdaptivecardAdaptiveCardExtensionProps,
  IAdaptivecardAdaptiveCardExtensionState,
  QUICK_VIEW_REGISTRY_ID
} from '../AdaptivecardAdaptiveCardExtension';

export class CardView extends BaseBasicCardView<
  IAdaptivecardAdaptiveCardExtensionProps,
  IAdaptivecardAdaptiveCardExtensionState
> {
  public get data(): IBasicCardParameters {
    return {
      title: 'User Data Entry',
      primaryText: 'Click the button below to enter your name and title.',
      // no description property in IBasicCardParameters
      // footer is not used here for button
    };
  }

  public get onCardSelection(): IQuickViewCardAction {
    return {
      type: 'QuickView',
      parameters: {
        view: QUICK_VIEW_REGISTRY_ID
      }
    };
  }
}
