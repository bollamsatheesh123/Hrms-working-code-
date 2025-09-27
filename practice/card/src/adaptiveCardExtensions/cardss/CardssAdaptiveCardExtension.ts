// import type { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
// import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
// import { CardView } from './cardView/CardView';
// import { QuickView } from './quickView/QuickView';
// import { CardssPropertyPane } from './CardssPropertyPane';

// export interface ICardssAdaptiveCardExtensionProps {
//   title: string;
// }

// export interface ICardssAdaptiveCardExtensionState {
// }

// const CARD_VIEW_REGISTRY_ID: string = 'Cardss_CARD_VIEW';
// export const QUICK_VIEW_REGISTRY_ID: string = 'Cardss_QUICK_VIEW';

// export default class CardssAdaptiveCardExtension extends BaseAdaptiveCardExtension<
//   ICardssAdaptiveCardExtensionProps,
//   ICardssAdaptiveCardExtensionState
// > {
//   private _deferredPropertyPane: CardssPropertyPane;

//   public onInit(): Promise<void> {
//     this.state = { };

//     // registers the card view to be shown in a dashboard
//     this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());
//     // registers the quick view to open via QuickView action
//     this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

//     return Promise.resolve();
//   }

//   protected async loadPropertyPaneResources(): Promise<void> {
//     const component = await import(
//       /* webpackChunkName: 'Cardss-property-pane'*/
//       './CardssPropertyPane'
//     );
//     this._deferredPropertyPane = new component.CardssPropertyPane();
//   }

//   protected renderCard(): string | undefined {
//     return CARD_VIEW_REGISTRY_ID;
//   }

//   protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
//     return this._deferredPropertyPane?.getPropertyPaneConfiguration();
//   }
// }


//chatgpt code


import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import type { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';

import { spfi } from '@pnp/sp';
import { SPFx } from '@pnp/sp/presets/all';

import { CardView } from './cardView/CardView';
import { QuickView } from './quickView/QuickView';
import { CardssPropertyPane } from './CardssPropertyPane';

export interface IUserDataItem {
  Title: string;
  Name: string;
}

export interface ICardssAdaptiveCardExtensionProps {
  title: string;
}

export interface ICardssAdaptiveCardExtensionState {
  items: IUserDataItem[];
}

const CARD_VIEW_REGISTRY_ID = 'Cardss_CARD_VIEW';
export const QUICK_VIEW_REGISTRY_ID = 'Cardss_QUICK_VIEW';

export default class CardssAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  ICardssAdaptiveCardExtensionProps,
  ICardssAdaptiveCardExtensionState
> {
  private _deferredPropertyPane: CardssPropertyPane;

  public async onInit(): Promise<void> {
    const sp = spfi().using(SPFx(this.context));
    const items = await sp.web.lists.getByTitle("UserData").items.select("Title", "Name")();

    this.state = {
      items: items || []
    };

    this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());
    this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

    return Promise.resolve();
  }

  protected async loadPropertyPaneResources(): Promise<void> {
    const component = await import('./CardssPropertyPane');
    this._deferredPropertyPane = new component.CardssPropertyPane();
  }

  protected renderCard(): string {
    return CARD_VIEW_REGISTRY_ID;
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return this._deferredPropertyPane?.getPropertyPaneConfiguration();
  }
}
