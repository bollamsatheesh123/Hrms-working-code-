import * as React from 'react';
import styles from './Aprtcon.module.scss';
import type { IAprtconProps } from './IAprtconProps';
import { sp } from "@pnp/sp/presets/all";

export interface IAprtconState {
  userEmail: string;
  department: string;
}

export default class Aprtcon extends React.Component<IAprtconProps, IAprtconState> {
  constructor(props: IAprtconProps) {
    super(props);

    this.state = {
      userEmail: '',
      department: ''
    };
  }

  public componentDidMount(): void {
    sp.setup({ spfxContext: this.props.context });

    sp.web.currentUser.get().then((user: { Email: string }) => {
      const email = user.Email.toLowerCase();

      let dept = '';
      if (email === 'testuser413@sf71.onmicrosoft.com') {
        dept = 'IT';
      } else if (email === 'demouser1@minnu.shop') {
        dept = 'Finance';
      } else if (email === 'testuser001@sf71.onmicrosoft.com') {
        dept = 'HR';
      }

      this.setState({
        userEmail: email,
        department: dept
      });
    });
  }

  private renderOptions(): JSX.Element[] {
    const { department } = this.state;

    const options: { [key: string]: { text: string, href: string }[] } = {
      IT: [
        { text: 'IT1', href: '/sites/yourSite/Pages/IT1.aspx' },
        { text: 'IT2', href: '/sites/yourSite/Pages/IT2.aspx' },
        { text: 'IT3', href: '/sites/yourSite/Pages/IT3.aspx' }
      ],
      Finance: [
        { text: 'Finance1', href: '/sites/yourSite/Pages/Finance1.aspx' },
        { text: 'Finance2', href: '/sites/yourSite/Pages/Finance2.aspx' },
        { text: 'Finance3', href: '/sites/yourSite/Pages/Finance3.aspx' }
      ],
      HR: [
        { text: 'HR1', href: '/sites/yourSite/Pages/HR1.aspx' },
        { text: 'HR2', href: '/sites/yourSite/Pages/HR2.aspx' },
        { text: 'HR3', href: '/sites/yourSite/Pages/HR3.aspx' }
      ]
    };

    return options[department]?.map(opt => (
      <a key={opt.text} href={opt.href} className={styles.link} target="_blank" rel="noopener noreferrer">
        {opt.text}
      </a>
    )) || [];
  }

  public render(): React.ReactElement<IAprtconProps> {
    const { userEmail } = this.state;

    return (
      <section className={styles.container}>
        {userEmail ? (
          <div className={styles.links}>
            {this.renderOptions()}
          </div>
        ) : (
          <span>Loading user info...</span>
        )}
      </section>
    );
  }
}
