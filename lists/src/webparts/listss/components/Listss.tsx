import * as React from 'react';
import styles from './Listss.module.scss';
import type { IListssProps } from './IListssProps';
import { sp } from '@pnp/sp/presets/all';

interface IListItem {
  Title: string;
  ItemCount: number;
  BaseTemplate: number;
}

interface IListssState {
  lists: IListItem[];
  listCount: number;
  docCount: number;
  showDetails: boolean;
}

export default class Listss extends React.Component<IListssProps, IListssState> {

  constructor(props: IListssProps) {
    super(props);
    this.state = {
      lists: [],
      listCount: 0,
      docCount: 0,
      showDetails: false
    };
  }

  public async componentDidMount(): Promise<void> {
    sp.setup({
      sp: {
        baseUrl: this.props.siteUrl
      }
    });

    try {
      const result = await sp.web.lists.select('Title', 'ItemCount', 'BaseTemplate', 'Hidden').get();
      const visibleLists = result.filter(list => !list.Hidden);

      const docLibraries = visibleLists.filter(list => list.BaseTemplate === 101);
      const docCount = docLibraries.reduce((sum, lib) => sum + lib.ItemCount, 0);

      this.setState({
        lists: visibleLists,
        listCount: visibleLists.length,
        docCount: docCount
      });
    } catch (error) {
      console.error('Error fetching lists: ', error);
    }
  }

  private toggleDetails = (): void => {
    this.setState(prev => ({
      showDetails: !prev.showDetails
    }));
  }

  public render(): React.ReactElement<IListssProps> {
    const { listCount, docCount, showDetails, lists } = this.state;

    return (
      <div className={styles.listss}>
        <h2>📋 SharePoint Site Overview</h2>
        <p>Total Lists/Libraries: {listCount}</p>
        <p>Total Documents: {docCount}</p>
        <button onClick={this.toggleDetails}>
          {showDetails ? 'Hide' : 'View'} Lists and Libraries
        </button>

        {showDetails && (
          <ul>
            {lists.map((list, index) => (
              <li key={index}>
                <strong>{list.Title}</strong> — Items: {list.ItemCount}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}
