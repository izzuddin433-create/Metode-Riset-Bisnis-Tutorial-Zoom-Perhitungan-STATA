import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  RotateCcw,
  ShieldCheck,
  Sliders,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';

type CalculatorTab = 'significance' | 'panel' | 'gmm_iv' | 'corr_rsq';

export function CalculatorSandboxView() {
  const [activeCalc, setActiveCalc] = useState<CalculatorTab>('significance');

  // 1. Uji Signifikansi
  const [varName, setVarName] = useState('LogTA');
  const [coefVal, setCoefVal] = useState('6.530');
  const [tStatVal, setTStatVal] = useState('1.89');
  const [pVal, setPVal] = useState('0.059');

  // 2. Seleksi Panel
  const [bpLmP, setBpLmP] = useState('0.0000');
  const [hausmanP, setHausmanP] = useState('0.4579');
  const [hasHetero, setHasHetero] = useState(true);
  const [hasSerial, setHasSerial] = useState(true);

  // 3. Diagnostik GMM / 2SLS
  const [advMode, setAdvMode] = useState<'gmm' | '2sls'>('gmm');
  const [ar1P, setAr1P] = useState('0.002');
  const [ar2P, setAr2P] = useState('0.127');
  const [sarganP, setSarganP] = useState('0.615');
  const [hansenP, setHansenP] = useState('0.492');
  const [numInstr, setNumInstr] = useState('19');
  const [numGroups, setNumGroups] = useState('39');

  const [andersonP, setAndersonP] = useState('0.4357');
  const [craggF, setCraggF] = useState('0.603');
  const [stockCrit, setStockCrit] = useState('16.38');
  const [endogP, setEndogP] = useState('0.0247');

  // 4. Korelasi, R2 & Sampel
  const [corrAbs, setCorrAbs] = useState(-0.4474);
  const [rSquared, setRSquared] = useState(0.116);
  const [sampleN, setSampleN] = useState(232);

  // Calculations: Signifikansi
  const numCoef = parseFloat(coefVal) || 0;
  const numT = Math.abs(parseFloat(tStatVal) || 0);
  const numP = Math.max(0, Math.min(1, parseFloat(pVal) || 0));

  const sigStars =
    numP <= 0.01 ? '***' : numP <= 0.05 ? '**' : numP <= 0.1 ? '*' : '';
  const sigLevelLabel =
    numP <= 0.01
      ? 'Signifikan pada taraf 1% (Kepercayaan 99%)'
      : numP <= 0.05
      ? 'Signifikan pada taraf 5% (Kepercayaan 95%)'
      : numP <= 0.1
      ? 'Signifikan pada taraf 10% (Kepercayaan 90%)'
      : 'Tidak Signifikan secara statistik (p > 0.10)';

  const speakerTLabel =
    numT >= 2.54
      ? 'Melampaui batas 1% (≥ 2.54)'
      : numT >= 1.92
      ? 'Melampaui batas 5% (≥ 1.92)'
      : numT >= 1.69
      ? 'Melampaui batas 10% (≥ 1.69)'
      : 'Di bawah ambang praktis pemateri (< 1.69)';

  const directionText =
    numCoef > 0
      ? 'berpengaruh positif'
      : numCoef < 0
      ? 'berpengaruh negatif'
      : 'berkoefisien nol';

  // Calculations: Panel Selection
  const bpNum = parseFloat(bpLmP);
  const hausNum = parseFloat(hausmanP);
  const bpValid = !Number.isNaN(bpNum);
  const hausValid = !Number.isNaN(hausNum);

  let chosenModel: 'OLS' | 'RE' | 'FE' = 'RE';
  if (bpValid && bpNum >= 0.05) {
    chosenModel = 'OLS';
  } else if (hausValid && hausNum < 0.05) {
    chosenModel = 'FE';
  } else {
    chosenModel = 'RE';
  }
  const needsRobust = hasHetero || hasSerial;
  const recommendedCmd =
    chosenModel === 'OLS'
      ? `reg NPLId ROA2 LogTA${needsRobust ? ', vce(cluster BankId)' : ''}`
      : chosenModel === 'FE'
      ? `xtreg NPLId ROA2 LogTA, fe${needsRobust ? ' r' : ''}`
      : `xtreg NPLId ROA2 LogTA, re${needsRobust ? ' r' : ''}`;

  // Calculations: GMM
  const vAr1 = parseFloat(ar1P);
  const vAr2 = parseFloat(ar2P);
  const vSargan = parseFloat(sarganP);
  const vHansen = parseFloat(hansenP);
  const vInstr = parseInt(numInstr, 10) || 0;
  const vGroups = parseInt(numGroups, 10) || 0;

  const gmmChecks = [
    {
      label: 'Arellano-Bond AR(1)',
      value: `p = ${ar1P}`,
      rule: 'Wajib < 0.05 (autokorelasi orde-1 diperbolehkan)',
      pass: !Number.isNaN(vAr1) && vAr1 < 0.05,
    },
    {
      label: 'Arellano-Bond AR(2)',
      value: `p = ${ar2P}`,
      rule: 'Wajib > 0.05 (bebas autokorelasi orde-2)',
      pass: !Number.isNaN(vAr2) && vAr2 > 0.05,
    },
    {
      label: 'Uji Sargan',
      value: `p = ${sarganP}`,
      rule: 'Diharapkan > 0.05 (validitas overidentifying restrictions)',
      pass: !Number.isNaN(vSargan) && vSargan > 0.05,
    },
    {
      label: 'Uji Hansen',
      value: `p = ${hansenP}`,
      rule: 'Wajib > 0.05 dan idealnya < 0.90 (hindari overfitting)',
      pass: !Number.isNaN(vHansen) && vHansen > 0.05 && vHansen < 0.95,
      warn: !Number.isNaN(vHansen) && vHansen >= 0.9,
    },
    {
      label: 'Rasio Instrumen vs Grup',
      value: `${vInstr} instrumen / ${vGroups} grup`,
      rule: 'Wajib Instrumen < Grup untuk cegah instrument proliferation',
      pass: vGroups > 0 && vInstr < vGroups,
      warn: vGroups > 0 && vInstr < vGroups && vInstr >= vGroups * 0.65,
    },
  ];
  const gmmAllPass = gmmChecks.every((c) => c.pass);

  // Calculations: 2SLS
  const vAndP = parseFloat(andersonP);
  const vCragg = parseFloat(craggF);
  const vCrit = parseFloat(stockCrit);
  const vEndogP = parseFloat(endogP);

  const andersonPass = !Number.isNaN(vAndP) && vAndP < 0.05;
  const weakPass =
    !Number.isNaN(vCragg) && !Number.isNaN(vCrit) && vCragg > vCrit;
  const isEndogenous = !Number.isNaN(vEndogP) && vEndogP < 0.05;

  // Calculations: Corr & R2
  const absR = Math.abs(corrAbs);
  const rStatus =
    absR >= 0.7
      ? 'RISIKO TINGGI MULTIKOLINEARITAS (|r| ≥ 0.70)'
      : absR >= 0.6
      ? 'PERINGATAN BATAS (0.60 ≤ |r| < 0.70)'
      : 'AMAN BEBAS MULTIKOLINEARITAS (|r| < 0.60)';

  const explainedPct = (rSquared * 100).toFixed(1);
  const outsidePct = ((1 - rSquared) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-slate-900">
              Simulator Evaluasi Uji &amp; Perhitungan Ekonometrika
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Uji angka output Stata Anda atau muat preset angka dari rekaman workshop untuk melihat interpretasi otomatisnya.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'significance', label: '1. Uji Signifikansi (t & p)' },
              { id: 'panel', label: '2. Seleksi Model Panel' },
              { id: 'gmm_iv', label: '3. Diagnostik GMM & 2SLS' },
              { id: 'corr_rsq', label: '4. Korelasi, R² & Sampel' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCalc(tab.id as CalculatorTab)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCalc === tab.id
                    ? 'border-sky-700 bg-sky-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PANEL 1: UJI SIGNIFIKANSI */}
      {activeCalc === 'significance' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Control Deck */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <Sliders className="h-4 w-4 text-sky-700" />
                Input Output Regresi
              </span>
              <button
                type="button"
                onClick={() => {
                  setVarName('LogTA');
                  setCoefVal('6.530');
                  setTStatVal('1.89');
                  setPVal('0.059');
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              <label className="block">
                <span className="text-xs font-medium text-slate-700">Nama Variabel (X)</span>
                <input
                  type="text"
                  value={varName}
                  onChange={(e) => setVarName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">
                  Koefisien (Coef.)
                </span>
                <input
                  type="number"
                  step="any"
                  value={coefVal}
                  onChange={(e) => setCoefVal(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">
                  Nilai t atau z statistik
                </span>
                <input
                  type="number"
                  step="0.01"
                  value={tStatVal}
                  onChange={(e) => setTStatVal(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">
                  P-value (P&gt;|t| atau P&gt;|z|)
                </span>
                <input
                  type="number"
                  step="0.001"
                  min="0"
                  max="1"
                  value={pVal}
                  onChange={(e) => setPVal(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Muat Preset Hasil Rekaman Sesi
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'LogTA (RE Robust)', v: 'LogTA', c: '6.530', t: '1.89', p: '0.059' },
                  { label: 'ROA2 (System GMM)', v: 'ROA2', c: '-0.00000402', t: '-2.51', p: '0.012' },
                  { label: 'L1.NPLId (GMM)', v: 'L1.NPLId', c: '0.775', t: '15.07', p: '0.000' },
                  { label: 'GD1 (Jurnal Table 4)', v: 'GD1', c: '0.353', t: '7.15', p: '0.000' },
                  { label: 'ROA2 (FE Awal)', v: 'ROA2', c: '-0.0000053', t: '-0.67', p: '0.504' },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setVarName(preset.v);
                      setCoefVal(preset.c);
                      setTStatVal(preset.t);
                      setPVal(preset.p);
                    }}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-sky-300 hover:bg-sky-50 cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Stage */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Hasil Pembacaan Statistik
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums sm:text-3xl">
                  <span>
                    {varName || 'X'} = {coefVal}
                    <span className="text-sky-700">{sigStars}</span>
                  </span>
                </div>
                <div className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                  |t/z| = {numT.toFixed(2)} · p-value = {numP.toFixed(3)}
                </div>
              </div>

              <div
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                  sigStars
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-amber-200 bg-amber-50 text-amber-900'
                }`}
              >
                {sigStars ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-amber-700" />
                )}
                <span>{sigStars ? `SIGNIFIKAN (${sigStars})` : 'TIDAK SIGNIFIKAN'}</span>
              </div>
            </div>

            {/* Visual Scale */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Posisi Taraf Kesalahan (p-value)</span>
                <span className="font-mono tabular-nums font-medium">
                  p = {numP.toFixed(3)}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[11px]">
                <div
                  className={`rounded border p-2 ${
                    numP <= 0.01
                      ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                      : 'border-slate-200 bg-slate-50 text-slate-400'
                  }`}
                >
                  α = 1% (***)
                  <div className="text-[10px]">p ≤ 0.010</div>
                </div>
                <div
                  className={`rounded border p-2 ${
                    numP > 0.01 && numP <= 0.05
                      ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                      : 'border-slate-200 bg-slate-50 text-slate-400'
                  }`}
                >
                  α = 5% (**)
                  <div className="text-[10px]">0.01 &lt; p ≤ 0.05</div>
                </div>
                <div
                  className={`rounded border p-2 ${
                    numP > 0.05 && numP <= 0.1
                      ? 'border-sky-500 bg-sky-50 font-semibold text-sky-900'
                      : 'border-slate-200 bg-slate-50 text-slate-400'
                  }`}
                >
                  α = 10% (*)
                  <div className="text-[10px]">0.05 &lt; p ≤ 0.10</div>
                </div>
                <div
                  className={`rounded border p-2 ${
                    numP > 0.1
                      ? 'border-amber-400 bg-amber-50 font-semibold text-amber-900'
                      : 'border-slate-200 bg-slate-50 text-slate-400'
                  }`}
                >
                  Tolak H1
                  <div className="text-[10px]">p &gt; 0.10</div>
                </div>
              </div>
            </div>

            {/* Dual Benchmark Reference */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-700">
                  Evaluasi Berdasar P-Value
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {sigLevelLabel}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-700">
                  Evaluasi Berdasar |t/z| (Aturan Kelas)
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 tabular-nums">
                  {speakerTLabel}. Acuan kelas: 1.69 (10%), 1.92 (5%), 2.54 (1%).
                </p>
              </div>
            </div>

            {/* Template Narasi Jurnal */}
            <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-sky-900">
                Draf Kalimat Interpretasi Akademik
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-sky-950">
                {sigStars ? (
                  <>
                    Variabel <strong className="font-mono">{varName || 'X'}</strong> terbukti{' '}
                    <strong>{directionText} secara signifikan</strong> terhadap variabel dependen (koefisien{' '}
                    <span className="font-mono">{coefVal}</span>, t/z ={' '}
                    <span className="font-mono">{tStatVal}</span>, p ={' '}
                    <span className="font-mono">{numP.toFixed(3)}</span>), pada taraf signifikansi{' '}
                    {numP <= 0.01 ? '1%' : numP <= 0.05 ? '5%' : '10%'}.
                  </>
                ) : (
                  <>
                    Variabel <strong className="font-mono">{varName || 'X'}</strong>{' '}
                    <strong>tidak berpengaruh signifikan secara statistik</strong> terhadap variabel dependen (koefisien{' '}
                    <span className="font-mono">{coefVal}</span>, t/z ={' '}
                    <span className="font-mono">{tStatVal}</span>, p ={' '}
                    <span className="font-mono">{numP.toFixed(3)}</span> &gt; 0.10), sehingga hipotesis pengaruhnya
                    ditolak.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 2: SELEKSI MODEL PANEL */}
      {activeCalc === 'panel' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <GitBranch className="h-4 w-4 text-sky-700" />
                Parameter Uji Pemilihan Model
              </span>
              <button
                type="button"
                onClick={() => {
                  setBpLmP('0.0000');
                  setHausmanP('0.4579');
                  setHasHetero(true);
                  setHasSerial(true);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Preset Sesi
              </button>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="text-xs font-medium text-slate-700">
                  1. Prob &gt; chibar2 Uji Breusch-Pagan LM (<code className="font-mono">xttest0</code>)
                </span>
                <input
                  type="number"
                  step="0.0001"
                  min="0"
                  max="1"
                  value={bpLmP}
                  onChange={(e) => setBpLmP(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums focus:border-sky-600 focus:outline-none"
                />
                <span className="mt-1 block text-[11px] text-slate-500">
                  Menguji Pooled OLS (H0) vs Random Effects (H1).
                </span>
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">
                  2. Prob &gt; chi2 Uji Hausman (<code className="font-mono">hausman FE RE, sigmamore</code>)
                </span>
                <input
                  type="number"
                  step="0.0001"
                  min="0"
                  max="1"
                  value={hausmanP}
                  onChange={(e) => setHausmanP(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums focus:border-sky-600 focus:outline-none"
                />
                <span className="mt-1 block text-[11px] text-slate-500">
                  Menguji Random Effects (H0) vs Fixed Effects (H1).
                </span>
              </label>

              <div className="space-y-2 border-t border-slate-100 pt-3">
                <span className="text-xs font-medium text-slate-700 block">
                  3. Hasil Uji Asumsi Klasik (<code className="font-mono">xttest3</code> &amp;{' '}
                  <code className="font-mono">xtserial</code>)
                </span>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasHetero}
                    onChange={(e) => setHasHetero(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-700"
                  />
                  <span>Terdapat Heteroskedastisitas (Modified Wald p &lt; 0.05)</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasSerial}
                    onChange={(e) => setHasSerial(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-700"
                  />
                  <span>Terdapat Autokorelasi (Wooldridge p &lt; 0.05)</span>
                </label>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Skenario Cepat
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setBpLmP('0.0000');
                    setHausmanP('0.4579');
                    setHasHetero(true);
                    setHasSerial(true);
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-sky-50 cursor-pointer"
                >
                  Data Sesi (RE)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBpLmP('0.0000');
                    setHausmanP('0.0120');
                    setHasHetero(true);
                    setHasSerial(false);
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-sky-50 cursor-pointer"
                >
                  Skenario Fixed Effects
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBpLmP('0.3400');
                    setHausmanP('0.6000');
                    setHasHetero(false);
                    setHasSerial(false);
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-sky-50 cursor-pointer"
                >
                  Skenario Pooled OLS
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Rekomendasi Estimator Akhir
                </div>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-slate-900">
                  {chosenModel === 'OLS'
                    ? 'Pooled OLS'
                    : chosenModel === 'FE'
                    ? 'Fixed Effects (FE)'
                    : 'Random Effects (RE)'}
                  {needsRobust ? ' + Clustered Robust SE' : ''}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Model Terpilih
              </span>
            </div>

            <div className="space-y-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed">
                <div className="font-semibold text-slate-800">
                  Langkah 1 · Uji Breusch-Pagan LM (xttest0)
                </div>
                <p className="mt-1 text-slate-600 tabular-nums">
                  p = {bpLmP} {bpValid && bpNum < 0.05 ? '(< 0.05 -> Tolak H0: ada efek individu bank, RE unggul atas OLS).' : '(≥ 0.05 -> Gagal Tolak H0: efek individu tidak signifikan, cukup Pooled OLS).'}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed">
                <div className="font-semibold text-slate-800">
                  Langkah 2 · Uji Hausman (RE vs FE)
                </div>
                <p className="mt-1 text-slate-600 tabular-nums">
                  {chosenModel === 'OLS'
                    ? 'Dilewati karena Pooled OLS sudah terpilih pada tahap BP-LM.'
                    : `p = ${hausmanP} ${
                        hausValid && hausNum < 0.05
                          ? '(< 0.05 -> Tolak H0: korelasi individual bersifat sistematis, gunakan Fixed Effects).'
                          : '(≥ 0.05 -> Gagal Tolak H0: perbedaan tidak sistematis, Random Effects lebih efisien).'
                      }`}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed">
                <div className="font-semibold text-slate-800">
                  Langkah 3 · Penyesuaian Asumsi Klasik
                </div>
                <p className="mt-1 text-slate-600">
                  {needsRobust
                    ? 'Terdeteksi gejala heteroskedastisitas dan/atau autokorelasi -> tambahkan opsi , r (Clustered Robust Standard Errors).'
                    : 'Asumsi homoskedastisitas dan non-autokorelasi terpenuhi -> standard error standar tetap sah.'}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 text-slate-100">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Perintah Stata yang Direkomendasikan
              </div>
              <code className="mt-1.5 block font-mono text-sm text-sky-300">
                {recommendedCmd}
              </code>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 3: DIAGNOSTIK GMM & 2SLS */}
      {activeCalc === 'gmm_iv' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <ShieldCheck className="h-4 w-4 text-sky-700" />
                Pilih Uji Endogeneitas
              </span>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  onClick={() => setAdvMode('gmm')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    advMode === 'gmm' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  GMM (xtabond2)
                </button>
                <button
                  type="button"
                  onClick={() => setAdvMode('2sls')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    advMode === '2sls' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  2SLS (xtivreg2)
                </button>
              </div>
            </div>

            {advMode === 'gmm' ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">AR(1) Pr &gt; z</span>
                    <input
                      type="number"
                      step="0.001"
                      value={ar1P}
                      onChange={(e) => setAr1P(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">AR(2) Pr &gt; z</span>
                    <input
                      type="number"
                      step="0.001"
                      value={ar2P}
                      onChange={(e) => setAr2P(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Sargan p-val</span>
                    <input
                      type="number"
                      step="0.001"
                      value={sarganP}
                      onChange={(e) => setSarganP(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Hansen p-val</span>
                    <input
                      type="number"
                      step="0.001"
                      value={hansenP}
                      onChange={(e) => setHansenP(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Jml Instrumen</span>
                    <input
                      type="number"
                      value={numInstr}
                      onChange={(e) => setNumInstr(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Jml Grup (Bank)</span>
                    <input
                      type="number"
                      value={numGroups}
                      onChange={(e) => setNumGroups(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setAr1P('0.002');
                      setAr2P('0.127');
                      setSarganP('0.615');
                      setHansenP('0.492');
                      setNumInstr('19');
                      setNumGroups('39');
                    }}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-sky-50 cursor-pointer"
                  >
                    Preset Hasil Sesi (Valid)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAr1P('0.015');
                      setAr2P('0.032');
                      setSarganP('0.041');
                      setHansenP('0.998');
                      setNumInstr('54');
                      setNumGroups('39');
                    }}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-amber-50 cursor-pointer"
                  >
                    Simulasi Proliferasi Instrumen
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Anderson LM p</span>
                    <input
                      type="number"
                      step="0.0001"
                      value={andersonP}
                      onChange={(e) => setAndersonP(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Cragg-Donald F</span>
                    <input
                      type="number"
                      step="0.001"
                      value={craggF}
                      onChange={(e) => setCraggF(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Stock-Yogo 10%</span>
                    <input
                      type="number"
                      step="0.01"
                      value={stockCrit}
                      onChange={(e) => setStockCrit(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Endogeneity p</span>
                    <input
                      type="number"
                      step="0.0001"
                      value={endogP}
                      onChange={(e) => setEndogP(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setAndersonP('0.4357');
                      setCraggF('0.603');
                      setStockCrit('16.38');
                      setEndogP('0.0247');
                    }}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-amber-50 cursor-pointer"
                  >
                    Demo Sesi LIRId (Gagal)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAndersonP('0.0000');
                      setCraggF('42.850');
                      setStockCrit('19.93');
                      setEndogP('0.0080');
                    }}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-sky-50 cursor-pointer"
                  >
                    Contoh Jurnal Valid (Table 9)
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-7">
            {advMode === 'gmm' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-lg font-semibold text-slate-900">
                    Hasil Checklist Validitas System GMM
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      gmmAllPass
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-red-200 bg-red-50 text-red-800'
                    }`}
                  >
                    {gmmAllPass ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 text-red-600" />
                    )}
                    {gmmAllPass ? 'SEMUA SYARAT LOLOS' : 'ADA SYARAT TIDAK TERPENUHI'}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {gmmChecks.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-900">
                            {item.label}
                          </span>
                          <span className="font-mono text-xs text-sky-700 tabular-nums">
                            {item.value}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-600">{item.rule}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold shrink-0 ${
                          !item.pass
                            ? 'bg-red-100 text-red-800'
                            : item.warn
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {!item.pass ? (
                          <>
                            <XCircle className="h-3 w-3" />
                            GAGAL
                          </>
                        ) : item.warn ? (
                          <>
                            <AlertTriangle className="h-3 w-3" />
                            LOLOS (MEPET)
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-3 w-3" />
                            VALID
                          </>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-lg font-semibold text-slate-900">
                    Hasil Evaluasi Instrumen 2SLS (xtivreg2)
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      andersonPass && weakPass
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-red-200 bg-red-50 text-red-800'
                    }`}
                  >
                    {andersonPass && weakPass ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 text-red-600" />
                    )}
                    {andersonPass && weakPass ? 'INSTRUMEN KUAT & VALID' : 'WEAK / INVALID INSTRUMENT'}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-900">
                        1. Underidentification Test (Anderson canon. LM)
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                        p = {andersonP} · Wajib &lt; 0.05 agar instrumen terbukti relevan secara statistik.
                      </p>
                    </div>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold shrink-0 ${
                        andersonPass ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {andersonPass ? 'VALID' : 'GAGAL'}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-900">
                        2. Weak Identification Test (Cragg-Donald Wald F)
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                        F = {craggF} vs Stock-Yogo 10% = {stockCrit} · F wajib lebih besar daripada nilai kritis Stock-Yogo.
                      </p>
                    </div>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold shrink-0 ${
                        weakPass ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {weakPass ? 'KUAT' : 'WEAK IV'}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-900">
                        3. Endogeneity Test of Endogenous Regressors
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                        p = {endogP} ·{' '}
                        {isEndogenous
                          ? 'Signifikan (< 0.05): memang terdapat masalah endogeneitas sehingga perlu instrumen yang kuat.'
                          : 'Tidak signifikan (≥ 0.05): variabel dapat diperlakukan eksogen (regresi panel biasa cukup).'}
                      </p>
                    </div>
                    <span className="rounded bg-sky-100 px-2 py-0.5 text-[11px] font-semibold text-sky-900 shrink-0">
                      {isEndogenous ? 'ENDOGEN' : 'EKSOGEN'}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* PANEL 4: KORELASI, R2 & SAMPEL */}
      {activeCalc === 'corr_rsq' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span>Koefisien Korelasi Antar Prediktor (r)</span>
                <span className="font-mono font-semibold text-sky-700 tabular-nums">
                  r = {corrAbs.toFixed(4)}
                </span>
              </div>
              <input
                type="range"
                min="-1"
                max="1"
                step="0.0001"
                value={corrAbs}
                onChange={(e) => setCorrAbs(parseFloat(e.target.value))}
                className="mt-2 w-full accent-sky-700"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                <span>-1.0</span>
                <span>0.0</span>
                <span>+1.0</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span>Nilai R-Squared (R-sq within / overall)</span>
                <span className="font-mono font-semibold text-sky-700 tabular-nums">
                  R² = {rSquared.toFixed(3)} ({explainedPct}%)
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.001"
                value={rSquared}
                onChange={(e) => setRSquared(parseFloat(e.target.value))}
                className="mt-2 w-full accent-sky-700"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span>Jumlah Observasi Panel (N)</span>
                <span className="font-mono font-semibold text-sky-700 tabular-nums">
                  N = {sampleN}
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="1500"
                step="1"
                value={sampleN}
                onChange={(e) => setSampleN(parseInt(e.target.value, 10))}
                className="mt-2 w-full accent-sky-700"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setCorrAbs(-0.4474);
                setRSquared(0.116);
                setSampleN(232);
              }}
              className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-sky-50 cursor-pointer"
            >
              Muat Angka Sesi (r = -0.4474 · R² = 0.116 · N = 232)
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800">
                  Evaluasi Multikolinearitas (<code className="font-mono">corr</code>)
                </span>
                <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  |r| = {absR.toFixed(4)}
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full transition-all ${
                    absR >= 0.7 ? 'bg-red-600' : absR >= 0.6 ? 'bg-amber-500' : 'bg-emerald-600'
                  }`}
                  style={{ width: `${Math.min(100, absR * 100)}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-medium text-slate-700">
                Status: {rStatus} (Batas toleransi kelas: 0.60 – 0.70).
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800">
                  Interpretasi Daya Jelas Model (R²)
                </span>
                <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {explainedPct}% vs {outsidePct}%
                </span>
              </div>
              <div className="mt-2 flex h-3 w-full overflow-hidden rounded bg-slate-200">
                <div
                  className="bg-sky-700 transition-all"
                  style={{ width: `${rSquared * 100}%` }}
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 tabular-nums">
                Sebesar <strong>{explainedPct}%</strong> variasi variabel dependen mampu dijelaskan oleh variabel
                independen &amp; kontrol dalam model, sementara <strong>{outsidePct}%</strong> sisanya dipengaruhi oleh
                faktor lain di luar model.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800">
                  Kecukupan Ukuran Sampel Data Sekunder
                </span>
                <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  N = {sampleN}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {sampleN >= 500
                  ? 'Memenuhi target ideal riset data sekunder keuangan (N ≥ 500) sehingga estimasi lebih stabil.'
                  : 'Di bawah saran ideal N ≥ 500 untuk riset publikasi data sekunder; pastikan uji normalitas/winsorizing (winsor2) dan robust SE diterapkan.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
