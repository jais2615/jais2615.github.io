export function Steps({steps}: {steps:[string,string][]}) {
  return <div className="steps">{steps.map(([title, description]) => <details key={title}>
    <summary>{title}</summary><p>{description}</p>
  </details>)}</div>;
}

export function Metrics({values}: {values:[string,string][]}) {
  if (!values.length) return null;
  return <dl className="metrics">{values.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}
