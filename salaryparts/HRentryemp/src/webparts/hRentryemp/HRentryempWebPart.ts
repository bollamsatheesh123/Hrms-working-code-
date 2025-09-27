import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'HRentryempWebPartStrings';
import HRentryemp from './components/HRentryemp';
import { IHRentryempProps } from './components/IHRentryempProps';

import { sp } from "@pnp/sp/presets/all";

export interface IHRentryempWebPartProps {
  // add web part props here if needed
}

export default class HRentryempWebPart extends BaseClientSideWebPart<IHRentryempWebPartProps> {

  public async onInit(): Promise<void> {
    // Setup PnPjs with SPFx context
    sp.setup({
      spfxContext: this.context
    });
  }

  public render(): void {
    const element: React.ReactElement<IHRentryempProps> = React.createElement(
      HRentryemp,
      {
        context: this.context, // pass context to component
        absoluteUrl: this.context.pageContext.web.absoluteUrl // ✅ pass site absolute URL for PeoplePicker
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
          groups: []
        }
      ]
    };
  }
}
