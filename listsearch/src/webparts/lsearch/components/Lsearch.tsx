import * as React from 'react';
import styles from './Lsearch.module.scss';
import type { ILsearchProps } from './ILsearchProps';

import { sp } from '@pnp/sp/presets/all';
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

interface ILsearchState {
  searchTerm: string;
  results: any[];
  loading: boolean;
}

export default class Lsearch extends React.Component<ILsearchProps, ILsearchState> {
  constructor(props: ILsearchProps) {
    super(props);

    this.state = {
      searchTerm: '',
      results: [],
      loading: false,
    };

    sp.setup({
      spfxContext: this.props.context
    });
  }

  private onSearch = async (): Promise<void> => {
    const { searchTerm } = this.state;

    if (!searchTerm.trim()) {
      this.setState({ results: [] });
      return;
    }

    this.setState({ loading: true });

    try {
      const items = await sp.web.lists.getByTitle("Approvels5").items
        .filter(`substringof('${searchTerm}', Title)`)
        .select('Id', 'Title')
        .top(100)();

      this.setState({ results: items });
    } catch (error) {
      console.error("Error fetching items:", error);
      this.setState({ results: [] });
    } finally {
      this.setState({ loading: false });
    }
  }

  private onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ searchTerm: event.target.value });
  }

  private openItemInNewTab = (itemId: number): void => {
    const siteUrl = this.props.context.pageContext.web.absoluteUrl;
    const listName = "Approvels5";
    const itemUrl = `${siteUrl}/Lists/${listName}/DispForm.aspx?ID=${itemId}`;

    window.open(itemUrl, '_blank');
  }

  public render(): React.ReactElement<ILsearchProps> {
    const { searchTerm, results, loading } = this.state;

    return (
      <section className={styles.container}>
        <h2 className={styles.header}>🔍 Search Approvels5 List items</h2>

        <div className={styles.searchBox}>
          <input
            type="text"
            value={searchTerm}
            onChange={this.onInputChange}
            onKeyDown={(e) => e.key === 'Enter' && this.onSearch()}
            placeholder="Enter keyword..."
            className={styles.input}
          />
          <button onClick={this.onSearch} className={styles.button}>Search</button>
        </div>

        {loading && <p className={styles.status}>Loading...</p>}

        {!loading && results.length > 0 && (
          <div className={styles.resultsSection}>
            <h4 className={styles.resultHeader}>📋 Results:</h4>
            <ul className={styles.resultList}>
              {results.map(item => (
                <li
                  key={item.Id}
                  className={styles.resultItem}
                  onClick={() => this.openItemInNewTab(item.Id)}
                >
                  {item.Title} (ID: {item.Id})
                </li>
              ))}
            </ul>
          </div>
        )}

        {!loading && results.length === 0 && searchTerm && (
          <p className={styles.status}>No matching items found.</p>
        )}
      </section>
    );
  }
}
