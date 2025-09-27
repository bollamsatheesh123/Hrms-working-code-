// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { Version } from '@microsoft/sp-core-library';
// import {
//   IPropertyPaneConfiguration,
//   PropertyPaneTextField
// } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

// import * as strings from 'PermisionpartWebPartStrings';
// import Permisionpart from './components/Permisionpart';
// import { IPermisionpartProps } from './components/IPermisionpartProps';

// import { sp } from "@pnp/sp/presets/all";

// export interface IPermisionpartWebPartProps {
//   description: string;
// }

// export default class PermisionpartWebPart extends BaseClientSideWebPart<IPermisionpartWebPartProps> {

//   public async onInit(): Promise<void> {
//     await super.onInit();
//     sp.setup({
//       spfxContext: this.context
//     });
//   }

//   public render(): void {
//     const element: React.ReactElement<IPermisionpartProps> = React.createElement(
//       Permisionpart,
//       {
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

import * as strings from 'PermisionpartWebPartStrings';
import Permisionpart from './components/Permisionpart';
import { IPermisionpartProps } from './components/IPermisionpartProps';

import { sp } from "@pnp/sp/presets/all";

export interface IPermisionpartWebPartProps {
  description: string;
}

export default class PermisionpartWebPart extends BaseClientSideWebPart<IPermisionpartWebPartProps> {

  public async onInit(): Promise<void> {
    await super.onInit();

    // Cast context to any to avoid type mismatch with msGraphClientFactory in SPFx 1.16+
    sp.setup({
      spfxContext: this.context as any
    });
  }

  public render(): void {
    const element: React.ReactElement<IPermisionpartProps> = React.createElement(
      Permisionpart,
      {
        description: this.properties.description,
        context: this.context  // Pass context to your React component if needed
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
