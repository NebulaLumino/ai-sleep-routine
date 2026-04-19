'use client';
import { useState } from 'react';
export default function SleepRoutinePage() {
  const [form, setForm] = useState({ bedtime:'', wakeTime:'', sleepQuality:'ok', avgSleepHours:'', interruptions:'', exerciseFrequency:'regular', caffeineLast:'', screenTimeBeforeBed:'', stressLevel:'medium', morningEnergy:'medium', sleepGoals:'' });
  const [output, setOutput] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const gen = async () => { setLoading(true); setError(''); setOutput(''); try { const r = await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)}); const d = await r.json(); if(!r.ok)throw new Error(d.error||'failed'); setOutput(d.result); }catch(e:any){setError(e.message);}finally{setLoading(false);} };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10"><h1 className="text-4xl font-bold text-indigo-400 mb-2">😴 Sleep Quality & Morning Routine</h1><p className="text-gray-400">AI analysis of your sleep patterns with morning routine optimization.</p></header>
        <div className="space-y-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-indigo-400">Sleep Data</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm text-gray-400 mb-1">Bedtime</label><input type="time" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" value={form.bedtime} onChange={e=>setForm({...form,bedtime:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Wake time</label><input type="time" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" value={form.wakeTime} onChange={e=>setForm({...form,wakeTime:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Avg sleep hours</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" placeholder="7.5" value={form.avgSleepHours} onChange={e=>setForm({...form,avgSleepHours:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Sleep quality</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" value={form.sleepQuality} onChange={e=>setForm({...form,sleepQuality:e.target.value})}>{['poor','ok','good','excellent'].map(q=><option key={q}>{q}</option>)}</select></div>
              <div><label className="block text-sm text-gray-400 mb-1">Interruptions per night</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" placeholder="2" value={form.interruptions} onChange={e=>setForm({...form,interruptions:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Exercise frequency</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" value={form.exerciseFrequency} onChange={e=>setForm({...form,exerciseFrequency:e.target.value})}>{['none','light','regular','intense'].map(e=><option key={e}>{e}</option>)}</select></div>
              <div><label className="block text-sm text-gray-400 mb-1">Last caffeine (hrs before bed)</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" placeholder="4" value={form.caffeineLast} onChange={e=>setForm({...form,caffeineLast:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Screen time before bed (min)</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" placeholder="60" value={form.screenTimeBeforeBed} onChange={e=>setForm({...form,screenTimeBeforeBed:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Stress level</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" value={form.stressLevel} onChange={e=>setForm({...form,stressLevel:e.target.value})}>{['low','medium','high'].map(s=><option key={s}>{s}</option>)}</select></div>
              <div><label className="block text-sm text-gray-400 mb-1">Morning energy</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" value={form.morningEnergy} onChange={e=>setForm({...form,morningEnergy:e.target.value})}>{['low','medium','high'].map(e=><option key={e}>{e}</option>)}</select></div>
            </div>
            <div><label className="block text-sm text-gray-400 mb-1">Sleep goals</label><textarea className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500" rows={2} placeholder="e.g. wake up more refreshed, fall asleep faster, reduce interruptions" value={form.sleepGoals} onChange={e=>setForm({...form,sleepGoals:e.target.value})}/></div>
            <button onClick={gen} disabled={loading} className="w-full py-3 rounded-lg font-semibold bg-indigo-600 hover:bg-indigo-500 transition-all disabled:opacity-50">{loading?'Analyzing...':'✨ Analyze & Optimize'}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          {output && <div className="bg-gray-800/50 border border-indigo-500/30 rounded-xl p-6"><h3 className="text-lg font-semibold text-indigo-400 mb-4">Sleep Analysis & Morning Routine</h3><div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div></div>}
        </div>
      </div>
    </div>
  );
}
