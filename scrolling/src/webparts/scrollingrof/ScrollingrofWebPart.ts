import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'ScrollingrofWebPartStrings';
import Scrollingrof from './components/Scrollingrof';
import { IScrollingrofProps } from './components/IScrollingrofProps';

import { sp } from "@pnp/sp/presets/all";  // Add PnP for SharePoint access

export interface IScrollingrofWebPartProps {
  description: string;
}

export default class ScrollingrofWebPart extends BaseClientSideWebPart<IScrollingrofWebPartProps> {

  protected onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  public async render(): Promise<void> {
    let messageText: string = 'Loading latest CEO message...';

    try {
      const items = await sp.web.lists.getByTitle("CEO Messages").items
        .orderBy("ID", false) // Order by ID descending
        .top(1)
        .get();

      if (items.length > 0) {
        messageText = items[0].Message || 'No message found.';
      } else {
        messageText = 'No messages in the list.';
      }
    } catch (error) {
      console.error("Error fetching CEO message:", error);
      messageText = 'Error loading message.';
    }

    const element: React.ReactElement<IScrollingrofProps> = React.createElement(
      Scrollingrof,
      {
        message: messageText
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
