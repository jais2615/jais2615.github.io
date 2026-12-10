import Link from "next/link";
import {links} from "../content";
import {Metrics, Steps} from "../visuals";

const description = "A bachelor thesis on predicting distribution shift from logical circuits, transpilation and calibrated hardware descriptors.";
export const metadata = {title:"Hardware-Aware Quantum Circuit Noise Prediction",description,alternates:{canonical:"/research/"},openGraph:{title:"Hardware-Aware Quantum Circuit Noise Prediction",description,url:"/research/",images:["/share.png"]}};

const tiers = [["Logical circuit + inputs",0.45330],["With transpiled structure",0.45297],["With hardware descriptors",0.92626]] as const;

export default function Research(){
  return <main id="main" className="frame detail">
    <Link className="back" href="/#research">Back to portfolio</Link>
    <header className="detail-header">
      <p className="eyebrow">Bachelor thesis · July 2026–ongoing</p>
      <h1>Hardware-aware quantum circuit <em>noise prediction.</em></h1>
      <p className="detail-summary">The same logical circuit can produce different output distributions on different qubits. My thesis asks how much of that shift we can predict before running the circuit.</p>
      <p className="muted">Supervisor · Dr. Vibhav Bharadwaj Shivakumar, Department of Physics, IIT Guwahati</p>
      <div className="actions"><a className="button primary" href="/research/hardware-aware-quantum-circuit-noise-prediction.pdf" download>Download BTP report (PDF)</a><a className="button" href={links.thesis}>View research repository</a></div>
    </header>
    <Metrics values={[["0.92626","Tier 3 R²"],["0.01370","Tier 3 MAE"],["0.02477","Tier 3 RMSE"]]}/>
    <p className="source-note">Source: BTP report, chapters 4–6. The public repository describes an earlier dataset snapshot.</p>
    <nav className="research-nav" aria-label="On this page"><a href="#method">Method</a><a href="#results">Results</a><a href="#hardware">Hardware comparison</a><a href="#limitations">Limitations</a></nav>
    <section className="detail-section" id="method">
      <p className="eyebrow">Method</p><h2>From classical inputs to a noise target</h2>
      <p>Near-term quantum processors are affected by imperfect gates, decoherence, readout errors and calibration variation. The regression target is total variation distance (TVD), half the sum of absolute differences between the ideal and noisy output probabilities.</p>
      <Steps steps={[
        ["Encode inputs","Scale five continuous features from Blood Cell Anomaly Detection to [0, 2π] and encode them with a five-qubit ZZFeatureMap."],
        ["Transpile to a layout","Vary repetitions and entanglement. For FakeKingston, FakeMarrakesh and FakeFez, choose four connected five-qubit layouts using calibrated CZ error."],
        ["Simulate and compare","Use Qiskit/Aer with 1,024 shots and five noisy repetitions per instance. Compare output distributions with exact statevector references."],
        ["Build records and fit","Store 61 columns describing input, circuit, transpilation, layout, calibration, coherence and TVD. Fit Random Forest regressors with source-grouped five-fold cross-validation."],
      ]}/>
      <figure className="research-figure">
        <figcaption>Five classical features become circuit angles</figcaption>
        <div className="encoding"><span>5 continuous features</span><span aria-hidden="true">→</span><span>Angles in [0, 2π]</span><span aria-hidden="true">→</span><span>5-qubit ZZFeatureMap</span></div>
      </figure>
      <div className="table-grid">
        <table><caption>Circuit configurations</caption><thead><tr><th scope="col">Entanglement</th><th scope="col">Repetitions</th></tr></thead><tbody>
          <tr><th scope="row">Linear</th><td>1, 2, 3</td></tr><tr><th scope="row">Full</th><td>1, 2, 3</td></tr></tbody></table>
        <table><caption>Simulated hardware and layouts</caption><thead><tr><th scope="col">Backend</th><th scope="col">Connected layouts</th></tr></thead><tbody>
          {["FakeKingston","FakeMarrakesh","FakeFez"].map(name=><tr key={name}><th scope="row">{name}</th><td>4 × 5 qubits</td></tr>)}</tbody></table>
      </div>
      <div className="dataset-grid">
        <article><h3>Backend-specific</h3><p>Three datasets of 4,800 records each. Each backend uses its own 200 source rows across six circuit configurations and four layouts. The source-row sets are disjoint.</p></article>
        <article><h3>Matched inputs</h3><p>14,400 records from 200 shared source rows × three backends × six configurations × four layouts. The logical input and configuration are held fixed as backend and layout vary.</p></article>
      </div>
    </section>
    <section className="detail-section" id="results">
      <p className="eyebrow">Model evaluation · Simulated labels</p><h2>Calibration carries the signal</h2>
      <p>Transpiled structure alone barely changed R². Adding calibrated CZ error and duration, physical-qubit count, and T1/T2 descriptors raised cross-validated R² to 0.92626. Cumulative CZ error was the strongest individual predictor. With familiar layouts, either the CZ-error group or the coherence group recovered nearly all of the gain. The layout and backend holdouts test whether the signal transfers to unseen hardware conditions.</p>
      <figure className="research-figure"><figcaption>Feature-tier ablation · Source-grouped five-fold R²</figcaption>
        <ul className="bars">{tiers.map(([label,value])=><li key={label}><span>{label}</span><div aria-hidden="true"><i style={{width:`${value*100}%`}}/></div><strong>{value.toFixed(5)}</strong></li>)}</ul>
      </figure>
      <table><caption>Robustness across held-out groups</caption><thead><tr><th scope="col">Evaluation split</th><th scope="col">R²</th></tr></thead><tbody>
        <tr><th scope="row">Held-out layout</th><td>0.921</td></tr><tr><th scope="row">Held-out backend</th><td>0.898–0.910</td></tr><tr><th scope="row">Held-out backend and unseen inputs</th><td>0.857–0.873</td></tr>
      </tbody></table>
    </section>
    <section className="detail-section" id="hardware">
      <p className="eyebrow">Simulator comparison</p><h2>How closely does the simulator track hardware?</h2>
      <p>This matched-layout experiment evaluates simulator output against real IBM hardware observations. The trained regression model was evaluated on simulated labels.</p>
      <table><caption>Matched-layout simulator versus hardware TVD</caption><thead><tr><th scope="col">Backend</th><th scope="col">Pearson</th><th scope="col">Spearman</th><th scope="col">MAE</th></tr></thead><tbody>
        <tr><th scope="row">Kingston</th><td>0.8805</td><td>0.7857</td><td>0.0603</td></tr><tr><th scope="row">Marrakesh</th><td>0.6215</td><td>0.6937</td><td>0.0573</td></tr>
      </tbody></table>
    </section>
    <section className="detail-section" id="limitations">
      <p className="eyebrow">Limits and next experiments</p><h2>From noise estimation to circuit selection</h2>
      <p>The initial Stage 1 work builds and evaluates a TVD predictor. Stage 2 would relate predicted noise to downstream quantum classification performance. Stage 3 would use those predictions to rank or search candidate circuits before running them on hardware.</p>
      <ul className="limitations">
        <li>All machine-learning labels are simulated, across twelve sampled backend-layout regimes.</li>
        <li>The best-calibrated layouts were poorly predicted when withheld.</li>
        <li>One-repetition circuits have a finite-shot TVD floor of approximately 0.069 and carry little hardware information.</li>
        <li>Validating the predictor on real hardware, predicting downstream classification and using the model for circuit selection remain open.</li>
      </ul>
    </section>
  </main>;
}
