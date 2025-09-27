export interface IHelloWorldState {
    pendingCount: number;   // Count of items with status 'Pending'
    completeCount: number;  // Count of items with status 'Complete'
    rejectCount: number;    // Count of items with status 'Reject'
    message: string;        // Message to display, for errors or success
  }
  