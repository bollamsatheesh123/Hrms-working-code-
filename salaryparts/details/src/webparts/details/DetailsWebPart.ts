import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { MSGraphClientV3 } from '@microsoft/sp-http';

import * as strings from 'DetailsWebPartStrings';
import Details from './components/Details';
import { IDetailsProps } from './components/IDetailsProps';

export interface IDetailsWebPartProps {
  description: string;
}

export default class DetailsWebPart extends BaseClientSideWebPart<IDetailsWebPartProps> {

  public render(): void {
    this.context.msGraphClientFactory
      .getClient('3')
      .then((client: MSGraphClientV3) => {
        client
          .api('/me')
          .select('displayName,jobTitle,department,mail')
          .get((error, user: any) => {
            if (error) {
              console.error('Graph API error:', error);
              return;
            }

            const element: React.ReactElement<IDetailsProps> = React.createElement(Details, {
              displayName: user.displayName || 'N/A',
              jobTitle: user.jobTitle || 'N/A',
              department: user.department || 'N/A',
              mail: user.mail || 'N/A'
            });

            ReactDom.render(element, this.domElement);
          });
      });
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
