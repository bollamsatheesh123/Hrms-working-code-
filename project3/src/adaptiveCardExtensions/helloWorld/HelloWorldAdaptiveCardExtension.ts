// import { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
// import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
// import { CardView } from './cardView/CardView';
// import { HelloWorldPropertyPane } from './HelloWorldPropertyPane';
// import { QuickView } from './quickView/QuickView';

// export interface IHelloWorldAdaptiveCardExtensionProps {
//   title: string;
// }

// export interface IHelloWorldAdaptiveCardExtensionState {
// }

// const CARD_VIEW_REGISTRY_ID: string = 'HelloWorld_CARD_VIEW';
// export const QUICK_VIEW_REGISTRY_ID: string = 'HelloWorld_QUICK_VIEW';


// export default class HelloWorldAdaptiveCardExtension extends BaseAdaptiveCardExtension<
//   IHelloWorldAdaptiveCardExtensionProps,
//   IHelloWorldAdaptiveCardExtensionState
// > {
//   private _deferredPropertyPane: HelloWorldPropertyPane;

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
//       /* webpackChunkName: 'HelloWorld-property-pane'*/
//       './HelloWorldPropertyPane'
//     );
//     this._deferredPropertyPane = new component.HelloWorldPropertyPane();
//   }

//   protected renderCard(): string | undefined {
//     return CARD_VIEW_REGISTRY_ID;
//   }

//   protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
//     return this._deferredPropertyPane?.getPropertyPaneConfiguration();
//   }
// }




//chat gpt code

import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import { sp } from '@pnp/sp';
import { CardView } from './cardView/CardView'; // Correct path to CardView
import { IDataPoint } from '@microsoft/sp-adaptive-card-extension-base';

export interface IHelloWorldAdaptiveCardExtensionProps {
  title: string;
}

export interface IHelloWorldAdaptiveCardExtensionState {
  items: IDataPoint<Date>[];
}

export class HelloWorldAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  IHelloWorldAdaptiveCardExtensionProps,
  IHelloWorldAdaptiveCardExtensionState
> {
  public async onInit(): Promise<void> {
    await super.onInit();
    sp.setup({ spfxContext: this.context });

    const items = await sp.web.lists.getByTitle("SalesData").items.get();
    const seriesData: IDataPoint<Date>[] = items.map((item: any) => ({
      x: new Date(item.Date),
      y: item.Value
    }));

    this.setState({ items: seriesData });
  }

  public get cardView(): CardView {
    return new CardView(this.state.items);
  }
}
