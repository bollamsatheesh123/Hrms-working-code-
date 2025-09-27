
import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'ChartmonthlyWebPartStrings';
import Chartmonthly from './components/Chartmonthly';
import { IChartmonthlyProps } from './components/IChartmonthlyProps';

// PnPjs imports
import { spfi, SPFx } from '@pnp/sp';

// ✅ Export a shared sp object
export let sp: ReturnType<typeof spfi> | undefined;

// ✅ Define the interface for WebPart properties
export interface IChartmonthlyWebPartProps {
  description: string;
}

export default class ChartmonthlyWebPart extends BaseClientSideWebPart<IChartmonthlyWebPartProps> {

  public async onInit(): Promise<void> {
    await super.onInit();

    // Only initialize PnPjs if running in SharePoint (not local workbench)
    if (this.context.pageContext) {
      sp = spfi().using(SPFx(this.context));
    } else {
      sp = undefined; // local workbench: skip SP calls
    }
  }

  public render(): void {
    const element: React.ReactElement<IChartmonthlyProps> = React.createElement(
      Chartmonthly,
      {
        description: this.properties.description,
        context: this.context
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
