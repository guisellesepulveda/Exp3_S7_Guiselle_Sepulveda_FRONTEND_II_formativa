export default function Availability({ ok, text }) {
  return <span className={ok ? 'badge ok' : 'badge no'}>{ok ? text : 'Agotado'}</span>;
}
