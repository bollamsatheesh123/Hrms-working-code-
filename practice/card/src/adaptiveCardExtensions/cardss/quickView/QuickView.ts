// import { BaseQuickView } from '@microsoft/sp-adaptive-card-extension-base';

// import {
//   ICardssAdaptiveCardExtensionProps,
//   ICardssAdaptiveCardExtensionState
// } from '../CardssAdaptiveCardExtension';

// export class QuickView extends BaseQuickView<
//   ICardssAdaptiveCardExtensionProps,
//   ICardssAdaptiveCardExtensionState
// > {
//   public get data(): any {
//     return {};
//   }

//   public get template(): any {
//     const userItems = this.state.items.map(item => ({
//       type: 'TextBlock',
//       text: `${item.Title} - ${item.Name}`,
//       wrap: true
//     }));

//     return {
//       type: 'AdaptiveCard',
//       version: '1.5',
//       $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
//       body: [
//         {
//           type: 'TextBlock',
//           text: 'User List',
//           weight: 'Bolder',
//           size: 'Medium'
//         },
//         {
//           type: 'Container',
//           items: userItems
//         }
//       ]
//     };
//   }
// }



//chat code above are correct code


import { BaseQuickView } from '@microsoft/sp-adaptive-card-extension-base';

import {
  ICardssAdaptiveCardExtensionProps,
  ICardssAdaptiveCardExtensionState
} from '../CardssAdaptiveCardExtension';

export class QuickView extends BaseQuickView<
  ICardssAdaptiveCardExtensionProps,
  ICardssAdaptiveCardExtensionState
> {
  public get data(): any {
    return {};
  }

  public get template(): any {
    const userItems = this.state.items.map(item => ({
      type: 'TextBlock',
      text: `${item.Title} ---------->>> ${item.Name}`,
      wrap: true,
      color: 'green'  // light text for contrast on orange
    }));

    return {
      type: 'AdaptiveCard',
      version: '1.5',
      $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
      backgroundImage: {
        url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="green"/></svg>'
      },
      body: [
        {
          type: 'Container',
          bleed: true,
          spacing: 'None',
          items: [
            {
              type: 'TextBlock',
              text: 'User List',
              weight: 'Bolder',
              size: 'Medium',
              color: 'grey',
              wrap: true
            },
            ...userItems
          ]
        }
      ]
    };
  }
}
