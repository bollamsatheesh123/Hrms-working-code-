import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'SalarygenerateWebPartStrings';
import Salarygenerate from './components/Salarygenerate';
import { ISalarygenerateProps } from './components/ISalarygenerateProps';

import { sp } from '@pnp/sp/presets/all';

export interface ISalarygenerateWebPartProps {
  description: string;
}

export default class SalarygenerateWebPart extends BaseClientSideWebPart<ISalarygenerateWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(() => {
      // Configure PnPjs with context
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  public render(): void {
    const element: React.ReactElement<ISalarygenerateProps> = React.createElement(
      Salarygenerate,
      {
        description: this.properties.description,
        context: this.context // pass context down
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
