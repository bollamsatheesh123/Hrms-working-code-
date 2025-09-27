import * as React from 'react';
import styles from './Appi.module.scss';
import type { IAppiProps } from './IAppiProps';

interface IPeople {
  salesPerson: string;
  spid: string;
  team: string;
  location: string;
}

interface IAppiState {
  people: IPeople[];
  loading: boolean;
  error: string | null;
}

export default class Appi extends React.Component<IAppiProps, IAppiState> {
  constructor(props: IAppiProps) {
    super(props);
    this.state = {
      people: [],
      loading: true,
      error: null
    };
  }

  componentDidMount() {
    fetch('http://localhost:5000/api/people')
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data: any[]) => {
        const formattedData = data.map(item => ({
          salesPerson: item.salesPerson || item.SalesPerson || item['Sales Person'] || '',
          spid: item.spid || item.SPID || '',
          team: item.team || item.Team || '',
          location: item.location || item.Location || '',
        }));
        this.setState({ people: formattedData, loading: false });
      })
      .catch(err => {
        this.setState({ error: err.message, loading: false });
      });
  }

  render() {
    const { people, loading, error } = this.state;

    if (loading) {
      return <div>Loading people data...</div>;
    }

    if (error) {
      return <div style={{ color: 'red' }}>{error}</div>;
    }

    return (
      <section className={styles.appiSection}>
  <table>
    <thead>
      <tr>
        <th className={styles.th}>Sales Person</th>
        <th className={styles.th}>SPID</th>
        <th className={styles.th}>Team</th>
        <th className={styles.th}>Location</th>
      </tr>
    </thead>
    <tbody>
      {people.map((person, idx) => (
        <tr key={idx}>
          <td className={styles.td}>{person.salesPerson}</td>
          <td className={styles.td}>{person.spid}</td>
          <td className={styles.td}>{person.team}</td>
          <td className={styles.td}>{person.location}</td>
        </tr>
      ))}
    </tbody>
  </table>
</section>

    );
  }
}
