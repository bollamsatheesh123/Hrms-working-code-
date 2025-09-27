import {
  BaseAdaptiveCardExtension
} from '@microsoft/sp-adaptive-card-extension-base';
import { sp } from '@pnp/sp/presets/all';
import { initializeIcons } from '@fluentui/react';

import { CardView } from './cardView/CardView';
import { QuickView } from './quickView/QuickView';
import { AdaptivegraphPropertyPane } from './AdaptivegraphPropertyPane';
import { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';

export interface IAdaptivegraphAdaptiveCardExtensionProps {
  title: string;
}

export interface IAdaptivegraphAdaptiveCardExtensionState {
  items: {
    Country: string;
    Year: number;
    Population: number;
  }[];
}

export const CARD_VIEW_ID = 'CARD_VIEW';
export const QUICK_VIEW_REGISTRY_ID = 'QUICK_VIEW';

export default class AdaptivegraphAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  IAdaptivegraphAdaptiveCardExtensionProps,
  IAdaptivegraphAdaptiveCardExtensionState
> {
  private _deferredPropertyPane: AdaptivegraphPropertyPane | undefined;

  public async onInit(): Promise<void> {
    initializeIcons(); // Initialize Fluent UI icons once

    sp.setup({ spfxContext: this.context });

    let items: { Country: any; Year: any; Population: any; }[] = [];

    try {
      const listItems = await sp.web.lists.getByTitle('Adaptivelist')
        .items.select('Title', 'Year', 'Population').get();

      items = listItems.map(item => ({
        Country: item.Title,
        Year: item.Year,
        Population: item.Population
      }));
    } catch (error) {
      console.error('Error loading list items:', error);
      // Fallback to empty or cached data if needed
    }

    this.state = { items };

    this.cardNavigator.register(CARD_VIEW_ID, () => new CardView());
    this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

    return Promise.resolve();
  }

  protected loadPropertyPaneResources(): Promise<void> {
    this._deferredPropertyPane = new AdaptivegraphPropertyPane();
    return Promise.resolve();
  }

  protected renderCard(): string {
    return CARD_VIEW_ID;
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return this._deferredPropertyPane!.getPropertyPaneConfiguration();
  }
}
