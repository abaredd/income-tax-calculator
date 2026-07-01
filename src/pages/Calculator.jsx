import { useState, useMemo } from 'react';
import { C } from '../utils/theme';
import { fmt, calcOldRegime, calcNewRegime, calcHRA } from '../utils/taxCalc';
import { Field, Section, SlabTable, SummaryRow } from '../components/UIComponents';
import AdSlot from '../components/AdSlot';

const badge = (c) => ({ background: c, color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 0.5 });
const card = { background: C.card, borderRadius: 14, padding: '20px 22px', marginBottom: 14, border: `1px solid ${C.border}` };
const grid2 = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 };
const grid3 = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 };
const divider = { height: 1, background: C.border, margin: '14px 0' };

export default function Calculator() {
  const [tab, setTab] = useState('calculator');

  // Income
  const [income, setIncome] = useState(0);
  const [additionalIncome, setAdditionalIncome] = useState(0);

  // 80C items
  const [lic, setLic] = useState(0);
  const [ulip, setUlip] = useState(0);
  const [elss, setElss] = useState(0);
  const [tuition, setTuition] = useState(0);
  const [epf, setEpf] = useState(0);
  const [ppf, setPpf] = useState(0);
  const [ssy, setSsy] = useState(0);
  const [taxFd, setTaxFd] = useState(0);
  const [nsc, setNsc] = useState(0);
  const [homeLoanPrincipal, setHomeLoanPrincipal] = useState(0);

  // Other deductions
  const [nps80ccd, setNps80ccd] = useState(0);
  const [hra, setHra] = useState(0);
  const [healthSelf, setHealthSelf] = useState(0);
  const [healthParents, setHealthParents] = useState(0);
  const [eduLoanInterest, setEduLoanInterest] = useState(0);
  const [homeLoanInterest, setHomeLoanInterest] = useState(0);
  const [evLoanInterest, setEvLoanInterest] = useState(0);
  const [lta, setLta] = useState(0);
  const [profTax, setProfTax] = useState(0);
  const [others, setOthers] = useState(0);

  // HRA calculator
  const [hraBasic, setHraBasic] = useState(0);
  const [hraReceived, setHraReceived] = useState(0);
  const [rentPaid, setRentPaid] = useState(0);
  const [hraCity, setHraCity] = useState('metro');

  const totalIncome = income + additionalIncome;
  const sec80cRaw = lic + ulip + elss + tuition + epf + ppf + ssy + taxFd + nsc + homeLoanPrincipal;
  const sec80c = Math.min(sec80cRaw, 150000);
  const sec80ccd = Math.min(nps80ccd, 50000);
  const sec80d = Math.min(healthSelf, 25000) + Math.min(healthParents, 50000);
  const oldStdDeduction = 50000;

  const totalDeductions = sec80c + sec80ccd + hra + sec80d + eduLoanInterest
    + Math.min(homeLoanInterest, 200000) + Math.min(evLoanInterest, 150000)
    + oldStdDeduction + lta + profTax + others;

  const oldResult = calcOldRegime(totalIncome, totalDeductions);
  const newResult = calcNewRegime(totalIncome);

  const savings = Math.abs(oldResult.totalTax - newResult.totalTax);
  const betterRegime = oldResult.totalTax <= newResult.totalTax ? 'old' : 'new';

  const hraExempt = useMemo(() => calcHRA({
    basic: hraBasic, hraReceived, rentPaid, isMetro: hraCity === 'metro',
  }), [hraBasic, hraReceived, rentPaid, hraCity]);

  const tabStyle = (active) => ({
    padding: '10px 24px', borderRadius: 30, border: 'none', cursor: 'pointer',
    fontWeight: 600, fontSize: 14, transition: 'all 0.2s',
    background: active ? C.accent1 : C.border, color: active ? '#fff' : C.muted,
  });

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 0 20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', padding: '28px 0 18px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, background: `linear-gradient(90deg, ${C.accent1}, ${C.accent2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0, letterSpacing: -0.5 }}>
          🇮🇳 Income Tax Calculator
        </h1>
        <p style={{ color: C.muted, fontSize: 13, marginTop: 4 }}>FY 2025-26 • Old Regime vs New Regime (Budget 2025)</p>
      </div>

      {/* Tab Toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
        <button style={tabStyle(tab === 'calculator')} onClick={() => setTab('calculator')}>🧮 Tax Calculator</button>
        <button style={tabStyle(tab === 'hra')} onClick={() => setTab('hra')}>🏠 HRA Calculator</button>
      </div>

      {tab === 'calculator' && (
        <>
          {/* Income */}
          <div style={card}>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={badge(C.accent1)}>Step 1</span> Enter Your Income
            </div>
            <div style={grid2}>
              <Field label="Total Annual Income (CTC / Gross)" value={income} onChange={setIncome} placeholder="e.g. 2000000" />
              <Field label="Additional Income (Rental, FD, etc.)" value={additionalIncome} onChange={setAdditionalIncome} />
            </div>
            {totalIncome > 0 && (
              <div style={{ marginTop: 12, padding: '10px 14px', background: `${C.accent2}15`, borderRadius: 8, fontSize: 14, fontWeight: 600 }}>
                Total Annual Income: <span style={{ color: C.accent2 }}>{fmt(totalIncome)}</span>
              </div>
            )}
          </div>

          {/* Deductions */}
          <div style={{ ...card, padding: '16px 14px' }}>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14, padding: '0 8px 4px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={badge(C.accent3)}>Step 2</span> Deductions (Old Regime)
            </div>

            <Section icon="📋" title={`Section 80C — ${fmt(sec80c)} / ₹1,50,000`} color={C.accent1} defaultOpen>
              <div style={grid3}>
                <Field label="Life Insurance (LIC)" value={lic} onChange={setLic} />
                <Field label="ULIP" value={ulip} onChange={setUlip} />
                <Field label="ELSS (Tax Saving MF)" value={elss} onChange={setElss} />
                <Field label="Children's Tuition" value={tuition} onChange={setTuition} />
                <Field label="EPF / NPS" value={epf} onChange={setEpf} />
                <Field label="PPF" value={ppf} onChange={setPpf} />
                <Field label="Sukanya Samriddhi (SSY)" value={ssy} onChange={setSsy} />
                <Field label="Tax Saving FD" value={taxFd} onChange={setTaxFd} />
                <Field label="NSC" value={nsc} onChange={setNsc} />
                <Field label="Home Loan Principal" value={homeLoanPrincipal} onChange={setHomeLoanPrincipal} />
              </div>
              {sec80cRaw > 150000 && (
                <div style={{ marginTop: 10, fontSize: 12, color: C.orange, fontWeight: 600 }}>
                  ⚠ 80C capped at ₹1,50,000 — you entered {fmt(sec80cRaw)}
                </div>
              )}
            </Section>

            <Section icon="🏦" title={`80CCD(1B) NPS — ${fmt(sec80ccd)} / ₹50,000`} color={C.purple}>
              <Field label="Additional NPS Contribution" value={nps80ccd} onChange={setNps80ccd} max={50000} />
            </Section>

            <Section icon="🏥" title={`Section 80D Health Insurance — ${fmt(sec80d)}`} color={C.green}>
              <div style={grid2}>
                <Field label="Self & Family (max ₹25,000)" value={healthSelf} onChange={setHealthSelf} max={25000} />
                <Field label="Parents (max ₹50,000 if Sr. Citizen)" value={healthParents} onChange={setHealthParents} max={50000} />
              </div>
            </Section>

            <Section icon="🏠" title={`HRA Exemption (80GG) — ${fmt(hra)}`} color={C.accent2}>
              <Field label="Annual HRA Exemption Amount" value={hra} onChange={setHra} hint="Use the HRA Calculator tab to compute this value" />
            </Section>

            <Section icon="🔑" title="Loan Interest Deductions" color={C.orange}>
              <div style={grid3}>
                <Field label="Sec 24B Home Loan Interest" value={homeLoanInterest} onChange={setHomeLoanInterest} max={200000} hint="Max ₹2,00,000" />
                <Field label="Sec 80EEB EV Loan Interest" value={evLoanInterest} onChange={setEvLoanInterest} max={150000} hint="Max ₹1,50,000" />
                <Field label="Sec 80E Education Loan Interest" value={eduLoanInterest} onChange={setEduLoanInterest} hint="No upper limit" />
              </div>
            </Section>

            <Section icon="📑" title="Other Deductions" color={C.muted}>
              <div style={grid3}>
                <Field label="LTA – Sec 10(5)" value={lta} onChange={setLta} />
                <Field label="Professional Tax" value={profTax} onChange={setProfTax} />
                <Field label="Others" value={others} onChange={setOthers} />
              </div>
            </Section>

            {/* Deduction Summary */}
            <div style={{ background: C.cardAlt, borderRadius: 10, padding: 14, marginTop: 10 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontSize: 13, marginBottom: 6, color: C.muted }}>
                <span>80C: {fmt(sec80c)}</span>
                <span>80CCD: {fmt(sec80ccd)}</span>
                <span>80D: {fmt(sec80d)}</span>
                <span>HRA: {fmt(hra)}</span>
                <span>Home Loan: {fmt(Math.min(homeLoanInterest, 200000))}</span>
                <span>EV: {fmt(Math.min(evLoanInterest, 150000))}</span>
                <span>Edu Loan: {fmt(eduLoanInterest)}</span>
                <span>Std Ded: {fmt(oldStdDeduction)}</span>
              </div>
              <div style={divider} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 15 }}>
                <span>Total Deductions (Old Regime)</span>
                <span style={{ color: C.accent2 }}>{fmt(totalDeductions)}</span>
              </div>
            </div>
          </div>

          {/* Mid-page Ad */}
          <AdSlot position="middle" />

          {/* RESULTS */}
          {totalIncome > 0 && (
            <div style={card}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={badge(C.green)}>Results</span> Tax Comparison
              </div>

              {/* Side by side */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 0, marginBottom: 16 }}>
                <ResultBox label="Old Regime" tax={oldResult.totalTax} taxable={oldResult.taxableIncome} color={C.accent1} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: C.muted, padding: '0 6px' }}>VS</div>
                <ResultBox label="New Regime" tax={newResult.totalTax} taxable={newResult.taxableIncome} color={C.accent2} />
              </div>

              {/* Recommendation */}
              <div style={{
                background: `linear-gradient(135deg, ${C.green}25, ${C.green}10)`,
                border: `2px solid ${C.green}60`, borderRadius: 14, padding: '16px 20px', textAlign: 'center',
              }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: C.green }}>
                  ✅ {betterRegime === 'old' ? 'Old Regime' : 'New Regime'} saves you more!
                </div>
                <div style={{ fontSize: 15, marginTop: 4, fontWeight: 600 }}>
                  You save <span style={{ color: C.green, fontSize: 20, fontWeight: 800 }}>{fmt(savings)}</span> by choosing the {betterRegime === 'old' ? 'Old' : 'New'} Regime
                </div>
                {totalIncome > 0 && (
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 6 }}>
                    Effective tax rate: Old {((oldResult.totalTax / totalIncome) * 100).toFixed(1)}% | New {((newResult.totalTax / totalIncome) * 100).toFixed(1)}%
                  </div>
                )}
              </div>

              {/* Slab Breakdown */}
              <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, color: C.accent1 }}>📊 Old Regime — Slab Breakdown</div>
                  <SlabTable breakdown={oldResult.breakdown} accent={C.accent1} />
                  <TaxSummaryBox
                    items={[
                      ['Gross Tax', oldResult.grossTax],
                      oldResult.rebate > 0 && ['87A Rebate', -oldResult.rebate, C.green],
                      ['Health & Edu Cess (4%)', oldResult.cess],
                    ].filter(Boolean)}
                    total={oldResult.totalTax}
                    color={C.accent1}
                  />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, color: C.accent2 }}>📊 New Regime (Budget 2025)</div>
                  <SlabTable breakdown={newResult.breakdown} accent={C.accent2} />
                  <TaxSummaryBox
                    items={[
                      ['Standard Deduction', newResult.stdDed],
                      ['Gross Tax', newResult.grossTax],
                      newResult.rebate > 0 && ['87A Rebate', -newResult.rebate, C.green],
                      ['Health & Edu Cess (4%)', newResult.cess],
                    ].filter(Boolean)}
                    total={newResult.totalTax}
                    color={C.accent2}
                  />
                </div>
              </div>

              {/* Comparison Summary Table */}
              <div style={{ marginTop: 18, background: C.cardAlt, borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>📋 Summary Comparison</div>
                <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 3px', fontSize: 13 }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '8px 10px', textAlign: 'left', color: C.muted, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' }}>Particular</th>
                      <th style={{ padding: '8px 10px', textAlign: 'right', color: C.accent1, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' }}>Old Regime</th>
                      <th style={{ padding: '8px 10px', textAlign: 'right', color: C.accent2, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' }}>New Regime</th>
                    </tr>
                  </thead>
                  <tbody>
                    <SummaryRow label="Total Income" oldVal={totalIncome} newVal={totalIncome} />
                    <SummaryRow label="Standard Deduction" oldVal={oldStdDeduction} newVal={newResult.stdDed} />
                    <SummaryRow label="Total Deductions" oldVal={totalDeductions} newVal={newResult.stdDed} />
                    <SummaryRow label="Net Taxable Income" oldVal={oldResult.taxableIncome} newVal={newResult.taxableIncome} />
                    <SummaryRow label="Gross Tax" oldVal={oldResult.grossTax} newVal={newResult.grossTax} />
                    <SummaryRow label="Rebate u/s 87A" oldVal={oldResult.rebate} newVal={newResult.rebate} />
                    <SummaryRow label="Tax After Rebate" oldVal={oldResult.taxAfterRebate} newVal={newResult.taxAfterRebate} />
                    <SummaryRow label="Cess (4%)" oldVal={oldResult.cess} newVal={newResult.cess} />
                    <SummaryRow label="Total Tax Payable" oldVal={oldResult.totalTax} newVal={newResult.totalTax} highlight />
                  </tbody>
                </table>
              </div>

              {/* Monthly Breakdown */}
              <div style={{ marginTop: 14, background: `${C.accent1}10`, borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>📅 Monthly Tax Deduction (TDS)</div>
                <div style={grid2}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12, color: C.muted }}>Old Regime / month</div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: C.accent1 }}>{fmt(oldResult.totalTax / 12)}</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12, color: C.muted }}>New Regime / month</div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: C.accent2 }}>{fmt(newResult.totalTax / 12)}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', padding: '10px 0 20px', fontSize: 11, color: C.muted }}>
            Disclaimer: This calculator provides approximate tax values for FY 2025-26 (age &lt; 60). Consult a qualified CA for exact computation.
          </div>
        </>
      )}

      {/* HRA Calculator */}
      {tab === 'hra' && (
        <div style={card}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 22 }}>🏠</span> HRA Exemption Calculator
          </div>
          <p style={{ fontSize: 13, color: C.muted, marginTop: 0, marginBottom: 16 }}>
            Calculate your HRA exemption under Section 10(13A). The minimum of three rules determines your exemption.
          </p>

          <div style={grid2}>
            <Field label="Annual Basic Salary" value={hraBasic} onChange={setHraBasic} placeholder="e.g. 600000" />
            <Field label="Annual HRA Received from Employer" value={hraReceived} onChange={setHraReceived} placeholder="e.g. 240000" />
            <Field label="Annual Rent Paid" value={rentPaid} onChange={setRentPaid} placeholder="e.g. 180000" />
            <div>
              <label style={{ display: 'block', fontSize: 12, color: C.muted, marginBottom: 4, fontWeight: 500 }}>City Type</label>
              <select
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: 8,
                  border: `1px solid ${C.border}`, background: C.inputBg, color: C.text,
                  fontSize: 14, outline: 'none', boxSizing: 'border-box', cursor: 'pointer',
                }}
                value={hraCity}
                onChange={(e) => setHraCity(e.target.value)}
              >
                <option value="metro">Metro (Delhi, Mumbai, Chennai, Kolkata)</option>
                <option value="non-metro">Non-Metro</option>
              </select>
            </div>
          </div>

          {hraExempt && (
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Calculation Breakdown</div>
              <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 3px', fontSize: 13 }}>
                <thead>
                  <tr>
                    <th style={{ padding: '8px 10px', textAlign: 'left', color: C.muted, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' }}>Rule</th>
                    <th style={{ padding: '8px 10px', textAlign: 'left', color: C.muted, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' }}>Description</th>
                    <th style={{ padding: '8px 10px', textAlign: 'right', color: C.muted, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Rule 1', 'Actual HRA Received', hraExempt.rule1, C.accent1],
                    ['Rule 2', `${hraCity === 'metro' ? '50%' : '40%'} of Basic Salary`, hraExempt.rule2, C.accent2],
                    ['Rule 3', 'Rent Paid − 10% of Basic', hraExempt.rule3, C.accent3],
                  ].map(([rule, desc, val, color], i) => (
                    <tr key={i}>
                      <td style={{ padding: '8px 10px', background: C.cardAlt, borderRadius: '6px 0 0 6px', color, fontWeight: 700 }}>{rule}</td>
                      <td style={{ padding: '8px 10px', background: C.cardAlt }}>{desc}</td>
                      <td style={{ padding: '8px 10px', background: C.cardAlt, borderRadius: '0 6px 6px 0', textAlign: 'right', fontWeight: 700 }}>{fmt(val)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{
                background: `${C.green}15`, border: `1px solid ${C.green}40`, borderRadius: 12, padding: 18,
                textAlign: 'center', marginTop: 14,
              }}>
                <div style={{ fontSize: 12, color: C.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>HRA Exemption (Minimum of 3 Rules)</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: C.green, margin: '6px 0' }}>{fmt(hraExempt.exempt)}</div>
                <div style={{ fontSize: 12, color: C.muted }}>{fmt(hraExempt.exempt / 12)} per month</div>
              </div>

              <div style={{ marginTop: 14, padding: '12px 16px', background: `${C.accent1}15`, borderRadius: 10, fontSize: 13, color: C.muted }}>
                💡 Enter <span style={{ color: C.accent2, fontWeight: 700 }}>{fmt(hraExempt.exempt)}</span> in the HRA Exemption field in the Tax Calculator tab to include it in your old regime deductions.
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ResultBox({ label, tax, taxable, color }) {
  return (
    <div style={{ background: `${color}15`, border: `1px solid ${color}40`, borderRadius: 12, padding: 18, textAlign: 'center' }}>
      <div style={{ fontSize: 12, color: C.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 800, color, margin: '6px 0' }}>{fmt(tax)}</div>
      <div style={{ fontSize: 12, color: C.muted }}>Taxable: {fmt(taxable)}</div>
    </div>
  );
}

function TaxSummaryBox({ items, total, color }) {
  return (
    <div style={{ background: C.cardAlt, borderRadius: 8, padding: '10px 12px', marginTop: 6, fontSize: 13 }}>
      {items.map(([label, val, c], i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3, color: c || C.muted }}>
          <span>{label}</span><span>{val < 0 ? '-' : ''}{fmt(Math.abs(val))}</span>
        </div>
      ))}
      <div style={{ height: 1, background: C.border, margin: '8px 0' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color, fontSize: 15 }}>
        <span>Net Tax Payable</span><span>{fmt(total)}</span>
      </div>
    </div>
  );
}
