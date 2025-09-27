import {
  BaseComponentsCardView,
  IDataVisualizationCardViewParameters,
  BarChartCardView,
  IQuickViewCardAction,
  IExternalLinkCardAction,
  IDataPoint,
  IBarChartSeries
} from '@microsoft/sp-adaptive-card-extension-base';

import {
  IAdaptivegraphAdaptiveCardExtensionProps,
  IAdaptivegraphAdaptiveCardExtensionState,
  QUICK_VIEW_REGISTRY_ID
} from '../AdaptivegraphAdaptiveCardExtension';

export class CardView extends BaseComponentsCardView<
  IAdaptivegraphAdaptiveCardExtensionProps,
  IAdaptivegraphAdaptiveCardExtensionState,
  IDataVisualizationCardViewParameters
> {

  public get cardViewParameters(): IDataVisualizationCardViewParameters {
    const items = this.state.items || [];

    // Organize data by country (series)
    const dataByCountry: Record<string, IDataPoint<string>[]> = {};

    for (const item of items) {
      const country = item.Country;
      const year = item.Year?.toString();
      const population = item.Population;

      if (!country || !year || typeof population !== 'number') continue;

      if (!dataByCountry[country]) {
        dataByCountry[country] = [];
      }

      // X is the year (string), Y is population (number)
      dataByCountry[country].push({ x: year, y: population });
    }

    // Sort data points by year per country
    for (const country in dataByCountry) {
      dataByCountry[country].sort((a, b) => Number(a.x) - Number(b.x));
    }

    // Create up to 3 series for the BarChart
    const entries = Object.entries(dataByCountry).slice(0, 3);

    // Type requires exactly 3 series - fill with empty if less
    const series: [IBarChartSeries<string>, IBarChartSeries<string>, IBarChartSeries<string>] = [
      entries[0] || ['', []],
      entries[1] || ['', []],
      entries[2] || ['', []]
    ].map(([legend, data]) => ({
      legend,
      data
    })) as unknown as [IBarChartSeries<string>, IBarChartSeries<string>, IBarChartSeries<string>];

    return BarChartCardView({
      cardBar: {
        componentName: 'cardBar',
        title: this.properties.title || 'Population Bar Chart'
      },
      body: {
        componentName: 'dataVisualization',
        dataVisualizationKind: 'bar',
        series
      }
    });
  }

  public get onCardSelection(): IQuickViewCardAction | IExternalLinkCardAction | undefined {
    return {
      type: 'QuickView',
      parameters: {
        view: QUICK_VIEW_REGISTRY_ID
      }
    };
  }
}
