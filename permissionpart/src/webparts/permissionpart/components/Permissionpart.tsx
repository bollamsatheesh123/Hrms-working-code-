import * as React from 'react';
import styles from './Permissionpart.module.scss';
import type { IPermissionpartProps } from './IPermissionpartProps';

const userOptionsMap: Record<string, string[]> = {
  'TestUser413@sf71.onmicrosoft.com': ['ITDOCS', 'ITfiles', 'ITfolders','ITfolders1','ITfolders2','ITfolders3','ITfolders4','ITfolders5','ITfolders6'],
  'testuser001@sf71.onmicrosoft.com': ['HRfiles', 'HRfolders', 'HRdocs',]
};

const linkMap: Record<string, string> = {
  ITDOCS: 'https://sf71.sharepoint.com/sites/YourSite/ITDOCS',
  ITfiles: 'https://sf71.sharepoint.com/sites/YourSite/ITfiles',
  ITfolders: 'https://sf71.sharepoint.com/sites/YourSite/ITfolders',
  ITfolders1: 'https://sf71.sharepoint.com/sites/YourSite/ITfolders',
  ITfolders2: 'https://sf71.sharepoint.com/sites/YourSite/ITfolders',
  ITfolders3: 'https://sf71.sharepoint.com/sites/YourSite/ITfolders',
  ITfolders4: 'https://sf71.sharepoint.com/sites/YourSite/ITfolders',
  ITfolders5: 'https://sf71.sharepoint.com/sites/YourSite/ITfolders',
  ITfolders6: 'https://sf71.sharepoint.com/sites/YourSite/ITfolders',
  HRfiles: 'https://sf71.sharepoint.com/sites/YourSite/HRfiles',
  HRfolders: 'https://sf71.sharepoint.com/sites/YourSite/HRfolders',
  HRdocs: 'https://sf71.sharepoint.com/sites/YourSite/HRdocs'
};

export default class Permissionpart extends React.Component<IPermissionpartProps> {
  public render(): React.ReactElement<IPermissionpartProps> {
    const userEmail = this.props.context.pageContext.user.email;
    const options = userOptionsMap[userEmail] || [];

    const handleClick = (option: string) => {
      const url = linkMap[option];
      if (url) {
        window.open(url, '_blank');
      }
    };

    return (
      <section className={styles.permissionpart} style={{ height: '50px', display: 'flex', alignItems: 'center' }}>
        {options.map((option) => (
          <button
            key={option}
            onClick={() => handleClick(option)}
            style={{
              marginRight: '10px',
              padding: '5px 10px',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            {option}
          </button>
        ))}
      </section>
    );
  }
}
