import * as React from 'react';
import styles from './Population.module.scss';
import type { IPopulationProps } from './IPopulationProps';
import { sp } from "@pnp/sp/presets/all";
import Chart from 'chart.js/auto';

export default class Population extends React.Component<IPopulationProps> {
  private chartRef = React.createRef<HTMLCanvasElement>();

  public async componentDidMount(): Promise<void> {
    sp.setup({ spfxContext: this.props.context });

    // Fetch data from SharePoint list
    const items = await sp.web.lists
      .getByTitle("PopulationData")
      .items
      .select("Year", "India", "Pakistan", "China")
      .orderBy("Year", true)
      .get();

    const years = items.map(item => item.Year);
    const india = items.map(item => item.India);
    const pakistan = items.map(item => item.Pakistan);
    const china = items.map(item => item.China);

    const chartElement = this.chartRef.current;

    if (chartElement) {
      new Chart(chartElement, {
        type: 'bar',
        data: {
          labels: years,
          datasets: [
            {
              label: 'India',
              data: india,
              backgroundColor: 'rgba(255, 165, 0, 0.7)'
            },
            {
              label: 'Pakistan',
              data: pakistan,
              backgroundColor: 'rgba(0, 128, 0, 0.7)'
            },
            {
              label: 'China',
              data: china,
              backgroundColor: 'rgba(255, 0, 0, 0.7)'
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: 'Population Trends by Year'
            },
            legend: {
              position: 'top'
            }
          },
          scales: {
            x: {
              stacked: false,
              title: {
                display: true,
                text: 'Year'
              }
            },
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Population'
              }
            }
          }
        }
      });
    }
  }

  public render(): React.ReactElement<IPopulationProps> {
    return (
      <section className={styles.population}>
        <canvas ref={this.chartRef} width="800" height="400"></canvas>
      </section>
    );
  }
}
