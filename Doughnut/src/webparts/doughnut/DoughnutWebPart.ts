import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'DoughnutWebPartStrings';
import Doughnut from './components/Doughnut';
import { IDoughnutProps } from './components/IDoughnutProps';

export interface IDoughnutWebPartProps {
  description: string;
}

export default class DoughnutWebPart extends BaseClientSideWebPart<IDoughnutWebPartProps> {


  // Render method to create and render the React component
  public render(): void {
    // Create the Doughnut component and pass the 'description' prop
    const element: React.ReactElement<IDoughnutProps> = React.createElement(
      Doughnut,
      {
        description: this.properties.description  // Pass the description from the Web Part property pane
      }
    );

    // Render the component
    ReactDom.render(element, this.domElement);
  }

  // Initialize the web part
  

  // Clean up when the web part is disposed of
  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  // Return the data version
  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  // Configure the property pane for the web part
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
                  label: strings.DescriptionFieldLabel  // Label for the description field
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
