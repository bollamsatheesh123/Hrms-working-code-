import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';


import Empgovtc from './components/Empgovtc';
import { IEmpgovtcProps } from './components/IEmpgovtcProps';

export interface IEmpgovtcWebPartProps {
  location: string;
  apiKey: string;
}

export default class EmpgovtcWebPart extends BaseClientSideWebPart<IEmpgovtcWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IEmpgovtcProps> = React.createElement(
      Empgovtc,
      {
        location: this.properties.location,
        apiKey: this.properties.apiKey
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
            description: "Weather Web Part Settings"
          },
          groups: [
            {
              groupName: "Configuration",
              groupFields: [
                PropertyPaneTextField('location', {
                  label: "Enter City Name"
                }),
                PropertyPaneTextField('apiKey', {
                  label: "OpenWeatherMap API Key"
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
