import { useInView } from '../../lib/useInView';

// An illustration of the automation tool's job runs.
const JOBS = [
  { name: 'Restart app servers', env: 'QA-2', time: '41s' },
  { name: 'Roll system date forward 30 days', env: 'QA-2', time: '12s' },
  { name: 'Clean test data and temp files', env: 'DEV-1', time: '27s' },
  { name: 'Restart app servers', env: 'STAGE', time: '38s' },
];

export default function JobLog() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <div ref={ref} className={`window window--log ${inView ? 'is-in' : ''}`} aria-hidden="true">
      <div className="window__bar">
        <span className="window__dots"><i /><i /><i /></span>
        <span className="window__tabs"><b>Automation jobs</b></span>
      </div>
      <ul className="log">
        {JOBS.map((j, i) => (
          <li key={i} style={{ '--i': i }}>
            <span className="log__status" />
            <span className="log__name">{j.name}</span>
            <span className="log__env">{j.env}</span>
            <span className="log__time">{j.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
