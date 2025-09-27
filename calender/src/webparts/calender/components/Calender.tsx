import * as React from 'react';
import styles from './Calender.module.scss';
import type { ICalenderProps } from './ICalenderProps';

import { Calendar, momentLocalizer } from 'react-big-calendar';
import * as moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

import { sp } from "@pnp/sp/presets/all";

const localizer = momentLocalizer(moment);

export interface ICalendarEvent {
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  type: 'Leave' | 'Holiday';
}

export default class Calender extends React.Component<ICalenderProps, { events: ICalendarEvent[] }> {

  constructor(props: ICalenderProps) {
    super(props);
    this.state = {
      events: []
    };
  }

  public componentDidMount(): void {
    sp.setup({ spfxContext: this.props.context }); // Use SPFx context passed via props
    this.loadEvents();
  }

  private async loadEvents(): Promise<void> {
    try {
      const leaves = await sp.web.lists.getByTitle("Leave Requests").items
        .filter("Status eq 'Approved'")
        .select("Title", "LeaveStartDate", "LeaveEndDate", "LeaveType")
        .get();

      const holidays = await sp.web.lists.getByTitle("Holidays").items
        .select("Title", "Date")
        .get();

      const leaveEvents: ICalendarEvent[] = leaves.map(item => ({
        title: `${item.Title} - ${item.LeaveType}`,
        start: new Date(item.LeaveStartDate),
        end: new Date(item.LeaveEndDate),
        allDay: true,
        type: 'Leave'
      }));

      const holidayEvents: ICalendarEvent[] = holidays.map(item => ({
        title: item.Title,
        start: new Date(item.Date),
        end: new Date(item.Date),
        allDay: true,
        type: 'Holiday'
      }));

      this.setState({
        events: [...leaveEvents, ...holidayEvents]
      });
    } catch (err) {
      console.error("Error loading calendar events", err);
    }
  }

  public render(): React.ReactElement<ICalenderProps> {
    return (
      <section className={styles.calender}>
        <h2>📆 Holiday & Leave Calendar</h2>
        <div style={{ height: 600 }}>
          <Calendar
            localizer={localizer}
            events={this.state.events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: '100%' }}
            eventPropGetter={(event) => ({
              style: {
                backgroundColor: event.type === 'Holiday' ? '#ffc107' : '#28a745',
                color: 'white',
                borderRadius: '5px',
                padding: '2px'
              }
            })}
          />
        </div>
      </section>
    );
  }
}
