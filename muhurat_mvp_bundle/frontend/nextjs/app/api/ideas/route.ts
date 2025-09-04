import { NextResponse } from 'next/server';

export async function POST(req: Request){
  const body = await req.json();
  const amount = body?.amount ?? 50000;
  const risk = body?.risk ?? 'M';
  // Load mock from bundled fixtures
  const mod = risk === 'C' ? 'C' : risk === 'A' ? 'A' : 'M';
  const url = new URL('../fixtures/portfolio_'+mod+'.json', import.meta.url);
  const demo = await fetch(url).then(r=>r.json());
  const scale = amount/50000;
  demo.portfolio = demo.portfolio.map((l:any)=>({ ...l, qty: Math.max(1, Math.round(l.qty*scale)) }));
  demo.expected_spend = Math.round(demo.expected_spend*scale);
  return NextResponse.json(demo);
}
