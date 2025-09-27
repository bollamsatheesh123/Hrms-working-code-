import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'MonthpieWebPartStrings';
import Monthpie from './components/Monthpie';
import { IMonthpieProps } from './components/IMonthpieProps';
import { sp } from "@pnp/sp/presets/all";

export interface IMonthpieWebPartProps {
  description: string;
  siteUrl: string; // <-- Added property to pass site URL dynamically
}

export default class MonthpieWebPart extends BaseClientSideWebPart<IMonthpieWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      // Initialize PnPjs with the current SPFx context
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  public render(): void {
    const element: React.ReactElement<IMonthpieProps> = React.createElement(
      Monthpie,
      {
        description: this.properties.description,
        siteUrl: this.properties.siteUrl // <-- Pass site URL to React component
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
                }),
                PropertyPaneTextField('siteUrl', {
                  label: "Site URL for Holidays list",
                  description: "Enter relative URL like /sites/HRPortal"
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
