export interface ISpeedgraphProps {
  description: string; // The description to display in the web part
  counts: {
    Accepted: number;
    Pending: number;
    Submitted: number;
  }; // The counts for each status (Accepted, Pending, Submitted)
}
