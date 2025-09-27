import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneDynamicFieldSet,
  PropertyPaneDynamicField
} from '@microsoft/sp-property-pane';

import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'ConsumerWebPartStrings';
import Consumer from './components/Consumer';
import { IConsumerProps } from './components/IConsumerProps';

export interface IConsumerWebPartProps {
  description: string;
  selectedCountrySource: any;
}

export default class ConsumerWebPart extends BaseClientSideWebPart<IConsumerWebPartProps> {

  private _onPropertyChanged = (): void => {
    this.render();
  };

  public onInit(): Promise<void> {
    // Register change listener if source is connected
    if (this.properties.selectedCountrySource?.setReference) {
      this.properties.selectedCountrySource.register(this._onPropertyChanged);
    }
    return Promise.resolve();
  }

  public render(): void {
    const selectedCountry: string =
      this.properties.selectedCountrySource?.tryGetValue?.() || '';

    const element: React.ReactElement<IConsumerProps> = React.createElement(Consumer, {
      selectedCountry
    });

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
              groupName: 'Country Provider Connection',
              groupFields: [
                PropertyPaneDynamicFieldSet({
                  label: 'Connect to Provider',
                  fields: [
                    PropertyPaneDynamicField('selectedCountrySource', {
                      label: 'Select a country source'
                    })
                  ]
                })
              ]
            },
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
