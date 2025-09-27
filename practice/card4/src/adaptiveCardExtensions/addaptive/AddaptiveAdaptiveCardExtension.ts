import type { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import { CardView } from './cardView/CardView';
import { QuickView } from './quickView/QuickView';
import { AddaptivePropertyPane } from './AddaptivePropertyPane';

export interface IAddaptiveAdaptiveCardExtensionProps {
  title: string;
}

export interface IAddaptiveAdaptiveCardExtensionState {
  isLoading?: boolean;
  errorMessage?: string;
}

const CARD_VIEW_REGISTRY_ID = 'Addaptive_CARD_VIEW';
export const QUICK_VIEW_REGISTRY_ID = 'Addaptive_QUICK_VIEW';

export default class AddaptiveAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  IAddaptiveAdaptiveCardExtensionProps,
  IAddaptiveAdaptiveCardExtensionState
> {
  private _deferredPropertyPane: AddaptivePropertyPane | undefined;

  public onInit(): Promise<void> {
    // Initialize state with default values for your new properties
    this.state = {
      isLoading: false,
      errorMessage: undefined
    };

    // Register the card view with its registry ID
    this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());

    // Register the quick view with its registry ID
    this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

    return Promise.resolve();
  }

  protected loadPropertyPaneResources(): Promise<void> {
    return import(
      /* webpackChunkName: 'Addaptive-property-pane' */
      './AddaptivePropertyPane'
    ).then(component => {
      this._deferredPropertyPane = new component.AddaptivePropertyPane();
    });
  }

  protected renderCard(): string | undefined {
    // Return the registered card view ID to render the card view
    return CARD_VIEW_REGISTRY_ID;
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    // Return property pane configuration or an empty object if undefined
    return this._deferredPropertyPane?.getPropertyPaneConfiguration() ?? { pages: [] };
  }
}
