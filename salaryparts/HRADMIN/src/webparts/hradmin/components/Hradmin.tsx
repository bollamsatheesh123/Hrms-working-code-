import * as React from 'react';
import styles from './Hradmin.module.scss';
import type { IHradminProps } from './IHradminProps';
import { sp } from '@pnp/sp/presets/all';

interface IHradminState {
  jobTitle: string;
  displayName: string;
  isHR: boolean;
  loading: boolean;
}

export default class Hradmin extends React.Component<IHradminProps, IHradminState> {
  constructor(props: IHradminProps) {
    super(props);
    this.state = {
      jobTitle: '',
      displayName: '',
      isHR: false,
      loading: true
    };
  }

  public componentDidMount(): void {
    sp.setup({ spfxContext: this.props.context });

    const loginName = this.props.context.pageContext.user.loginName;

    sp.profiles.getPropertiesFor(loginName)
      .then(profile => {
        let rawJobTitle = '';

        // Option 1: Direct Title property
        if (profile?.Title) {
          rawJobTitle = profile.Title;
        }

        // Option 2: Check inside UserProfileProperties
        const props = profile?.UserProfileProperties;
        if (Array.isArray(props)) {
          const jobTitleProp =
            props.find(p => p.Key === 'JobTitle') ||
            props.find(p => p.Key === 'SPS-JobTitle');
          if (jobTitleProp?.Value) {
            rawJobTitle = jobTitleProp.Value;
          }
        }

        console.log('User Job Title Found:', rawJobTitle);

        const normalizedJobTitle = rawJobTitle.trim().toLowerCase();
        const isHR =
          normalizedJobTitle === 'HR' ||
          normalizedJobTitle.includes('hr') ||
          normalizedJobTitle.includes('human resources');

        this.setState({
          jobTitle: rawJobTitle || '(not set)',
          displayName: this.props.context.pageContext.user.displayName,
          isHR,
          loading: false
        });
      })
      .catch(error => {
        console.error('Error fetching user profile:', error);
        this.setState({ loading: false });
      });
  }

  private handleClick = (): void => {
    if (this.state.isHR) {
      window.open(
        'https://sf71.sharepoint.com/sites/govtsite/Lists/Salary%20monthly/AllItems.aspx',
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  public render(): React.ReactElement<IHradminProps> {
    const { displayName, isHR, loading } = this.state;

    if (loading) {
      return <div className={styles.loader}>Loading user info...</div>;
    }

    return (
      <section className={styles.hradmin}>
        {isHR ? (
          <div
            className={styles.marqueeContainer}
            role="button"
            tabIndex={0}
            aria-label="HR access to salary customization"
            onClick={this.handleClick}
            onKeyDown={(e) => e.key === 'Enter' && this.handleClick()}
          >
            <div className={styles.marqueeText}>
              👋 Hello HR! You can customize salary details. Click here to open the SharePoint list.
            </div>
          </div>
        ) : (
          <div className={styles.userGreeting}>
            👋 Hello {displayName}, your payslips got received.
          </div>
        )}
      </section>
    );
  }
}
