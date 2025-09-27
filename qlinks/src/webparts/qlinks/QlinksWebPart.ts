import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'QlinksWebPartStrings';
import Qlinks from './components/Qlinks';
import { IQlinksProps } from './components/IQlinksProps';

export interface IQlinksWebPartProps {
  description: string;
}

export default class QlinksWebPart extends BaseClientSideWebPart<IQlinksWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IQlinksProps> = React.createElement(
      Qlinks,
      {
        description: this.properties.description // ✅ Pass prop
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
