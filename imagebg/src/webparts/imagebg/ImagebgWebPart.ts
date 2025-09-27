import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'ImagebgWebPartStrings';
import Imagebg from './components/Imagebg';
import { IImagebgProps } from './components/IImagebgProps';

// ✅ Define props coming from property pane
export interface IImagebgWebPartProps {
  description: string;
}

export default class ImagebgWebPart extends BaseClientSideWebPart<IImagebgWebPartProps> {

  public onInit(): Promise<void> {
    // ✅ Setup PnP JS context
    return super.onInit().then(_ => {
      // Load PnP JS only here if needed
      // Or you can configure sp.setup in Imagebg.tsx directly using this.context
    });
  }

  public render(): void {
    const element: React.ReactElement<IImagebgProps> = React.createElement(
      Imagebg,
      {
        description: this.properties.description,
        context: this.context // 👈 Pass context if needed for PnP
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
