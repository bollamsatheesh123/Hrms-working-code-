import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import { sp } from '@pnp/sp';  // Only import sp, NOT ISPFXContext
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

import * as strings from 'GpendingWebPartStrings';
import Gpending from './components/Gpending';
import { IGpendingProps } from './components/IGpendingProps';

export interface IGpendingWebPartProps {
  description: string;
}

export default class GpendingWebPart extends BaseClientSideWebPart<IGpendingWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      // Cast this.context to any to avoid ISPFXContext typing issues
      sp.setup({
        spfxContext: this.context as any
      });
    });
  }

  public render(): void {
    const element: React.ReactElement<IGpendingProps> = React.createElement(
      Gpending,
      {
        sp: sp,
        description: this.properties.description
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


// In your web part file (GpendingWebPart.ts)

// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { Version } from '@microsoft/sp-core-library';
// import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

// import { sp } from '@pnp/sp';
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";

// import * as strings from 'GpendingWebPartStrings';
// import Gpending from './components/Gpending';
// import { IGpendingProps } from './components/IGpendingProps';

// export interface IGpendingWebPartProps {
//   description: string;
// }

// export default class GpendingWebPart extends BaseClientSideWebPart<IGpendingWebPartProps> {
//   public onInit(): Promise<void> {
//     return super.onInit().then(_ => {
//       sp.setup({
//         spfxContext: this.context as any
//       });
//     });
//   }

//   public render(): void {
//     const element: React.ReactElement<IGpendingProps> = React.createElement(
//       Gpending,
//       {
//         sp: sp,
//         description: this.properties.description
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
//           header: { description: strings.PropertyPaneDescription },
//           groups: [
//             {
//               groupName: strings.BasicGroupName,
//               groupFields: [
//                 PropertyPaneTextField('description', { label: strings.DescriptionFieldLabel })
//               ]
//             }
//           ]
//         }
//       ]
//     };
//   }
// }
