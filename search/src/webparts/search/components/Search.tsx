import * as React from 'react';
import styles from './Search.module.scss';
import type { ISearchProps } from './ISearchProps';

interface ISearchState {
  query: string;
  results: { Title: string; Path: string }[];
  loading: boolean;
}

export default class Search extends React.Component<ISearchProps, ISearchState> {
  constructor(props: ISearchProps) {
    super(props);
    this.state = {
      query: '',
      results: [],
      loading: false
    };
  }

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ query: event.target.value });
  };

  private handleSearch = async () => {
    const { query } = this.state;
    const siteUrl = this.props.context.pageContext.web.absoluteUrl; // ✅ SPFx-safe way

    if (!query) return;

    this.setState({ loading: true });

    try {
      const response = await fetch(`${siteUrl}/_api/search/query?querytext='${query}'`, {
        headers: {
          Accept: 'application/json;odata=verbose'
        }
      });

      const data = await response.json();
      const rows = data.d.query.PrimaryQueryResult.RelevantResults.Table.Rows.results;

      const results = rows.map((row: any) => {
        const cells = row.Cells.results;
        return {
          Title: cells.find((c: any) => c.Key === 'Title')?.Value || 'No Title',
          Path: cells.find((c: any) => c.Key === 'Path')?.Value
        };
      });

      this.setState({ results });
    } catch (error) {
      console.error('Search failed', error);
    }

    this.setState({ loading: false });
  };

  public render(): React.ReactElement<ISearchProps> {
    const { query, results, loading } = this.state;

    return (
      <section className={styles.search}>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search the site..."
            value={query}
            onChange={this.handleInputChange}
            onKeyPress={(e) => e.key === 'Enter' && this.handleSearch()}
            className={styles.searchInput}
          />
          <button onClick={this.handleSearch} className={styles.searchButton}>Search</button>
        </div>

        {loading && <p>Searching...</p>}

        <ul className={styles.searchResults}>
          {results.map((item, index) => (
            <li key={index}>
              <a href={item.Path} target="_blank" rel="noopener noreferrer">{item.Title}</a>
            </li>
          ))}
        </ul>
      </section>
    );
  }
}
