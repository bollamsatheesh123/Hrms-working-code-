// // import * as React from 'react';
// // import * as ReactDom from 'react-dom';
// // import { Version } from '@microsoft/sp-core-library';
// // import {
// //   IPropertyPaneConfiguration,
// //   PropertyPaneTextField
// // } from '@microsoft/sp-property-pane';
// // import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

// // import * as strings from 'CardcountWebPartStrings';
// // import Cardcount from './components/Cardcount';
// // import { ICardcountProps } from './components/ICardcountProps';

// // export interface ICardcountWebPartProps {
// //   description: string;
// // }

// // export default class CardcountWebPart extends BaseClientSideWebPart<ICardcountWebPartProps> {

// //   public render(): void {
// //     const element: React.ReactElement<ICardcountProps> = React.createElement(
// //       Cardcount,
// //       {
// //         description: this.properties.description
// //       }
// //     );

// //     ReactDom.render(element, this.domElement);
// //   }

// //   // Removed _getEnvironmentMessage since it's not necessary for the functionality
// //   protected onInit(): Promise<void> {
// //     return Promise.resolve();  // You can return a resolved promise if nothing is needed here
// //   }

// //   protected onDispose(): void {
// //     ReactDom.unmountComponentAtNode(this.domElement);
// //   }

// //   protected get dataVersion(): Version {
// //     return Version.parse('1.0');
// //   }

// //   protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
// //     return {
// //       pages: [
// //         {
// //           header: {
// //             description: strings.PropertyPaneDescription
// //           },
// //           groups: [
// //             {
// //               groupName: strings.BasicGroupName,
// //               groupFields: [
// //                 PropertyPaneTextField('description', {
// //                   label: strings.DescriptionFieldLabel
// //                 })
// //               ]
// //             }
// //           ]
// //         }
// //       ]
// //     };
// //   }
// // }


// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { Version } from '@microsoft/sp-core-library';
// import {
//   IPropertyPaneConfiguration,
//   PropertyPaneTextField
// } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

// import * as strings from 'CardcountWebPartStrings';
// import Cardcount from './components/Cardcount';
// import { ICardcountProps } from './components/ICardcountProps';

// export interface ICardcountWebPartProps {
//   description: string;
//   Siteurl: string;
//   ListName: string;
// }

// export default class CardcountWebPart extends BaseClientSideWebPart<ICardcountWebPartProps> {

//   public render(): void {
//     const element: React.ReactElement<ICardcountProps> = React.createElement(
//       Cardcount,
//       {
//         description: this.properties.description,
//         Siteurl: this.context.pageContext.web.absoluteUrl,
//         ListName: "ProductList",
//         context: this.context // ✅ Correct property name
//       }
//     );

//     ReactDom.render(element, this.domElement);
//   }

//   protected onInit(): Promise<void> {
//     return Promise.resolve();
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
import * as strings from 'CardcountWebPartStrings';

import Cardcount from './components/Cardcount';
import { ICardcountProps } from './components/ICardcountProps';

import { sp } from '@pnp/sp/presets/all';

export interface ICardcountWebPartProps {
  description: string;
}

export default class CardcountWebPart extends BaseClientSideWebPart<ICardcountWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  public render(): void {
    const element: React.ReactElement<ICardcountProps> = React.createElement(
      Cardcount,
      {
        context: this.context,
        siteUrl: this.context.pageContext.web.absoluteUrl,
        listName: "ProductList"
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
