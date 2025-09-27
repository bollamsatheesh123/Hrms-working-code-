import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'Leadership2WebPartStrings';
import Leadership2 from './components/Leadership2';
import { ILeadership2Props } from './components/ILeadership2Props';

import { sp } from '@pnp/sp/presets/all';

export interface ILeadership2WebPartProps {
  description: string;
}

export default class Leadership2WebPart extends BaseClientSideWebPart<ILeadership2WebPartProps> {

  /**
   * Initialize PnP JS
   */
  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  /**
   * Render the Leadership2 React component
   */
  public render(): void {
    const element: React.ReactElement<ILeadership2Props> = React.createElement(
      Leadership2,
      {
        description: this.properties.description
      }
    );

    ReactDom.render(element, this.domElement);
  }

  /**
   * Cleanup on disposal
   */
  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  /**
   * Return data version
   */
  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  /**
   * Property Pane Configuration
   */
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
