// DotgraphWebPart.ts
import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import * as strings from 'DotgraphWebPartStrings';
import Dotgraph from './components/Dotgraph';
import { IDotgraphProps } from './components/IDotgraphProps';
import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';

export interface IDotgraphWebPartProps {
  description: string;
  Siteurl: string;
  ListName: string;
}

export default class DotgraphWebPart extends BaseClientSideWebPart<IDotgraphWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IDotgraphProps> = React.createElement(
      Dotgraph,
      {
        Siteurl: this.properties.Siteurl,
        ListName: this.properties.ListName,
        context: this.context
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onInit(): Promise<void> {
    // This is where we can initialize any configurations if needed
    return super.onInit();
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
                PropertyPaneTextField('Siteurl', {
                  label: 'Site URL'
                }),
                PropertyPaneTextField('ListName', {
                  label: 'List Name'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
