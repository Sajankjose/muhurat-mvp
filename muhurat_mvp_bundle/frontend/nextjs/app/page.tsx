'use client';

import { useState } from 'react';

type Step = 'otp'|'quiz'|'amount'|'ideas'|'confirm';

export default function Home() {
  const [step,setStep] = useState<Step>('otp');
  const [name,setName] = useState('');
  const [mobile,setMobile] = useState('');
  const [risk,setRisk] = useState<'C'|'M'|'A'|'?'>('?');
  const [amount,setAmount] = useState(50000);
  const [portfolio,setPortfolio] = useState<any|null>(null);
  const [pname,setPname] = useState('');

  async function startQuiz(){
    setStep('quiz');
  }

  async function submitQuiz(r:'C'|'M'|'A'){
    setRisk(r);
    setStep('amount');
  }

  async function getIdeas(){
    const res = await fetch('/api/ideas', {method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ amount, risk }) });
    const data = await res.json();
    setPortfolio(data);
    setPname(data.suggested_name || 'Lakshmi 2025');
    setStep('ideas');
  }

  async function queueBasket(){
    await fetch('/api/basket/queue', {method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ portfolio_id: portfolio?.id || 'demo', price_protection: 'market', name: pname }) });
    setStep('confirm');
  }

  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-bold">🪔 Diwali Muhurat Portfolio</h1>
        <p className="text-sm opacity-70">Hyper‑personalised investment ideas from Geojit</p>
      </header>

      {step === 'otp' && (
        <section className="bg-white rounded-2xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-lg">Welcome</h2>
          <div className="grid gap-3">
            <input className="border rounded p-2" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
            <input className="border rounded p-2" placeholder="Mobile (OTP simulated)" value={mobile} onChange={e=>setMobile(e.target.value)} />
            <button onClick={startQuiz} className="rounded-xl bg-amber-500 text-white px-4 py-2">Start</button>
          </div>
          <p className="text-xs opacity-70">Soft login simulated for MVP demo.</p>
        </section>
      )}

      {step === 'quiz' && (
        <section className="bg-white rounded-2xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-lg">Quick Risk Check</h2>
          <p className="text-sm">If your portfolio drops 5% in a month, how do you react?</p>
          <div className="flex gap-3">
            <button onClick={()=>submitQuiz('C')} className="rounded-xl bg-slate-200 px-4 py-2">Stay calm</button>
            <button onClick={()=>submitQuiz('M')} className="rounded-xl bg-slate-200 px-4 py-2">Bit worried</button>
            <button onClick={()=>submitQuiz('A')} className="rounded-xl bg-slate-200 px-4 py-2">Exit quickly</button>
          </div>
        </section>
      )}

      {step === 'amount' && (
        <section className="bg-white rounded-2xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-lg">Investment Amount</h2>
          <input type="number" className="border rounded p-2" value={amount} onChange={e=>setAmount(parseInt(e.target.value||'0',10))}/>
          <button onClick={getIdeas} className="rounded-xl bg-amber-500 text-white px-4 py-2">Get Ideas</button>
          <p className="text-xs opacity-70">We’ll personalise ideas based on your quick profile.</p>
        </section>
      )}

      {step === 'ideas' && portfolio && (
        <section className="bg-white rounded-2xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-lg">Your Muhurat Portfolio Ideas</h2>
          <p className="text-sm">{portfolio.rationales?.overall}</p>
          <div className="border rounded-xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-slate-50"><th className="text-left p-2">Stock</th><th className="text-left p-2">Alloc %</th><th className="text-left p-2">Qty</th><th className="text-left p-2">Why</th></tr></thead>
              <tbody>
                {portfolio.portfolio.map((l:any)=>(
                  <tr key={l.symbol} className="border-t">
                    <td className="p-2">{l.symbol}</td>
                    <td className="p-2">{l.alloc_pct}</td>
                    <td className="p-2">{l.qty}</td>
                    <td className="p-2">{l.why_short}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid gap-2">
            <label className="text-sm">Name your portfolio</label>
            <input className="border rounded p-2" value={pname} onChange={e=>setPname(e.target.value)} />
          </div>
          <div className="flex gap-3">
            <button onClick={queueBasket} className="rounded-xl bg-amber-600 text-white px-4 py-2">Queue for Muhurat</button>
            <a href="tel:1800000000" className="rounded-xl bg-slate-200 px-4 py-2">Talk to Support</a>
          </div>
          <p className="text-xs opacity-70">Disclaimer: These are investment ideas, not advice. Market risks apply.</p>
        </section>
      )}

      {step === 'confirm' && (
        <section className="bg-white rounded-2xl shadow p-6 space-y-2 text-center">
          <h2 className="font-semibold text-lg">All set 🎉</h2>
          <p>Your basket is queued for Muhurat execution. You’ll get a confirmation before execution.</p>
        </section>
      )}
    </main>
  );
}
