import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'NewmonthslipsWebPartStrings';
import Newmonthslips from './components/Newmonthslips';
import { INewmonthslipsProps } from './components/INewmonthslipsProps';

import { sp } from '@pnp/sp/presets/all';

export interface INewmonthslipsWebPartProps {
  description: string;
}

export default class NewmonthslipsWebPart extends BaseClientSideWebPart<INewmonthslipsWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      // Setup PnP JS with SPFx context
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  public render(): void {
    const element: React.ReactElement<INewmonthslipsProps> = React.createElement(
      Newmonthslips,
      {
        description: this.properties.description,
        context: this.context // pass context if needed inside component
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
