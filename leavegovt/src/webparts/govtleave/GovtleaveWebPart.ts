import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'GovtleaveWebPartStrings';
import Govtleave from './components/Govtleave';
import { IGovtleaveProps } from './components/IGovtleaveProps';

export interface IGovtleaveWebPartProps {
  description: string;
}

export default class GovtleaveWebPart extends BaseClientSideWebPart<IGovtleaveWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IGovtleaveProps> = React.createElement(
      Govtleave,
      {
        context: this.context // ✅ Pass context here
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
