import * as React from 'react';
import { sp } from '@pnp/sp/presets/all';
import Gauge from './Gauge';

const StatusGaugeContainer: React.FC = () => {
  const [counts, setCounts] = React.useState({
    Accepted: 0,
    Pending: 0,
    Submitted: 0,
  });
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchStatusCounts() {
      try {
        const items = await sp.web.lists.getByTitle('StatusList').items.select('Status').get();

        const tally = { Accepted: 0, Pending: 0, Submitted: 0 };
        items.forEach(item => {
          const status = item.Status;
          if (status && tally.hasOwnProperty(status)) {
            tally[status]++;
          }
        });
        setCounts(tally);
      } catch (error) {
        console.error('Error fetching list items:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStatusCounts();
  }, []);

  if (loading) return <div>Loading status data...</div>;

  const total = counts.Accepted + counts.Pending + counts.Submitted || 1; // avoid zero div

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around' }}>
      <Gauge label="Accepted" value={counts.Accepted} max={total} />
      <Gauge label="Pending" value={counts.Pending} max={total} />
      <Gauge label="Submitted" value={counts.Submitted} max={total} />
    </div>
  );
};

export default StatusGaugeContainer;
