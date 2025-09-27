import type { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import { CardView } from './cardView/CardView';
import { QuickView } from './quickView/QuickView';
import { AdaptivecardPropertyPane } from './AdaptivecardPropertyPane';

export interface IAdaptivecardAdaptiveCardExtensionProps {
  title: string;
}

export interface IAdaptivecardAdaptiveCardExtensionState {
}

const CARD_VIEW_REGISTRY_ID: string = 'Adaptivecard_CARD_VIEW';
export const QUICK_VIEW_REGISTRY_ID: string = 'Adaptivecard_QUICK_VIEW';

export default class AdaptivecardAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  IAdaptivecardAdaptiveCardExtensionProps,
  IAdaptivecardAdaptiveCardExtensionState
> {
  private _deferredPropertyPane: AdaptivecardPropertyPane;

  public onInit(): Promise<void> {
    this.state = { };

    // registers the card view to be shown in a dashboard
    this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());
    // registers the quick view to open via QuickView action
    this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

    return Promise.resolve();
  }

  protected loadPropertyPaneResources(): Promise<void> {
    return import(
      /* webpackChunkName: 'Adaptivecard-property-pane'*/
      './AdaptivecardPropertyPane'
    )
      .then(
        (component) => {
          this._deferredPropertyPane = new component.AdaptivecardPropertyPane();
        }
      );
  }

  protected renderCard(): string | undefined {
    return CARD_VIEW_REGISTRY_ID;
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return this._deferredPropertyPane?.getPropertyPaneConfiguration();
  }
}
