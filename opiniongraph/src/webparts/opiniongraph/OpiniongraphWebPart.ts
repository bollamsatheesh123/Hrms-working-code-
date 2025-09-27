import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'OpiniongraphWebPartStrings';
import Opiniongraph from './components/Opiniongraph';
import { IOpiniongraphProps } from './components/IOpiniongraphProps';

import { sp } from '@pnp/sp/presets/all';

export interface IOpiniongraphWebPartProps {
  description: string;
}

export default class OpiniongraphWebPart extends BaseClientSideWebPart<IOpiniongraphWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      // Setup PnPjs
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  public render(): void {
    const element: React.ReactElement<IOpiniongraphProps> = React.createElement(
      Opiniongraph,
      {
        context: this.context // Pass context as prop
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
