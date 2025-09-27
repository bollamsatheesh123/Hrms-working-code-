import {
  BaseAdaptiveCardQuickView,
  ISPFxAdaptiveCard,
  ISubmitAction
} from '@microsoft/sp-adaptive-card-extension-base';
import {
  IAdaptiveAdaptiveCardExtensionProps,
  IAdaptiveAdaptiveCardExtensionState
} from '../AdaptiveAdaptiveCardExtension';
import { SPHttpClient } from '@microsoft/sp-http';

export interface IQuickViewData {}

export class QuickView extends BaseAdaptiveCardQuickView<
  IAdaptiveAdaptiveCardExtensionProps,
  IAdaptiveAdaptiveCardExtensionState,
  IQuickViewData
> {
  // Provide data bindings if needed (empty here)
  public get data(): IQuickViewData {
    return {};
  }

  // Return different templates depending on whether form is shown
  public get template(): ISPFxAdaptiveCard {
    return this.state.showForm
      ? require('./template/QuickViewFormTemplate.json')
      : require('./template/QuickViewStartTemplate.json');
  }

  // Handle Adaptive Card actions (button clicks)
  public onAction(action: ISubmitAction): void {
    if (action.data?.action === 'showForm') {
      // Show the form with inputs
      this.setState({ showForm: true });
    } else if (action.data?.action === 'saveData') {
      // Extract input values
      const { title, name } = action.data;

      // Validate inputs (optional)
      if (!title || !name) {
        alert('Please enter both Title and Name.');
        return;
      }

      // Call method to save data to SharePoint
      this._saveToSharePoint(title, name);
    }
  }

  // Save employee data to SharePoint list "Employee"
  private _saveToSharePoint(title: string, name: string): void {
    const item = {
      Title: title,
      Name: name // Make sure 'Name' is an internal field in your SharePoint list
    };

    this.context.spHttpClient
      .post(
        `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('Employee')/items`,
        SPHttpClient.configurations.v1,
        {
          headers: {
            Accept: 'application/json;odata=verbose',
            'Content-type': 'application/json;odata=verbose',
            'odata-version': ''
          },
          body: JSON.stringify(item)
        }
      )
      .then(response => {
        if (response.ok) {
          alert('Employee saved successfully!');
          this.setState({ showForm: false });
        } else {
          alert('Error saving employee. Please try again.');
        }
      })
      .catch(error => {
        alert(`Error saving employee: ${error.message}`);
      });
  }
}
