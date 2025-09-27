// import {
//   BaseComponentsCardView,
//   IDataVisualizationCardViewParameters,
//   LineChartCardView,
//   IExternalLinkCardAction,
//   IQuickViewCardAction,
//   IDataPoint,
// } from '@microsoft/sp-adaptive-card-extension-base';
// import {
//   IHelloWorldAdaptiveCardExtensionProps,
//   IHelloWorldAdaptiveCardExtensionState,
//   QUICK_VIEW_REGISTRY_ID,
// } from '../HelloWorldAdaptiveCardExtension';

// // Sample Data
// const seriesData : IDataPoint<Date>[] = [
//   {
//     x: new Date(2024, 1, 1),
//     y: 1000
//   },
//   {
//     x: new Date(2024, 2, 1),
//     y: 2400
//   },
//   {
//     x: new Date(2024, 3, 1),
//     y: 2000
//   },
//   {
//     x: new Date(2024, 4, 1),
//     y: 2900
//   },
//   {
//     x: new Date(2024, 5, 1),
//     y: 3000
//   },
//   {
//     x: new Date(2024, 6, 1),
//     y: 3100
//   }
// ];

// export class CardView extends BaseComponentsCardView<
//   IHelloWorldAdaptiveCardExtensionProps,
//   IHelloWorldAdaptiveCardExtensionState,
//   IDataVisualizationCardViewParameters
// > {
//   public get cardViewParameters(): IDataVisualizationCardViewParameters {
//     return LineChartCardView({
//       cardBar: {
//         componentName: 'cardBar',
//         title: this.properties.title
//       },
//       body: {
//         componentName: 'dataVisualization',
//         dataVisualizationKind: 'line',
//         series: [{
//             data: seriesData,
//             lastDataPointLabel: '3.2K'
//         }]
//       }
//     });
//   }

//   public get onCardSelection(): IQuickViewCardAction | IExternalLinkCardAction | undefined {
//     return {
//       type: 'QuickView',
//       parameters: {
//         view: QUICK_VIEW_REGISTRY_ID
//       }
//     };
//   }
// }



//chat gpt code


// import {
//   BaseComponentsCardView,
//   IDataVisualizationCardViewParameters,
//   LineChartCardView,
//   IExternalLinkCardAction,
//   IQuickViewCardAction,
//   IDataPoint,
// } from '@microsoft/sp-adaptive-card-extension-base';
// import {
//   IHelloWorldAdaptiveCardExtensionProps,
//   IHelloWorldAdaptiveCardExtensionState,
//   QUICK_VIEW_REGISTRY_ID,
// } from '../HelloWorldAdaptiveCardExtension';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

// export class CardView extends BaseComponentsCardView<
//   IHelloWorldAdaptiveCardExtensionProps,
//   IHelloWorldAdaptiveCardExtensionState,
//   IDataVisualizationCardViewParameters
// > {
//   private dynamicSeriesData: IDataPoint<Date>[] = [];

//   public async onInit(): Promise<void> {
//     await this.fetchData(); // Fetch data during initialization
//   }

//   private async fetchData(): Promise<void> {
//     const response: SPHttpClientResponse = await this.context.spHttpClient.get(
//       `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('GraphData')/items?$select=DateField,ValueField`,
//       SPHttpClient.configurations.v1
//     );

//     if (!response.ok) {
//       console.error("Error fetching data from SharePoint list");
//       return;
//     }

//     const data = await response.json();
//     this.dynamicSeriesData = data.value.map((item: { DateField: string; ValueField: number }) => ({
//       x: new Date(item.DateField),
//       y: item.ValueField
//     }));

//     this.updateCard(); // Trigger an update after fetching data
//   }

//   protected updateCard(): void {
//     this.setState({}); // Trigger a re-render by setting an empty state
//   }

//   public get cardViewParameters(): IDataVisualizationCardViewParameters {
//     return LineChartCardView({
//       cardBar: {
//         componentName: 'cardBar',
//         title: this.properties.title,
//       },
//       body: {
//         componentName: 'dataVisualization',
//         dataVisualizationKind: 'line',
//         series: [{
//           data: this.dynamicSeriesData,
//           lastDataPointLabel: `${this.dynamicSeriesData.length > 0 ? this.dynamicSeriesData[this.dynamicSeriesData.length - 1].y : 0}`,
//         }],
//       },
//     });
//   }

//   public get onCardSelection(): IQuickViewCardAction | IExternalLinkCardAction | undefined {
//     return {
//       type: 'QuickView',
//       parameters: {
//         view: QUICK_VIEW_REGISTRY_ID,
//       },
//     };
//   }
// }


//chat code

// import {
//   BaseComponentsCardView,
//   IDataVisualizationCardViewParameters,
//   LineChartCardView,
//   IExternalLinkCardAction,
//   IQuickViewCardAction,
//   IDataPoint,
// } from '@microsoft/sp-adaptive-card-extension-base';
// //import { HelloWorldAdaptiveCardExtension, QUICK_VIEW_REGISTRY_ID } from './HelloWorldAdaptiveCardExtension';
// import { IHelloWorldAdaptiveCardExtensionProps, IHelloWorldAdaptiveCardExtensionState, QUICK_VIEW_REGISTRY_ID } from '../HelloWorldAdaptiveCardExtension';

// export class CardView extends BaseComponentsCardView<
//   IHelloWorldAdaptiveCardExtensionProps,
//   IHelloWorldAdaptiveCardExtensionState,
//   IDataVisualizationCardViewParameters
// > {
//   private seriesData: IDataPoint<Date>[];

//   constructor(seriesData: IDataPoint<Date>[]) {
//     super();
//     this.seriesData = seriesData;
//   }

//   public get cardViewParameters(): IDataVisualizationCardViewParameters {
//     return LineChartCardView({
//       cardBar: {
//         componentName: 'cardBar',
//         title: 'Sales Data'
//       },
//       body: {
//         componentName: 'dataVisualization',
//         dataVisualizationKind: 'line',
//         series: [{
//           data: this.seriesData,
//           lastDataPointLabel: this.seriesData.length ? `${this.seriesData[this.seriesData.length - 1].y}K` : '0'
//         }]
//       }
//     });
//   }

//   public get onCardSelection(): IQuickViewCardAction | IExternalLinkCardAction | undefined {
//     return {
//       type: 'QuickView',
//       parameters: {
//         view: QUICK_VIEW_REGISTRY_ID
//       }
//     };
//   }
// }
//chat code

import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import { IHelloWorldAdaptiveCardExtensionProps, IHelloWorldAdaptiveCardExtensionState } from './HelloWorldAdaptiveCardExtension';
import { sp } from '@pnp/sp';
import { CardView } from './cardView/CardView'; // Ensure this path is correct
import { IDataPoint } from '@microsoft/sp-adaptive-card-extension-base';

export interface IHelloWorldAdaptiveCardExtensionProps {
  title: string;
}

export interface IHelloWorldAdaptiveCardExtensionState {
  items: IDataPoint<Date>[]; // Dynamic data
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
      x: new Date(item.Date), // Adjust according to your column name
      y: item.Value // Adjust according to your column name
    }));

    this.setState({ items: seriesData });
  }

  public get cardView(): CardView {
    return new CardView(this.state.items);
  }
}
export { CardView };

