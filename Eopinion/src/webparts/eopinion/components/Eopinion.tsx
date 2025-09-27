import * as React from 'react';
import styles from './Eopinion.module.scss';
import type { IEopinionProps } from './IEopinionProps';
import { sp } from "@pnp/sp/presets/all";
import { useEffect, useState } from 'react';

interface IEmployeeOpinion {
  Title: string;
  Opinion: string; // Choice field
  SubmittedBy: string;
  SubmissionDate: string;  // will map to Created
}

const Eopinion: React.FC<IEopinionProps> = () => {
  const [items, setItems] = useState<IEmployeeOpinion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    sp.web.lists.getByTitle("Employee Opinion").items
      .select("Title", "Opinion", "Author/Title", "Created")
      .expand("Author")
      .orderBy("Created", false)
      .get()
      .then((data) => {
        const mapped = data.map(item => ({
          Title: item.Title || '',
          Opinion: item.Opinion || '',
          SubmittedBy: item.Author?.Title || 'Unknown',
          SubmissionDate: item.Created || ''
        }));
        setItems(mapped);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to load employee opinions.');
      })
      .finally(() => setLoading(false));
  }, []);

  const renderOpinion = (opinion: string) => {
    switch (opinion) {
      case "Yes":
        return <span className={styles.yes}>Yes</span>;
      case "No":
        return <span className={styles.no}>No</span>;
      case "Maybe":
        return <span className={styles.maybe}>Maybe</span>;
      default:
        return <span>{opinion}</span>;
    }
  };

  if (loading) {
    return <div className={styles.loading}>Loading opinions...</div>;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>Employee Opinions</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Opinion</th>
              <th>Submitted By</th>
              <th>Submission Date</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center' }}>No opinions found.</td>
              </tr>
            ) : (
              items.map((item, index) => (
                <tr key={`${item.Title}-${index}`} className={styles.fadeIn}>
                  <td>{item.Title}</td>
                  <td>{renderOpinion(item.Opinion)}</td>
                  <td>{item.SubmittedBy}</td>
                  <td>{new Date(item.SubmissionDate).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Eopinion;
