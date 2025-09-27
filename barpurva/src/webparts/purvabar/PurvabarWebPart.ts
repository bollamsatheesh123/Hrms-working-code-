// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { Version } from '@microsoft/sp-core-library';
// import {
//   type IPropertyPaneConfiguration,
//   PropertyPaneTextField
// } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

// import * as strings from 'PurvabarWebPartStrings';
// import Purvabar from './components/Purvabar';
// import { IPurvabarProps } from './components/IPurvabarProps';

// export interface IPurvabarWebPartProps {
//   description: string;
// }

// export default class PurvabarWebPart extends BaseClientSideWebPart<IPurvabarWebPartProps> {

//   public render(): void {
//     const element: React.ReactElement<IPurvabarProps> = React.createElement(
//       Purvabar,
//       {
//         siteUrl: this.context.pageContext.web.absoluteUrl,
//         spHttpClient: this.context.spHttpClient
//       }
//     );

//     ReactDom.render(element, this.domElement);
//   }

//   protected onDispose(): void {
//     ReactDom.unmountComponentAtNode(this.domElement);
//   }

//   protected get dataVersion(): Version {
//     return Version.parse('1.0');
//   }

//   protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
//     return {
//       pages: [
//         {
//           header: {
//             description: strings.PropertyPaneDescription
//           },
//           groups: [
//             {
//               groupName: strings.BasicGroupName,
//               groupFields: [
//                 PropertyPaneTextField('description', {
//                   label: strings.DescriptionFieldLabel
//                 })
//               ]
//             }
//           ]
//         }
//       ]
//     };
//   }
// }


import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'PurvabarWebPartStrings';
import Purvabar from './components/Purvabar';
import { IPurvabarProps } from './components/IPurvabarProps';

export interface IPurvabarWebPartProps {
  description: string;
}

export default class PurvabarWebPart extends BaseClientSideWebPart<IPurvabarWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IPurvabarProps> = React.createElement(
      Purvabar,
      {
        siteUrl: this.context.pageContext.web.absoluteUrl,
        spHttpClient: this.context.spHttpClient
        // description: this.properties.description // Optional: Pass if needed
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
