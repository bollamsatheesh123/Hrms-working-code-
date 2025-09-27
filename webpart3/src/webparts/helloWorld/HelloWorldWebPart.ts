// import { Version } from '@microsoft/sp-core-library';
// import {
//   type IPropertyPaneConfiguration,
//   PropertyPaneTextField
// } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
// import type { IReadonlyTheme } from '@microsoft/sp-component-base';
// //import { escape } from '@microsoft/sp-lodash-subset';

// import styles from './HelloWorldWebPart.module.scss';
// import * as strings from 'HelloWorldWebPartStrings';

// export interface IHelloWorldWebPartProps {
//   description: string;
// }

// export default class HelloWorldWebPart extends BaseClientSideWebPart<IHelloWorldWebPartProps> {

//   private _isDarkTheme: boolean = false;
//   private _environmentMessage: string = '';

//   public render(): void {
//     this.domElement.innerHTML = `
//     <section class="${styles.helloWorld} ${!!this.context.sdks.microsoftTeams ? styles.teams : ''}">
//       <div class="${styles.welcome}">
//         <img alt="" src="${this._isDarkTheme ? require('./assets/welcome-dark.png') : require('./assets/welcome-light.png')}" class="${styles.welcomeImage}" />
//         <h2>Well done, satheesh!</h2>
//         <div>${this._environmentMessage}</div>
        
        
//       </div>
//       <div>
//         <h3>Welcome to SharePoint Framework!</h3>
        
          
//       </div>
//     </section>`;
//   }

//   protected onInit(): Promise<void> {
//     return this._getEnvironmentMessage().then(message => {
//       this._environmentMessage = message;
//     });
//   }



//   private _getEnvironmentMessage(): Promise<string> {
//     if (!!this.context.sdks.microsoftTeams) { // running in Teams, office.com or Outlook
//       return this.context.sdks.microsoftTeams.teamsJs.app.getContext()
//         .then(context => {
//           let environmentMessage: string = '';
//           switch (context.app.host.name) {
//             case 'Office': // running in Office
//               environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOffice : strings.AppOfficeEnvironment;
//               break;
//             case 'Outlook': // running in Outlook
//               environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOutlook : strings.AppOutlookEnvironment;
//               break;
//             case 'Teams': // running in Teams
//             case 'TeamsModern':
//               environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentTeams : strings.AppTeamsTabEnvironment;
//               break;
//             default:
//               environmentMessage = strings.UnknownEnvironment;
//           }

//           return environmentMessage;
//         });
//     }

//     return Promise.resolve(this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentSharePoint : strings.AppSharePointEnvironment);
//   }

//   protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
//     if (!currentTheme) {
//       return;
//     }

//     this._isDarkTheme = !!currentTheme.isInverted;
//     const {
//       semanticColors
//     } = currentTheme;

//     if (semanticColors) {
//       this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
//       this.domElement.style.setProperty('--link', semanticColors.link || null);
//       this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered || null);
//     }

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


import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import styles from './HelloWorldWebPart.module.scss';

export interface IHelloWorldWebPartProps {
  description: string;
}

export default class HelloWorldWebPart extends BaseClientSideWebPart<IHelloWorldWebPartProps> {

  public render(): void {
    this.domElement.innerHTML = `
      <section class="${styles.helloWorld}">
        <h2>Enter Student Information</h2>
        <div>
          <input type="text" id="titleInput" placeholder="Enter Title" />
          <br/><br/>
          <input type="text" id="nameInput" placeholder="Enter Name" />
          <br/><br/>
          <button id="submitButton">Submit</button>
        </div>
      </section>`;

    this.domElement.querySelector('#submitButton')?.addEventListener('click', () => this._submitData());
  }

  private _submitData(): void {
    const title = (document.getElementById('titleInput') as HTMLInputElement).value;
    const name = (document.getElementById('nameInput') as HTMLInputElement).value;

    if (!title || !name) {
      alert('Both Title and Name are required.');
      return;
    }

    const listName = 'Student Table'; // Ensure this matches exactly
    const entityType = 'SP.Data.Student_x0020_TableListItem'; // Ensure this matches exactly

    const item = {
      __metadata: { type: entityType },
      Title: title,
      Name: name // Ensure this matches the internal field name exactly
    };

    this.context.spHttpClient.post(
      `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${listName}')/items`,
      SPHttpClient.configurations.v1,
      {
        headers: {
          'Accept': 'application/json;odata=verbose',
          'Content-Type': 'application/json;odata=verbose',
          'odata-version': '4.0'
        },
        body: JSON.stringify(item)
      }
    )
    .then((response: SPHttpClientResponse) => {
      if (response.ok) {
        alert('Item added successfully!');
        (document.getElementById('titleInput') as HTMLInputElement).value = '';
        (document.getElementById('nameInput') as HTMLInputElement).value = '';
      } else {
        response.json().then(error => {
          const message = error?.error?.message?.value || 'Unknown error';
          alert(`Error: ${message}`);
          console.error('SharePoint error:', error);
        });
      }
    })
    .catch(error => {
      console.error('Network or API error:', error);
      alert('An error occurred while submitting the item.');
    });
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }
}
