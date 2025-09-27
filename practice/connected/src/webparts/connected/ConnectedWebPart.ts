import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'ConnectedWebPartStrings';
import Connected from './components/Connected';
import { IConnectedProps } from './components/IConnectedProps';

import {
  IDynamicDataPropertyDefinition,
  IDynamicDataCallables
} from '@microsoft/sp-dynamic-data';

export interface IConnectedWebPartProps {
  description: string;
  selectedCountry: string;
}

export default class ConnectedWebPart extends BaseClientSideWebPart<IConnectedWebPartProps> implements IDynamicDataCallables {

  private _selectedCountry: string = '';

  public onInit(): Promise<void> {
    this._selectedCountry = this.properties.selectedCountry || '';
    // Initialize this web part as a dynamic data source
    this.context.dynamicDataSourceManager.initializeSource(this);
    return Promise.resolve();
  }

  private _onCountrySelected = (country: string): void => {
    this._selectedCountry = country;
    this.properties.selectedCountry = country;

    // Notify connected consumers that the selectedCountry property has changed
    this.context.dynamicDataSourceManager.notifyPropertyChanged('selectedCountry');
    
    // Re-render the web part UI
    this.render();
  };

  public render(): void {
    const element: React.ReactElement<IConnectedProps> = React.createElement(
      Connected,
      {
        selectedCountry: this._selectedCountry,
        onCountrySelected: this._onCountrySelected
      }
    );

    ReactDom.render(element, this.domElement);
  }

  // Implement dynamic data source interface

  /**
   * Return property definitions (the dynamic properties you want to expose)
   */
  public getPropertyDefinitions(): ReadonlyArray<IDynamicDataPropertyDefinition> {
    return [
      {
        id: 'selectedCountry',
        title: 'Selected Country'
      }
    ];
  }

  /**
   * Return the current value of the property for consumers
   */
  public getPropertyValue(propertyId: string): string {
    if (propertyId === 'selectedCountry') {
      return this._selectedCountry;
    }
    throw new Error('Property not found');
  }

  /**
   * Return the data source (this web part itself)
   */
  public get dataSource(): IDynamicDataCallables {
    return this;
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
