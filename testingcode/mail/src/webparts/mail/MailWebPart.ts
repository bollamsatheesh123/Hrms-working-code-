import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import * as React from 'react';
import * as ReactDom from 'react-dom';
import Mail from './components/Mail';
import { IMailProps } from './components/IMailProps';

export interface IMailWebPartProps {
  description: string;
}

export default class MailWebPart extends BaseClientSideWebPart<IMailWebPartProps> {
  public render(): void {
    const element: React.ReactElement<IMailProps> = React.createElement(
      Mail,
      {
        context: this.context // ✅ Only pass this
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: "Mail Web Part"
          },
          groups: [
            {
              groupName: "Settings",
              groupFields: [
                PropertyPaneTextField('description', {
                  label: 'Description'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
