import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'HRdataWebPartStrings';
import HRdata from './components/HRdata';
import { IHRdataProps } from './components/IHRdataProps';

export interface IHRdataWebPartProps {
  description: string;
}

export default class HRdataWebPart extends BaseClientSideWebPart<IHRdataWebPartProps> {

  private jobTitle: string = '';

  protected async onInit(): Promise<void> {
    const graphClient = await this.context.msGraphClientFactory.getClient("3");
    try {
      const me = await graphClient.api('/me').select('jobTitle').get();
      this.jobTitle = me.jobTitle || '';
    } catch (error) {
      console.error("Failed to fetch job title from Microsoft Graph:", error);
      this.jobTitle = '';
    }
  }

  public render(): void {
    const element: React.ReactElement<IHRdataProps> = React.createElement(
      HRdata,
      {
        description: this.properties.description,
        displayName: this.context.pageContext.user.displayName,
        jobTitle: this.jobTitle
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
          header: {
            description: strings.PropertyPaneDescription
          },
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
