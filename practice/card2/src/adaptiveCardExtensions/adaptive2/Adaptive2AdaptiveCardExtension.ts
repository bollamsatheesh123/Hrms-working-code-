import type { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import {
  BaseAdaptiveCardExtension
} from '@microsoft/sp-adaptive-card-extension-base';

import { CardView } from './cardView/CardView';
import { QuickView } from './quickView/QuickView';
import { Adaptive2PropertyPane } from './Adaptive2PropertyPane';

export interface IAdaptive2AdaptiveCardExtensionProps {
  title: string;
}

export interface IAdaptive2AdaptiveCardExtensionState {
  // Add any state values here if needed in future
}

// Unique IDs for views
const CARD_VIEW_REGISTRY_ID: string = 'Adaptive2_CARD_VIEW';
export const QUICK_VIEW_REGISTRY_ID: string = 'Adaptive2_QUICK_VIEW';

export default class Adaptive2AdaptiveCardExtension extends BaseAdaptiveCardExtension<
  IAdaptive2AdaptiveCardExtensionProps,
  IAdaptive2AdaptiveCardExtensionState
> {
  private _deferredPropertyPane: Adaptive2PropertyPane;

  public async onInit(): Promise<void> {
    this.state = {}; // Initialize state if needed later

    // Register main card view
    this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());

    // Register quick view
    this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

    return Promise.resolve();
  }

  protected async loadPropertyPaneResources(): Promise<void> {
    const component = await import(
      /* webpackChunkName: 'Adaptive2-property-pane' */
      './Adaptive2PropertyPane'
    );
    this._deferredPropertyPane = new component.Adaptive2PropertyPane();
  }

  protected renderCard(): string | undefined {
    return CARD_VIEW_REGISTRY_ID;
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return this._deferredPropertyPane?.getPropertyPaneConfiguration();
  }
}
