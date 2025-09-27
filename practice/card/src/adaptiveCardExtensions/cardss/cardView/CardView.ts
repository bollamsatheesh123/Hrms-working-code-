// import {
//   BaseComponentsCardView,
//   ComponentsCardViewParameters,
//   BasicCardView,
//   IExternalLinkCardAction,
//   IQuickViewCardAction
// } from '@microsoft/sp-adaptive-card-extension-base';
// import * as strings from 'CardssAdaptiveCardExtensionStrings';
// import {
//   ICardssAdaptiveCardExtensionProps,
//   ICardssAdaptiveCardExtensionState,
//   QUICK_VIEW_REGISTRY_ID
// } from '../CardssAdaptiveCardExtension';

// export class CardView extends BaseComponentsCardView<
//   ICardssAdaptiveCardExtensionProps,
//   ICardssAdaptiveCardExtensionState,
//   ComponentsCardViewParameters
// > {
//   public get cardViewParameters(): ComponentsCardViewParameters {
//     return BasicCardView({
//       cardBar: {
//         componentName: 'cardBar',
//         title: this.properties.title
//       },
//       header: {
//         componentName: 'text',
//         text: strings.PrimaryText
//       },
//       footer: {
//         componentName: 'cardButton',
//         title: strings.QuickViewButton,
//         action: {
//           type: 'QuickView',
//           parameters: {
//             view: QUICK_VIEW_REGISTRY_ID
//           }
//         }
//       }
//     });
//   }

//   public get onCardSelection(): IQuickViewCardAction | IExternalLinkCardAction | undefined {
//     return {
//       type: 'ExternalLink',
//       parameters: {
//         target: 'https://chatgpt.com/'
//       }
//     };
//   }
// }

// gpt code 

// import {
//   BaseComponentsCardView,
//   ComponentsCardViewParameters,
//   BasicCardView,
//   IExternalLinkCardAction,
//   IQuickViewCardAction
// } from '@microsoft/sp-adaptive-card-extension-base';

// import * as strings from 'CardssAdaptiveCardExtensionStrings';
// import {
//   ICardssAdaptiveCardExtensionProps,
//   ICardssAdaptiveCardExtensionState,
//   QUICK_VIEW_REGISTRY_ID
// } from '../CardssAdaptiveCardExtension';

// export class CardView extends BaseComponentsCardView<
//   ICardssAdaptiveCardExtensionProps,
//   ICardssAdaptiveCardExtensionState,
//   ComponentsCardViewParameters
// > {
//   public get cardViewParameters(): ComponentsCardViewParameters {
//     const firstUser = this.state.items && this.state.items.length > 0
//       ? `${this.state.items[0].Title} - ${this.state.items[0].Name}`
//       : 'No user data available';

//     return BasicCardView({
//       cardBar: {
//         componentName: 'cardBar',
//         title: this.properties.title || 'User Data'
//       },
//       header: {
//         componentName: 'text',
//         text: firstUser
//       },
//       footer: {
//         componentName: 'cardButton',
//         title: strings.QuickViewButton || 'View All',
//         action: {
//           type: 'QuickView',
//           parameters: {
//             view: QUICK_VIEW_REGISTRY_ID
//           }
//         }
//       }
//     });
//   }

//   public get onCardSelection(): IQuickViewCardAction | IExternalLinkCardAction | undefined {
//     return {
//       type: 'QuickView', // Updated to show QuickView on card click
//       parameters: {
//         view: QUICK_VIEW_REGISTRY_ID
//       }
//     };
//   }
// }

import {
  BaseComponentsCardView,
  ComponentsCardViewParameters,
  BasicCardView,
  IQuickViewCardAction
} from '@microsoft/sp-adaptive-card-extension-base';

import {
  ICardssAdaptiveCardExtensionProps,
  ICardssAdaptiveCardExtensionState
} from '../CardssAdaptiveCardExtension';

import { QUICK_VIEW_REGISTRY_ID } from '../CardssAdaptiveCardExtension';

export class CardView extends BaseComponentsCardView<
  ICardssAdaptiveCardExtensionProps,
  ICardssAdaptiveCardExtensionState,
  ComponentsCardViewParameters
> {
  public get cardViewParameters(): ComponentsCardViewParameters {
    const firstUser = this.state.items?.[0];
    const headerText = firstUser ? `${firstUser.Title} - ${firstUser.Name}` : 'No user data';

    return BasicCardView({
      cardBar: { componentName: 'cardBar', title: this.properties.title },
      header: { componentName: 'text', text: headerText },
      footer: {
        componentName: 'cardButton',
        title: 'View All',
        action: {
          type: 'QuickView',
          parameters: { view: QUICK_VIEW_REGISTRY_ID }
        }
      }
    });
  }

  public get onCardSelection(): IQuickViewCardAction {
    return {
      type: 'QuickView',
      parameters: { view: QUICK_VIEW_REGISTRY_ID }
    };
  }
}
