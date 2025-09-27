// import {
//   BaseComponentsCardView,
//   ComponentsCardViewParameters,
//   BasicCardView,
//   IExternalLinkCardAction,
//   IQuickViewCardAction
// } from '@microsoft/sp-adaptive-card-extension-base';
// import * as strings from 'AdaptiveAdaptiveCardExtensionStrings';
// import {
//   IAdaptiveAdaptiveCardExtensionProps,
//   IAdaptiveAdaptiveCardExtensionState,
//   QUICK_VIEW_REGISTRY_ID
// } from '../AdaptiveAdaptiveCardExtension';

import { BaseComponentsCardView, BasicCardView, ComponentsCardViewParameters, IExternalLinkCardAction, IQuickViewCardAction } from "@microsoft/sp-adaptive-card-extension-base";
import * as strings from "AdaptiveAdaptiveCardExtensionStrings";
import { IAdaptiveAdaptiveCardExtensionProps, IAdaptiveAdaptiveCardExtensionState, QUICK_VIEW_REGISTRY_ID } from "../AdaptiveAdaptiveCardExtension";

// export class CardView extends BaseComponentsCardView<
//   IAdaptiveAdaptiveCardExtensionProps,
//   IAdaptiveAdaptiveCardExtensionState,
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
//         target: 'https://www.bing.com'
//       }
//     };
//   }
// }





export class CardView extends BaseComponentsCardView<
  IAdaptiveAdaptiveCardExtensionProps,
  IAdaptiveAdaptiveCardExtensionState,
  ComponentsCardViewParameters
> {
  private _properties: any;
  public get properties(): any {
    return this._properties;
  }
  public set properties(value: any) {
    this._properties = value;
  }
  public get cardCssClass(): string {
    return 'myCardBackground'; // your custom CSS class here
  }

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

  public get onCardSelection(): IQuickViewCardAction | IExternalLinkCardAction | undefined {
    return {
      type: 'ExternalLink',
      parameters: {
        target: 'https://www.bing.com'
      }
    };
  }
}
