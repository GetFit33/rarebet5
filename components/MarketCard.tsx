"use client";
import Link from 'next/link';
import { bars } from '@/lib/polymarket';
export default function MarketCard({ m }: any){
  const yes = m?.outcomePrices?.[0] ?? 50;
  const vol = Number(m?.volume24hr || 0);
  const liq = Number(m?.liquidity || 0);
  const max = Math.max(vol, liq, 1);
  const volumePct = Math.max(6, Math.round((vol / max) * 100));
  const liquidityPct = Math.max(6, Math.round((liq / max) * 100));
  return <article className="marketCard animated"><div className="mTop"><div className="mIcon">{(m.category||'◈').slice(0,1)}</div><div><h3>{m.question}</h3><p>{m.category||'Market'}</p></div><span className="tag">YES {Math.round(yes)}%</span></div><div className="bar"><span style={{width:`${Math.round(yes)}%`}}/></div><div className="dualBars"><div><small>Volume</small><div className="miniBar"><span style={{width:`${volumePct}%`}}/></div></div><div><small>Liquidity</small><div className="miniBar"><span style={{width:`${liquidityPct}%`}}/></div></div></div><div className="sparkRow"><small>${vol.toLocaleString()} · liq ${liq.toLocaleString()}</small><Link className="btn small" href={`/market/${m.slug || encodeURIComponent(m.question)}`}>View</Link></div></article> }