import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'ConnectableWebPartStrings';
import Connectable from './components/Connectable';
import { IConnectableProps } from './components/IConnectableProps';

import {
  IDynamicDataCallables,
  IDynamicDataPropertyDefinition
} from '@microsoft/sp-dynamic-data';

export interface IConnectableWebPartProps {
  description: string;
}

export default class ConnectableWebPart extends BaseClientSideWebPart<IConnectableWebPartProps>
  implements IDynamicDataCallables {

  private _selectedValue: string = '';

  public onInit(): Promise<void> {
    // Register the web part as a dynamic data source
    this.context.dynamicDataSourceManager.initializeSource(this);
    return Promise.resolve();
  }

  public render(): void {
    const element: React.ReactElement<IConnectableProps> = React.createElement(
      Connectable,
      {
        dynamicDataSourceManager: this
      }
    );

    ReactDom.render(element, this.domElement);
  }

  // Method exposed to the React component to update the selected value
  public setSelectedValue(value: string): void {
    this._selectedValue = value;
    this.context.dynamicDataSourceManager.notifyPropertyChanged('selectedValue');
  }

  // Required methods for dynamic data source
  public getPropertyDefinitions(): ReadonlyArray<IDynamicDataPropertyDefinition> {
    return [
      {
        id: 'selectedValue',
        title: 'Selected Value'
      }
    ];
  }

  public getPropertyValue(propertyId: string): string {
    if (propertyId === 'selectedValue') {
      return this._selectedValue;
    }
    throw new Error(`Property "${propertyId}" not found`);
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
