import { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import { CardView } from './cardView/CardView';
import { QuickView } from './quickView/QuickView';
import { AdaptivePropertyPane } from './AdaptivePropertyPane';

export interface IAdaptiveAdaptiveCardExtensionProps {}

export interface IAdaptiveAdaptiveCardExtensionState {
  showForm: boolean;
  
}

const CARD_VIEW_REGISTRY_ID = 'Adaptive_CARD_VIEW';
export const QUICK_VIEW_REGISTRY_ID = 'Adaptive_QUICK_VIEW';

export default class AdaptiveAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  IAdaptiveAdaptiveCardExtensionProps,
  IAdaptiveAdaptiveCardExtensionState
> {
  private _deferredPropertyPane: AdaptivePropertyPane;

  public onInit(): Promise<void> {
    this.state = { showForm: false };

    this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());
    this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

    return Promise.resolve();
  }

  protected loadPropertyPaneResources(): Promise<void> {
    return import('./AdaptivePropertyPane').then(component => {
      this._deferredPropertyPane = new component.AdaptivePropertyPane();
    });
  }

  protected renderCard(): string | undefined {
    return CARD_VIEW_REGISTRY_ID;
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return this._deferredPropertyPane?.getPropertyPaneConfiguration();
  }
}
