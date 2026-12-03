import {campaignResults, clients} from '../lib/clients';
import './CampaignTable.css';

const names = Object.fromEntries(clients.map(client => [client.slug, client.name]));
const rupees = (value?: number) => value === undefined ? '—' : '₹' + value.toLocaleString('en-IN');
const cpl = (spend?: number, leads?: number) => spend !== undefined && leads ? '₹' + Math.round(spend / leads).toLocaleString('en-IN') : '—';

export default function CampaignTable() {
  if (!campaignResults.length) return null;
  const counted = campaignResults.filter(row => row.spend !== undefined && row.leads !== undefined);
  const spend = counted.reduce((sum, row) => sum + row.spend!, 0);
  const leads = counted.reduce((sum, row) => sum + row.leads!, 0);
  return <div className="campaign-table-wrap" tabIndex={0} role="region" aria-labelledby="campaign-table-caption">
    <table className="campaign-table">
      <caption id="campaign-table-caption">Campaign results by client</caption>
      <thead><tr><th scope="col">Client</th><th scope="col">Channel</th><th scope="col">Period</th><th scope="col">Ad spend</th><th scope="col">Leads</th><th scope="col">Cost per lead</th><th scope="col">Result</th></tr></thead>
      <tbody>{campaignResults.map(row => <tr key={row.client + row.channel + row.period}><th scope="row">{names[row.client] ?? row.client}</th><td><span className="campaign-channel">{row.channel}</span></td><td>{row.period}</td><td>{rupees(row.spend)}</td><td>{row.leads?.toLocaleString('en-IN') ?? '—'}</td><td>{cpl(row.spend, row.leads)}</td><td>{row.result ?? '—'}</td></tr>)}</tbody>
      {counted.length > 1 && <tfoot><tr><th scope="row">All clients combined</th><td>{new Set(counted.map(row => row.channel)).size} channels</td><td/><td>{rupees(spend)}</td><td>{leads.toLocaleString('en-IN')}</td><td>{cpl(spend, leads)}</td><td/></tr></tfoot>}
    </table>
  </div>;
}
