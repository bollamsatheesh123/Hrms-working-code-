import * as React from 'react';
import styles from './Voteopinion.module.scss';
import type { IVoteopinionProps } from './IVoteopinionProps';
import { sp } from "@pnp/sp/presets/all";

interface IVoteopinionState {
  title: string;
  opinion: string;
  choice: string;
  loading: boolean;
  message: string;
  submittedBy: string;
  submittedDate: string;  // We'll keep as string for input
}

export default class Voteopinion extends React.Component<IVoteopinionProps, IVoteopinionState> {

  constructor(props: IVoteopinionProps) {
    super(props);
    this.state = {
      title: '',
      opinion: '',
      choice: 'Yes',
      loading: false,
      message: '',
      submittedBy: '',
      submittedDate: '',
    };

    sp.setup({
      spfxContext: this.props.context
    });
  }

  private onTitleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ title: event.target.value });
  };

  private onOpinionChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ opinion: event.target.value });
  };

  private onChoiceChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    this.setState({ choice: event.target.value });
  };

  private onSubmittedByChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ submittedBy: event.target.value });
  };

  private onSubmittedDateChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ submittedDate: event.target.value });
  };

  private onSubmit = async (): Promise<void> => {
    this.setState({ loading: true, message: '' });

    try {
      // For SubmittedDate, convert string input to Date object
      const submittedDateObj = new Date(this.state.submittedDate);

      await sp.web.lists.getByTitle("Opinionemp").items.add({
        Title: this.state.title,
        Opinion: this.state.opinion,
        ChoiceField: this.state.choice,
        SubmittedBy: this.state.submittedBy,
        SubmittedDate: submittedDateObj,
      });

      this.setState({
        loading: false,
        message: "Opinion submitted successfully!",
        title: '',
        opinion: '',
        choice: 'Yes',
        submittedBy: '',
        submittedDate: '',
      });
    } catch (error) {
      this.setState({
        loading: false,
        message: "Error submitting opinion: " + error
      });
    }
  };

  public render(): React.ReactElement<IVoteopinionProps> {
    return (
      <section className={styles.voteopinion}>
        <h2>Submit Your Opinion</h2>
        <div>
          <label>Title:</label><br />
          <input
            type="text"
            value={this.state.title}
             placeholder="Enter the opinion title"
            onChange={this.onTitleChange}
            required
          />
        </div>
        <div>
          <label>Opinion:</label><br />
          <input
            type="text"
            value={this.state.opinion}
              placeholder="Enter your opinion"
            onChange={this.onOpinionChange}
            required
          />
        </div>
        <div>
          <label>Choice:</label><br />
          <select value={this.state.choice} onChange={this.onChoiceChange}>
          <option value="" disabled>Select an option</option> {/* placeholder option */}
            <option value="Yes">Yes</option>
            <option value="No">No</option>
            <option value="Maybe">Maybe</option>
          </select>
        </div>
        <div>
          <label>Submitted By:</label><br />
          <input
            type="text"
            value={this.state.submittedBy}
            onChange={this.onSubmittedByChange}
            
            placeholder="Enter submitter name"
            required
          />
        </div>
        <div>
          <label>Submitted Date:</label><br />
          <input
            type="date"
            value={this.state.submittedDate}
            onChange={this.onSubmittedDateChange}
             placeholder="Select date"
            required
          />
        </div>
        <br />
        <button disabled={this.state.loading} onClick={this.onSubmit}>
          {this.state.loading ? 'Submitting...' : 'Submit'}
        </button>
        <div
          style={{
            marginTop: '10px',
            color: this.state.message.indexOf("Error") === 0 ? 'red' : 'green'
          }}
        >
          {this.state.message}
        </div>
      </section>
    );
  }
}


// import * as React from 'react';
// import styles from './Voteopinion.module.scss';
// import type { IVoteopinionProps } from './IVoteopinionProps';
// import { sp } from "@pnp/sp/presets/all";

// interface IVoteopinionState {
//   Title: string;
//   Opinion: string;
//   choice: string;
//   loading: boolean;
//   message: string;
//   submittedBy: string;
//   submittedDate: string;  // We'll keep as string for input
// }

// export default class Voteopinion extends React.Component<IVoteopinionProps, IVoteopinionState> {

//   constructor(props: IVoteopinionProps) {
//     super(props);
//     this.state = {
//       Title: '',
//       Opinion: '',
//       choice: '',   // Changed from 'Yes' to '' to show placeholder
//       loading: false,
//       message: '',
//       submittedBy: '',
//       submittedDate: '',
//     };

//     sp.setup({
//       spfxContext: this.props.context
//     });
//   }

//   private onTitleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
//     this.setState({ Title: event.target.value });
//   };

//   private onOpinionChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
//     this.setState({ Opinion: event.target.value });
//   };

//   private onChoiceChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
//     this.setState({ choice: event.target.value });
//   };

//   private onSubmittedByChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
//     this.setState({ submittedBy: event.target.value });
//   };

//   private onSubmittedDateChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
//     this.setState({ submittedDate: event.target.value });
//   };

//   private onSubmit = async (): Promise<void> => {
//     this.setState({ loading: true, message: '' });

//     try {
//       const submittedDateObj = new Date(this.state.submittedDate);

//       await sp.web.lists.getByTitle("Opinionemp1").items.add({
//         Title: this.state.Title,
//         Opinion: this.state.Opinion,
//         ChoiceField: this.state.choice,
//         SubmittedBy: this.state.submittedBy,
//         SubmittedDate: submittedDateObj,
//       });

//       this.setState({
//         loading: false,
//         message: "అభిప్రాయం విజయవంతంగా సమర్పించబడింది!",
//         Title: '',
//         Opinion: '',
//         choice: '',
//         submittedBy: '',
//         submittedDate: '',
//       });
//     } catch (error) {
//       this.setState({
//         loading: false,
//         message: "అభిప్రాయం సమర్పించడంలో లోపం జరిగింది: " + error
//       });
//     }
//   };

//   public render(): React.ReactElement<IVoteopinionProps> {
//     return (
//       <section className={styles.voteopinion}>
//         <h2>మీ అభిప్రాయం సమర్పించండి</h2>
//         <div>
//           <label>శీర్షిక:</label><br />
//           <input
//             type="text"
//             value={this.state.Title}
//             placeholder="అభిప్రాయం శీర్షికను నమోదు చేయండి"
//             onChange={this.onTitleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>అభిప్రాయం:</label><br />
//           <input
//             type="text"
//             value={this.state.Opinion}
//             placeholder="మీ అభిప్రాయం నమోదు చేయండి"
//             onChange={this.onOpinionChange}
//             required
//           />
//         </div>
//         <div>
//           <label>ఎంపిక :</label><br />
//           <select
//             value={this.state.choice}
//             onChange={this.onChoiceChange}
//             required
//           >
//             <option value="" disabled>ఒక ఎంపికను ఎంచుకోండి</option> {/* Placeholder */}
//             <option value="Yes">అవును </option>
//             <option value="No">కాదు</option>
//             <option value="Maybe">కావచ్చు</option>
//           </select>
//         </div>
//         <div>
//           <label>సమర్పించిన వారు:</label><br />
//           <input
//             type="text"
//             value={this.state.submittedBy}
//             onChange={this.onSubmittedByChange}
//             placeholder="సమర్పించినవారి పేరు నమోదు చేయండి"
//             required
//           />
//         </div>
//         <div>
//           <label>సమర్పించిన తేదీ:</label><br />
//           <input
//             type="date"
//             value={this.state.submittedDate}
//             onChange={this.onSubmittedDateChange}
//             placeholder="తేదీ ఎంచుకోండి"
//             required
//           />
//         </div>
//         <br />
//         <button disabled={this.state.loading} onClick={this.onSubmit}>
//           {this.state.loading ? 'Submitting...' : 'సమర్పించండి'}
//         </button>
//         <div
//           style={{
//             marginTop: '10px',
//             color: this.state.message.indexOf("Error") === 0 ? 'red' : 'green'

//           }}
//         >
//           {this.state.message}
//         </div>
//       </section>
//     );
//   }
// }
