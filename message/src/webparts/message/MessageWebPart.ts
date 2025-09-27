import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'MessageWebPartStrings';
import Message from './components/Message';
import { IMessageProps } from './components/IMessageProps';

export interface IMessageWebPartProps {
  description: string;
}

export default class MessageWebPart extends BaseClientSideWebPart<IMessageWebPartProps> {

  public render(): void {
    // Create a React element with the required props
    const element: React.ReactElement<IMessageProps> = React.createElement(
      Message,
      {
        description: this.properties.description,  // Pass the description from property pane
        context: this.context // Pass the context from SPFx
      }
    );

    // Render the element into the DOM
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
