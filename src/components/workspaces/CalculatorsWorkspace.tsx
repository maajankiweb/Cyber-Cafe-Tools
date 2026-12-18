"use client";

import { useState } from "react";

export type CalculatorMode =
  | "date-difference-calculator"
  | "percentage-calculator"
  | "gst-calculator"
  | "emi-loan-calculator"
  | "interest-calculator"
  | "discount-profit-loss-calculator"
  | "cgpa-gpa-calculator"
  | "average-ratio-fraction-calculator"
  | "time-hours-calculator"
  | "salary-income-tax-calculator"
  | "electricity-fuel-calculator"
  | "unit-converter";

function InputError({ msg }: { msg: string }) {
  return <div className="p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#DC2626]">{msg}</div>;
}
const badNum = (...ns: number[]) => ns.some((n) => !Number.isFinite(n));

export function CalculatorsWorkspace({
  mode,
  title,
}: {
  mode: CalculatorMode;
  title: string;
}) {
  // Date difference
  const [dateA, setDateA] = useState("2026-01-01");
  const [dateB, setDateB] = useState("2026-12-15");

  // Percentage & Marks
  const [pctX, setPctX] = useState(18);
  const [pctY, setPctY] = useState(500);
  const [marksObtained, setMarksObtained] = useState(412);
  const [marksTotal, setMarksTotal] = useState(500);

  // GST
  const [gstAmount, setGstAmount] = useState(1000);
  const [gstRate, setGstRate] = useState(18);
  const [gstType, setGstType] = useState<"exclusive" | "inclusive">("exclusive");

  // EMI & Loan
  const [loanPrincipal, setLoanPrincipal] = useState(500000);
  const [loanRate, setLoanRate] = useState(9.5);
  const [loanMonths, setLoanMonths] = useState(60);

  // Interest
  const [intP, setIntP] = useState(100000);
  const [intR, setIntR] = useState(8);
  const [intT, setIntT] = useState(3);
  const [intFreq, setIntFreq] = useState(1);

  // Discount / P&L
  const [costPrice, setCostPrice] = useState(800);
  const [sellPrice, setSellPrice] = useState(1000);
  const [mrp, setMrp] = useState(1200);
  const [discPct, setDiscPct] = useState(15);

  // CGPA / GPA
  const [cgpa, setCgpa] = useState(8.4);
  const [cgpaScale, setCgpaScale] = useState<9.5 | 10>(9.5);

  // Average, Ratio, Fraction
  const [numList, setNumList] = useState("10, 20, 30, 40, 50");
  const [ratioA, setRatioA] = useState(16);
  const [ratioB, setRatioB] = useState(24);
  const [frac1N, setFrac1N] = useState(1);
  const [frac1D, setFrac1D] = useState(2);
  const [frac2N, setFrac2N] = useState(1);
  const [frac2D, setFrac2D] = useState(3);

  // Time / Hours
  const [timeStart, setTimeStart] = useState("09:30");
  const [timeEnd, setTimeEnd] = useState("18:15");
  const [hourlyRate, setHourlyRate] = useState(150);

  // Salary & Income Tax
  const [annualIncome, setAnnualIncome] = useState(950000);

  // Electricity & Fuel
  const [watts, setWatts] = useState(1500);
  const [hoursDay, setHoursDay] = useState(4);
  const [unitCost, setUnitCost] = useState(7.5);
  const [tripKm, setTripKm] = useState(120);
  const [mileage, setMileage] = useState(45);
  const [fuelPrice, setFuelPrice] = useState(105);

  // Unit Converter
  const [unitCat, setUnitCat] = useState<"length" | "weight" | "temp" | "area" | "volume">("length");
  const [unitInput, setUnitInput] = useState(10);
  const [unitFrom, setUnitFrom] = useState("m");
  const [unitTo, setUnitTo] = useState("ft");

  const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

  const convertUnit = (): number => {
    const v = Number(unitInput) || 0;
    if (unitCat === "temp") {
      let c = v;
      if (unitFrom === "F") c = ((v - 32) * 5) / 9;
      if (unitFrom === "K") c = v - 273.15;
      if (unitTo === "F") return (c * 9) / 5 + 32;
      if (unitTo === "K") return c + 273.15;
      return c;
    }
    const factors: Record<string, Record<string, number>> = {
      length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254, mi: 1609.344 },
      weight: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495, ton: 1000 },
      area: { sqm: 1, sqft: 0.092903, acre: 4046.86, hectare: 10000, sqkm: 1000000 },
      volume: { l: 1, ml: 0.001, gal: 3.78541, cum: 1000 },
    };
    const map = factors[unitCat] || {};
    const base = v * (map[unitFrom] || 1);
    return base / (map[unitTo] || 1);
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
      <h2 className="text-base font-bold text-[#0F172A]">{title}</h2>

      {mode === "date-difference-calculator" && (() => {
        const d1 = new Date(dateA + "T00:00:00");
        const d2 = new Date(dateB + "T00:00:00");
        const validDates = dateA !== "" && dateB !== "" && !Number.isNaN(d1.getTime()) && !Number.isNaN(d2.getTime());
        const days = validDates ? Math.abs(Math.round((d2.getTime() - d1.getTime()) / 86400000)) : 0;
        // Working days counted inclusively (both start and end date), computed arithmetically.
        let workDays = 0;
        if (validDates) {
          const start = d1 < d2 ? d1 : d2;
          const totalIncl = days + 1;
          workDays = Math.floor(totalIncl / 7) * 5;
          for (let i = 0; i < totalIncl % 7; i++) {
            const day = (start.getDay() + Math.floor(totalIncl / 7) * 7 + i) % 7;
            if (day !== 0 && day !== 6) workDays++;
          }
        }
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Start Date</label>
                <input type="date" value={dateA} onChange={(e) => setDateA(e.target.value)} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">End Date</label>
                <input type="date" value={dateB} onChange={(e) => setDateB(e.target.value)} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            </div>
            {!validDates && <InputError msg="Please select both a valid start date and end date." />}
            {validDates && <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                ["Total Days", days],
                ["Weeks", (days / 7).toFixed(1)],
                ["Working Days (incl. both dates)", workDays],
                ["Approx Months", (days / 30.44).toFixed(1)],
              ].map(([k, v]) => (
                <div key={String(k)} className="p-3 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-center">
                  <div className="text-lg font-extrabold text-[#047857]">{v}</div>
                  <div className="text-[11px] font-semibold text-[#059669]">{k}</div>
                </div>
              ))}
            </div>}
            <p className="text-[11px] text-[#64748B]">Working days exclude Saturdays and Sundays only — public holidays are not deducted.</p>
          </div>
        );
      })()}

      {mode === "percentage-calculator" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">What is X% of Y?</h3>
            <div className="flex items-center gap-2">
              <input type="number" value={pctX} onChange={(e) => setPctX(Number(e.target.value))} className="w-24 px-2.5 py-2 rounded border border-[#CBD5E1] text-xs" />
              <span className="text-xs">% of</span>
              <input type="number" value={pctY} onChange={(e) => setPctY(Number(e.target.value))} className="flex-1 px-2.5 py-2 rounded border border-[#CBD5E1] text-xs" />
            </div>
            <div className="p-3 rounded bg-[#ECFDF5] text-sm font-extrabold text-[#047857]">
              {badNum(pctX, pctY) ? "Enter valid numbers." : `Result: ${((pctX / 100) * pctY).toFixed(2)}`}
            </div>
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">Exam Marks Percentage</h3>
            <div className="flex items-center gap-2">
              <input type="number" value={marksObtained} onChange={(e) => setMarksObtained(Number(e.target.value))} className="w-24 px-2.5 py-2 rounded border border-[#CBD5E1] text-xs" />
              <span className="text-xs">out of</span>
              <input type="number" value={marksTotal} onChange={(e) => setMarksTotal(Number(e.target.value))} className="flex-1 px-2.5 py-2 rounded border border-[#CBD5E1] text-xs" />
            </div>
            <div className="p-3 rounded bg-[#ECFDF5] text-sm font-extrabold text-[#047857]">
              {badNum(marksObtained, marksTotal) || marksTotal <= 0
                ? "Enter total marks greater than 0."
                : marksObtained < 0
                  ? "Marks obtained cannot be negative."
                  : `Percentage: ${((marksObtained / marksTotal) * 100).toFixed(2)}%${marksObtained > marksTotal ? " (obtained exceeds total — check inputs)" : ""}`}
            </div>
          </div>
        </div>
      )}

      {mode === "gst-calculator" && (() => {
        const gstValid = !badNum(gstAmount, gstRate) && gstAmount >= 0 && gstRate >= 0;
        const net = gstType === "exclusive" ? gstAmount : gstAmount / (1 + gstRate / 100);
        const gst = gstType === "exclusive" ? (gstAmount * gstRate) / 100 : gstAmount - net;
        const gross = net + gst;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Amount (₹)</label>
                <input type="number" value={gstAmount} onChange={(e) => setGstAmount(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">GST Slab (%)</label>
                <select value={gstRate} onChange={(e) => setGstRate(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs">
                  {[
                    { r: 0, label: "0% GST (exempt / nil-rated)" },
                    { r: 3, label: "3% GST (gold, silver & jewellery)" },
                    { r: 5, label: "5% GST (merit rate)" },
                    { r: 18, label: "18% GST (standard rate)" },
                    { r: 40, label: "40% GST (de-merit / sin goods)" },
                  ].map(({ r, label }) => <option key={r} value={r}>{label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Mode</label>
                <select value={gstType} onChange={(e) => setGstType(e.target.value as any)} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs">
                  <option value="exclusive">Add GST (Exclusive)</option>
                  <option value="inclusive">Remove GST (Inclusive)</option>
                </select>
              </div>
            </div>
            {!gstValid && <InputError msg="Amount cannot be negative. Enter a valid amount." />}
            {gstValid && <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              {[
                ["Net Amount", `₹${net.toFixed(2)}`],
                ["CGST (intra-state)", `₹${(gst / 2).toFixed(2)}`],
                ["SGST (intra-state)", `₹${(gst / 2).toFixed(2)}`],
                ["Total Amount", `₹${gross.toFixed(2)}`],
              ].map(([k, v]) => (
                <div key={String(k)} className="p-3 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]">
                  <div className="text-base font-extrabold text-[#047857]">{v}</div>
                  <div className="text-[11px] font-semibold text-[#059669]">{k}</div>
                </div>
              ))}
            </div>}
            <p className="text-[11px] text-[#64748B]">CGST + SGST split applies to intra-state sales; for inter-state sales the full GST amount is charged as IGST. Rates follow the GST structure effective 22 September 2025 (5% merit, 18% standard, 40% de-merit; the old 12% and 28% slabs were removed). Verify the applicable slab for your goods/service on the official GST portal.</p>
          </div>
        );
      })()}

      {mode === "emi-loan-calculator" && (() => {
        const emiValid = !badNum(loanPrincipal, loanRate, loanMonths) && loanPrincipal > 0 && loanRate >= 0 && loanMonths >= 1;
        const r = loanRate / 12 / 100;
        const n = Math.max(1, Math.round(loanMonths));
        const emi = r === 0 ? loanPrincipal / n : (loanPrincipal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        const total = emi * n;
        const interest = total - loanPrincipal;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Loan Amount (₹)</label>
                <input type="number" value={loanPrincipal} onChange={(e) => setLoanPrincipal(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Interest Rate (% p.a.)</label>
                <input type="number" step={0.1} value={loanRate} onChange={(e) => setLoanRate(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tenure (Months)</label>
                <input type="number" value={loanMonths} onChange={(e) => setLoanMonths(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            </div>
            {!emiValid && <InputError msg="Enter a loan amount above 0, a rate of 0% or more, and tenure of at least 1 month." />}
            {emiValid && <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              {[
                ["Monthly EMI", `₹${Math.round(emi).toLocaleString("en-IN")}`],
                ["Total Interest", `₹${Math.round(interest).toLocaleString("en-IN")}`],
                ["Total Payment", `₹${Math.round(total).toLocaleString("en-IN")}`],
              ].map(([k, v]) => (
                <div key={String(k)} className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]">
                  <div className="text-lg font-extrabold text-[#047857]">{v}</div>
                  <div className="text-[11px] font-semibold text-[#059669]">{k}</div>
                </div>
              ))}
            </div>}
            <p className="text-[11px] text-[#64748B]">Reducing-balance EMI estimate; excludes processing fees, insurance and prepayment charges. Actual bank EMI may differ slightly due to rounding.</p>
          </div>
        );
      })()}

      {mode === "interest-calculator" && (() => {
        const intValid = !badNum(intP, intR, intT) && intP >= 0 && intR >= 0 && intT >= 0;
        const si = (intP * intR * intT) / 100;
        const ciTotal = intP * Math.pow(1 + intR / (100 * intFreq), intFreq * intT);
        const ci = ciTotal - intP;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Principal (₹)</label>
                <input type="number" value={intP} onChange={(e) => setIntP(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Rate (% p.a.)</label>
                <input type="number" step={0.1} value={intR} onChange={(e) => setIntR(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Time (Years)</label>
                <input type="number" step={0.5} value={intT} onChange={(e) => setIntT(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Compounding</label>
                <select value={intFreq} onChange={(e) => setIntFreq(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs">
                  <option value={1}>Yearly</option>
                  <option value={4}>Quarterly</option>
                  <option value={12}>Monthly</option>
                </select>
              </div>
            </div>
            {!intValid && <InputError msg="Principal, rate and time cannot be negative." />}
            {intValid && <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-xs font-bold text-[#64748B]">Simple Interest</div>
                <div className="text-lg font-extrabold text-[#0F172A]">₹{si.toFixed(2)}</div>
                <div className="text-xs text-[#64748B]">Total: ₹{(intP + si).toFixed(2)}</div>
              </div>
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]">
                <div className="text-xs font-bold text-[#059669]">Compound Interest</div>
                <div className="text-lg font-extrabold text-[#047857]">₹{ci.toFixed(2)}</div>
                <div className="text-xs text-[#047857]">Total: ₹{ciTotal.toFixed(2)}</div>
              </div>
            </div>}
          </div>
        );
      })()}

      {mode === "discount-profit-loss-calculator" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">Discount Calculator</h3>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" value={mrp} onChange={(e) => setMrp(Number(e.target.value))} placeholder="MRP" className="px-3 py-2 rounded border border-[#CBD5E1] text-xs" />
              <input type="number" value={discPct} onChange={(e) => setDiscPct(Number(e.target.value))} placeholder="Discount %" className="px-3 py-2 rounded border border-[#CBD5E1] text-xs" />
            </div>
            <div className="text-xs font-bold text-[#047857]">
              {badNum(mrp, discPct) || mrp < 0 || discPct < 0 || discPct > 100
                ? <span className="text-[#DC2626]">Enter MRP ≥ 0 and discount between 0% and 100%.</span>
                : <>Final Price: ₹{(mrp * (1 - discPct / 100)).toFixed(2)} (You Save ₹{((mrp * discPct) / 100).toFixed(2)})</>}
            </div>
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">Profit &amp; Loss Calculator</h3>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" value={costPrice} onChange={(e) => setCostPrice(Number(e.target.value))} placeholder="Cost Price" className="px-3 py-2 rounded border border-[#CBD5E1] text-xs" />
              <input type="number" value={sellPrice} onChange={(e) => setSellPrice(Number(e.target.value))} placeholder="Selling Price" className="px-3 py-2 rounded border border-[#CBD5E1] text-xs" />
            </div>
            <div className={`text-xs font-bold ${sellPrice >= costPrice ? "text-[#047857]" : "text-[#DC2626]"}`}>
              {badNum(costPrice, sellPrice) || costPrice <= 0 || sellPrice < 0
                ? <span className="text-[#DC2626]">Cost price must be above 0 and selling price cannot be negative.</span>
                : <>{sellPrice >= costPrice ? "Profit" : "Loss"}: ₹{Math.abs(sellPrice - costPrice).toFixed(2)} ({((Math.abs(sellPrice - costPrice) / costPrice) * 100).toFixed(1)}% on cost price)</>}
            </div>
          </div>
        </div>
      )}

      {mode === "cgpa-gpa-calculator" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Your CGPA</label>
              <input type="number" step={0.01} max={10} min={0} value={cgpa} onChange={(e) => setCgpa(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">University Formula</label>
              <select value={cgpaScale} onChange={(e) => setCgpaScale(Number(e.target.value) as 9.5 | 10)} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs">
                <option value={9.5}>CBSE / Standard (CGPA × 9.5)</option>
                <option value={10}>Direct 10-Point (CGPA × 10)</option>
              </select>
            </div>
          </div>
          {badNum(cgpa) || cgpa < 0 || cgpa > 10 ? (
            <InputError msg="CGPA must be between 0 and 10." />
          ) : (
            <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-center">
              <div className="text-2xl font-extrabold text-[#047857]">{(cgpa * cgpaScale).toFixed(2)}%</div>
              <div className="text-xs text-[#059669]">Equivalent Percentage • Approx. 4.0 GPA Scale (linear): {((cgpa / 10) * 4).toFixed(2)} / 4.0</div>
            </div>
          )}
          <p className="text-[11px] text-[#64748B]">Conversion formulas vary by board/university — confirm the formula your institution prescribes before using this on an application.</p>
        </div>
      )}

      {mode === "average-ratio-fraction-calculator" && (() => {
        const nums = numList.split(/[,\s]+/).filter((t) => t.trim() !== "").map(Number).filter((n) => Number.isFinite(n));
        const avg = nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
        const ratioValid = Number.isInteger(ratioA) && Number.isInteger(ratioB) && ratioA > 0 && ratioB > 0;
        const g = ratioValid ? gcd(ratioA, ratioB) : 1;
        const fracValid = [frac1N, frac1D, frac2N, frac2D].every(Number.isInteger) && frac1D !== 0 && frac2D !== 0;
        const fNum = frac1N * frac2D + frac2N * frac1D;
        const fDen = frac1D * frac2D;
        const fg = fracValid && fNum !== 0 ? gcd(fNum, fDen) : 1;
        return (
          <div className="space-y-4">
            <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <label className="block text-xs font-bold">Average Calculator (comma separated)</label>
              <input type="text" value={numList} onChange={(e) => setNumList(e.target.value)} className="w-full px-3 py-2 rounded border border-[#CBD5E1] text-xs" />
              <div className="text-xs font-bold text-[#047857]">{nums.length ? <>Count: {nums.length} • Sum: {nums.reduce((a, b) => a + b, 0)} • Average: {avg.toFixed(2)}</> : <span className="text-[#DC2626]">Enter at least one number, e.g. 10, 20, 30.</span>}</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <label className="block text-xs font-bold">Simplify Ratio</label>
                <div className="flex items-center gap-2">
                  <input type="number" value={ratioA} onChange={(e) => setRatioA(Number(e.target.value))} className="w-20 px-2 py-1.5 rounded border border-[#CBD5E1] text-xs" />
                  <span>:</span>
                  <input type="number" value={ratioB} onChange={(e) => setRatioB(Number(e.target.value))} className="w-20 px-2 py-1.5 rounded border border-[#CBD5E1] text-xs" />
                </div>
                <div className="text-xs font-bold text-[#047857]">{ratioValid ? <>Simplified: {ratioA / g} : {ratioB / g}</> : <span className="text-[#DC2626]">Enter positive whole numbers.</span>}</div>
              </div>
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <label className="block text-xs font-bold">Add Fractions</label>
                <div className="flex items-center gap-1.5 text-xs">
                  <input type="number" value={frac1N} onChange={(e) => setFrac1N(Number(e.target.value))} className="w-12 px-2 py-1 rounded border" />/
                  <input type="number" value={frac1D} onChange={(e) => setFrac1D(Number(e.target.value))} className="w-12 px-2 py-1 rounded border" />
                  <span>+</span>
                  <input type="number" value={frac2N} onChange={(e) => setFrac2N(Number(e.target.value))} className="w-12 px-2 py-1 rounded border" />/
                  <input type="number" value={frac2D} onChange={(e) => setFrac2D(Number(e.target.value))} className="w-12 px-2 py-1 rounded border" />
                </div>
                <div className="text-xs font-bold text-[#047857]">{fracValid ? <>Result: {fNum === 0 ? "0" : `${fNum / fg} / ${fDen / fg}`} ({(fNum / fDen).toFixed(3)})</> : <span className="text-[#DC2626]">Use whole numbers; denominators cannot be 0.</span>}</div>
              </div>
            </div>
          </div>
        );
      })()}

      {mode === "time-hours-calculator" && (() => {
        const [sh, sm] = timeStart.split(":").map(Number);
        const [eh, em] = timeEnd.split(":").map(Number);
        const timeValid = [sh, sm, eh, em].every(Number.isFinite) && !badNum(hourlyRate) && hourlyRate >= 0;
        let mins = eh * 60 + em - (sh * 60 + sm);
        const overnight = mins < 0;
        if (mins < 0) mins += 1440;
        const hrs = mins / 60;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Start Time</label>
                <input type="time" value={timeStart} onChange={(e) => setTimeStart(e.target.value)} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">End Time</label>
                <input type="time" value={timeEnd} onChange={(e) => setTimeEnd(e.target.value)} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Hourly Rate (₹)</label>
                <input type="number" value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              </div>
            </div>
            {!timeValid ? <InputError msg="Select both times and enter an hourly rate of 0 or more." /> : (
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-center">
                <div className="text-xl font-extrabold text-[#047857]">{Math.floor(mins / 60)}h {mins % 60}m ({hrs.toFixed(2)} hrs)</div>
                <div className="text-xs text-[#059669]">Estimated Pay: ₹{(hrs * hourlyRate).toFixed(2)}{overnight ? " • End time treated as next day (overnight shift)" : ""}</div>
              </div>
            )}
          </div>
        );
      })()}

      {mode === "salary-income-tax-calculator" && (() => {
        // FY 2025-26 (AY 2026-27), new regime u/s 115BAC, salary income:
        // slabs 0-4L nil, 4-8L 5%, 8-12L 10%, 12-16L 15%, 16-20L 20%, 20-24L 25%, >24L 30%;
        // standard deduction ₹75,000; s.87A rebate up to ₹60,000 for taxable income up to ₹12L,
        // with marginal relief just above ₹12L (tax capped at income above ₹12L).
        const taxValid = !badNum(annualIncome) && annualIncome >= 0;
        const taxable = Math.max(0, annualIncome - 75000);
        let tax = 0;
        if (taxable > 400000) tax += Math.min(400000, taxable - 400000) * 0.05;
        if (taxable > 800000) tax += Math.min(400000, taxable - 800000) * 0.1;
        if (taxable > 1200000) tax += Math.min(400000, taxable - 1200000) * 0.15;
        if (taxable > 1600000) tax += Math.min(400000, taxable - 1600000) * 0.2;
        if (taxable > 2000000) tax += Math.min(400000, taxable - 2000000) * 0.25;
        if (taxable > 2400000) tax += (taxable - 2400000) * 0.3;
        if (taxable <= 1200000) tax = 0; // s.87A rebate covers full tax up to ₹12L taxable
        else tax = Math.min(tax, taxable - 1200000); // marginal relief
        const cess = tax * 0.04;
        const totalTax = tax + cess;
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Annual Gross Salary / Income (₹)</label>
              <input type="number" value={annualIncome} onChange={(e) => setAnnualIncome(Number(e.target.value))} className="w-full px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
            </div>
            {!taxValid && <InputError msg="Annual income cannot be negative." />}
            {taxValid && <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              {[
                ["Monthly Gross", `₹${Math.round(annualIncome / 12).toLocaleString("en-IN")}`],
                ["Est. Annual Tax (New Regime, FY 2025-26)", `₹${Math.round(totalTax).toLocaleString("en-IN")}`],
                ["Monthly In-Hand", `₹${Math.round((annualIncome - totalTax) / 12).toLocaleString("en-IN")}`],
              ].map(([k, v]) => (
                <div key={String(k)} className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0]">
                  <div className="text-lg font-extrabold text-[#047857]">{v}</div>
                  <div className="text-[11px] font-semibold text-[#059669]">{k}</div>
                </div>
              ))}
            </div>}
            <p className="text-[11px] text-[#64748B]">Estimate for FY 2025-26 (AY 2026-27), new tax regime, salary income only: standard deduction ₹75,000, Section 87A rebate up to ₹12 lakh taxable income with marginal relief, plus 4% health &amp; education cess. Excludes surcharge, special-rate income (e.g. capital gains), other deductions/exemptions and PF/ESI. Verify on incometax.gov.in before filing.</p>
          </div>
        );
      })()}

      {mode === "electricity-fuel-calculator" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">Electricity Bill Estimator</h3>
            <div className="grid grid-cols-3 gap-2">
              <input type="number" value={watts} onChange={(e) => setWatts(Number(e.target.value))} placeholder="Watts" aria-label="Watts" className="px-2 py-1.5 rounded border text-xs" />
              <input type="number" value={hoursDay} onChange={(e) => setHoursDay(Number(e.target.value))} placeholder="Hrs/Day" aria-label="Hours per day" className="px-2 py-1.5 rounded border text-xs" />
              <input type="number" value={unitCost} onChange={(e) => setUnitCost(Number(e.target.value))} placeholder="₹/Unit" aria-label="Rupees per unit" className="px-2 py-1.5 rounded border text-xs" />
            </div>
            <div className="text-xs font-bold text-[#047857]">
              {badNum(watts, hoursDay, unitCost) || watts < 0 || hoursDay < 0 || hoursDay > 24 || unitCost < 0
                ? <span className="text-[#DC2626]">Enter watts ≥ 0, hours/day between 0 and 24, and unit cost ≥ 0.</span>
                : <>Monthly Units (30 days): {(((watts * hoursDay) / 1000) * 30).toFixed(1)} kWh • Est. Bill: ₹{((((watts * hoursDay) / 1000) * 30) * unitCost).toFixed(2)} (excludes fixed charges &amp; slab rates)</>}
            </div>
          </div>
          <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-bold">Fuel Cost Calculator</h3>
            <div className="grid grid-cols-3 gap-2">
              <input type="number" value={tripKm} onChange={(e) => setTripKm(Number(e.target.value))} placeholder="Distance km" aria-label="Distance in km" className="px-2 py-1.5 rounded border text-xs" />
              <input type="number" value={mileage} onChange={(e) => setMileage(Number(e.target.value))} placeholder="km/L" aria-label="Mileage km per litre" className="px-2 py-1.5 rounded border text-xs" />
              <input type="number" value={fuelPrice} onChange={(e) => setFuelPrice(Number(e.target.value))} placeholder="₹/L" aria-label="Fuel price per litre" className="px-2 py-1.5 rounded border text-xs" />
            </div>
            <div className="text-xs font-bold text-[#047857]">
              {badNum(tripKm, mileage, fuelPrice) || tripKm < 0 || mileage <= 0 || fuelPrice < 0
                ? <span className="text-[#DC2626]">Enter distance ≥ 0, mileage above 0 km/L, and fuel price ≥ 0.</span>
                : <>Fuel Needed: {(tripKm / mileage).toFixed(2)} L • Total Cost: ₹{((tripKm / mileage) * fuelPrice).toFixed(2)}</>}
            </div>
          </div>
        </div>
      )}

      {mode === "unit-converter" && (() => {
        const unitsMap: Record<string, string[]> = {
          length: ["m", "km", "cm", "mm", "ft", "in", "mi"],
          weight: ["kg", "g", "mg", "lb", "oz", "ton"],
          temp: ["C", "F", "K"],
          area: ["sqm", "sqft", "acre", "hectare", "sqkm"],
          volume: ["l", "ml", "gal", "cum"],
        };
        const opts = unitsMap[unitCat];
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(["length", "weight", "temp", "area", "volume"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setUnitCat(c);
                    setUnitFrom(unitsMap[c][0]);
                    setUnitTo(unitsMap[c][1]);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize border ${
                    unitCat === c ? "bg-[#059669] text-white border-[#059669]" : "bg-white border-[#CBD5E1]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input type="number" value={unitInput} onChange={(e) => setUnitInput(Number(e.target.value))} className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs" />
              <select value={unitFrom} onChange={(e) => setUnitFrom(e.target.value)} className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs">
                {opts.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
              <select value={unitTo} onChange={(e) => setUnitTo(e.target.value)} className="px-3 py-2 rounded-[10px] border border-[#CBD5E1] text-xs">
                {opts.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
            <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-center text-lg font-extrabold text-[#047857]">
              {badNum(unitInput)
                ? <span className="text-sm text-[#DC2626]">Enter a valid number.</span>
                : <>{unitInput} {unitFrom} = {Number(convertUnit().toPrecision(8))} {unitTo}</>}
            </div>
            <p className="text-[11px] text-[#64748B]">gal = US gallon, ton = metric tonne (1000 kg).{unitCat === "temp" && ((unitFrom === "C" && unitInput < -273.15) || (unitFrom === "F" && unitInput < -459.67) || (unitFrom === "K" && unitInput < 0)) ? " Note: input is below absolute zero, which is physically impossible." : ""}</p>
          </div>
        );
      })()}
    </div>
  );
}
