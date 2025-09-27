import {
  BaseComponentsCardView,
  ComponentsCardViewParameters,
  BasicCardView,
  IQuickViewCardAction
} from '@microsoft/sp-adaptive-card-extension-base';
import * as strings from 'AddaptiveAdaptiveCardExtensionStrings';
import {
  IAddaptiveAdaptiveCardExtensionProps,
  IAddaptiveAdaptiveCardExtensionState,
  QUICK_VIEW_REGISTRY_ID
} from '../AddaptiveAdaptiveCardExtension';

export class CardView extends BaseComponentsCardView<
  IAddaptiveAdaptiveCardExtensionProps,
  IAddaptiveAdaptiveCardExtensionState,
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
        text: strings.PrimaryText // Customize this string in your `.loc` file
      },
      footer: {
        componentName: 'cardButton',
        title: strings.QuickViewButton, // e.g., "Open Form"
        action: {
          type: 'QuickView',
          parameters: {
            view: QUICK_VIEW_REGISTRY_ID
          }
        }
      }
    });
  }

  // Remove this if you don't want the card to redirect on click
  public get onCardSelection(): IQuickViewCardAction | undefined {
    return {
      type: 'QuickView',
      parameters: {
        view: QUICK_VIEW_REGISTRY_ID
      }
    };
  }
}
