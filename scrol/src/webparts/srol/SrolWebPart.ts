import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'SrolWebPartStrings';
import Srol from './components/Srol';
import { ISrolProps } from './components/ISrolProps';

import { sp } from '@pnp/sp/presets/all';

export interface ISrolWebPartProps {
  description: string;
  listName: string;
}

export default class SrolWebPart extends BaseClientSideWebPart<ISrolWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  public render(): void {
    const listName = this.properties.listName && this.properties.listName.trim() !== '' ? this.properties.listName : "Message";

    const element: React.ReactElement<ISrolProps> = React.createElement(
      Srol,
      {
        description: this.properties.description,
        listName: listName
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
                }),
                PropertyPaneTextField('listName', {
                  label: "List Name",
                  placeholder: "Enter SharePoint list name (e.g., Message)"
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
