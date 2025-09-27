import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import Hruser from './components/Hruser';
import { IHruserProps } from './components/IHruserProps';
import { initSP } from './pnpjsConfig'; // ✅ Make sure this is included

export interface IHruserWebPartProps {
  description: string;
  listUrl: string;
}

export default class HruserWebPart extends BaseClientSideWebPart<IHruserWebPartProps> {

  public async onInit(): Promise<void> {
    const _ = await super.onInit();
    initSP(this.context); // ✅ Initialize PnPjs here
  }

  public render(): void {
    const element: React.ReactElement<IHruserProps> = React.createElement(
      Hruser,
      {
        context: this.context,
        description: this.properties.description,
        listUrl: this.properties.listUrl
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
            description: "Configure your HR web part"
          },
          groups: [
            {
              groupName: "Settings",
              groupFields: [
                PropertyPaneTextField('description', {
                  label: "Web Part Description"
                }),
                PropertyPaneTextField('listUrl', {
                  label: "Salary List URL",
                  description: "Enter the SharePoint list URL where HR should be redirected"
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
