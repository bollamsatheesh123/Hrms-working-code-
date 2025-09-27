import {
  BaseComponentsCardView,
  ComponentsCardViewParameters,
  BasicCardView,
  IQuickViewCardAction
} from '@microsoft/sp-adaptive-card-extension-base';

import * as strings from 'Adaptive2AdaptiveCardExtensionStrings';
import {
  IAdaptive2AdaptiveCardExtensionProps,
  IAdaptive2AdaptiveCardExtensionState,
  QUICK_VIEW_REGISTRY_ID
} from '../Adaptive2AdaptiveCardExtension';

export class CardView extends BaseComponentsCardView<
  IAdaptive2AdaptiveCardExtensionProps,
  IAdaptive2AdaptiveCardExtensionState,
  ComponentsCardViewParameters
> {
  public get cardViewParameters(): ComponentsCardViewParameters {
    return BasicCardView({
      cardBar: {
        componentName: 'cardBar',
        title: this.properties.title
      },
      header: {
        componentName: 'text',
        text: strings.PrimaryText
      },
      footer: {
        componentName: 'cardButton',
        title: strings.QuickViewButton,
        action: {
          type: 'QuickView',
          parameters: {
            view: QUICK_VIEW_REGISTRY_ID
          }
        }
      }
    });
  }

  // Optional: Remove this if not needed
  public get onCardSelection(): IQuickViewCardAction | undefined {
    return {
      type: 'QuickView',
      parameters: {
        view: QUICK_VIEW_REGISTRY_ID
      }
    };
  }
}
