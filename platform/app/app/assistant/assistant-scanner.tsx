'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useWorkspaceLanguage } from '../workspace-language';

type Farm = { id: string; farm_name: string | null };
type Crop = { id: string; farm_id: string; crop_name: string; variety: string | null };
type Message = { role: 'user' | 'model'; content: string };

function fileToBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const comma = result.indexOf(',');
      if (comma < 0) reject(new Error('The photo could not be read.'));
      else resolve(result.slice(comma + 1));
    };
    reader.onerror = () => reject(new Error('The photo could not be read.'));
    reader.readAsDataURL(file);
  });
}

export default function AssistantScanner({ farms, crops, preferredLanguage }: { farms: Farm[]; crops: Crop[]; preferredLanguage: string }) {
  const { language: workspaceLanguage, setLanguage: setWorkspaceLanguage } = useWorkspaceLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [farmId, setFarmId] = useState(farms[0]?.id || '');
  const [cropId, setCropId] = useState('');
  const [language, setLanguage] = useState(['en', 'lg', 'sw'].includes(preferredLanguage) ? preferredLanguage : 'en');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const farmCrops = crops.filter((crop) => crop.farm_id === farmId);
  const selectedFarm = farms.find((farm) => farm.id === farmId);
  const selectedCrop = crops.find((crop) => crop.id === cropId);

  useEffect(() => { setLanguage(workspaceLanguage); }, [workspaceLanguage]);
  useEffect(() => {
    if (!image) { setPreview(''); return; }
    const url = URL.createObjectURL(image); setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, busy]);

  function chooseImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] || null;
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { setError('Choose a JPG, PNG or WebP photo.'); event.target.value = ''; return; }
    if (file.size > 2.7 * 1024 * 1024) { setError('Please choose a photo smaller than 2.7 MB.'); event.target.value = ''; return; }
    setError(''); setImage(file);
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const prompt = question.trim() || (image ? 'Please examine this crop photo. Describe the visible symptoms, possible causes and safe next steps. Be clear about uncertainty.' : '');
    if (!prompt) { setError('Write a question or attach a crop photo first.'); return; }
    if (prompt.length > 1500) { setError('Please keep your question under 1,500 characters.'); return; }
    const nextMessages: Message[] = [...messages, { role: 'user' as const, content: prompt }].slice(-12);
    setMessages(nextMessages); setQuestion(''); setError(''); setBusy(true);
    try {
      const payload: Record<string, unknown> = {
        messages: nextMessages,
        context: { country: 'Uganda', location: selectedFarm?.farm_name || 'Uganda', crop: selectedCrop?.crop_name || 'not specified', language },
      };
      if (image) payload.image = { mimeType: image.type, data: await fileToBase64(image) };
      const response = await fetch('/api/assistant', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), cache: 'no-store' });
      const data = await response.json();
      if (!response.ok || typeof data.answer !== 'string') throw new Error(data.error || 'The crop assistant is temporarily unavailable.');
      setMessages([...nextMessages, { role: 'model' as const, content: data.answer }].slice(-12));
      setImage(null);
      const input = document.getElementById('crop-photo-input') as HTMLInputElement | null;
      if (input) input.value = '';
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The crop assistant is temporarily unavailable.');
      setMessages(nextMessages);
    } finally { setBusy(false); }
  }

  return <div className="assistant-workspace">
    <section className="assistant-context-panel">
      <span className="eyebrow dark">PERSONALISE YOUR QUESTION</span>
      <div className="assistant-context-grid">
        <label>Farm<select value={farmId} onChange={(event) => { setFarmId(event.target.value); setCropId(''); }}><option value="">General Uganda guidance</option>{farms.map((farm) => <option key={farm.id} value={farm.id}>{farm.farm_name || 'Unnamed farm'}</option>)}</select></label>
        <label>Crop<select value={cropId} onChange={(event) => setCropId(event.target.value)}><option value="">Choose a crop (optional)</option>{farmCrops.map((crop) => <option key={crop.id} value={crop.id}>{crop.crop_name}{crop.variety ? ' · ' + crop.variety : ''}</option>)}</select></label>
        <label>Response language<select value={language} onChange={(event) => { const next = event.target.value as 'en' | 'lg' | 'sw'; setLanguage(next); setWorkspaceLanguage(next); }}><option value="en">English</option><option value="lg">Luganda</option><option value="sw">Kiswahili</option></select></label>
      </div>
    </section>
    <section className="assistant-chat-panel">
      <div className="assistant-chat-heading"><div><span className="assistant-live-dot" /><div><strong>FARMCAST EA Crop Intelligence</strong><small>Ask a question or scan a crop photo</small></div></div><span className="assistant-secure-label">PRIVATE SESSION</span></div>
      <div className="assistant-messages" aria-live="polite">
        {!messages.length && <div className="assistant-welcome"><span className="assistant-welcome-orbit">✦</span><h2>What is happening in your field?</h2><p>Ask about crop growth, pests, soil, rainfall or farm activities. You can also upload a clear photo of the affected plant.</p><div className="assistant-suggestions"><button type="button" onClick={() => setQuestion('Why are the leaves on my maize turning yellow?')}>Why are my maize leaves yellow?</button><button type="button" onClick={() => setQuestion('How can I check whether my beans are ready for harvest?')}>How do I check crop maturity?</button><button type="button" onClick={() => setQuestion('What should I monitor after heavy rainfall?')}>What should I check after heavy rain?</button></div></div>}
        {messages.map((message, index) => <article className={'assistant-message ' + (message.role === 'user' ? 'from-farmer' : 'from-assistant')} key={index}><span>{message.role === 'user' ? 'YOU' : 'FARMCAST EA'}</span><p>{message.content}</p></article>)}
        {busy && <div className={'assistant-message from-assistant assistant-pending' + (image ? ' scanning' : '')}><span>{image ? 'IMAGE ANALYSIS IN PROGRESS' : 'FARMCAST EA IS THINKING'}</span><div className="assistant-scan-line"><i/><i/><i/></div></div>}
        <div ref={endRef}/>
      </div>
      <form className="assistant-composer" onSubmit={sendMessage}>
        {preview && <div className="assistant-image-preview"><img src={preview} alt="Selected crop for analysis"/><div><strong>Photo ready for analysis</strong><small>The assistant will examine this image when you send your message.</small></div><button type="button" onClick={() => setImage(null)} aria-label="Remove photo">×</button></div>}
        <textarea value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={1500} rows={3} placeholder="Describe what you see or ask a farming question…" disabled={busy}/>
        {error && <p className="form-feedback error" role="alert">{error}</p>}
        <p className="assistant-photo-privacy">When you send a crop photo, it is shared with our AI service for analysis. Avoid including faces or personal information.</p>
        <div className="assistant-composer-actions"><label className="assistant-upload-button" htmlFor="crop-photo-input">＋ Add crop photo</label><input id="crop-photo-input" type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={chooseImage}/><span>{question.length}/1,500</span><button type="submit" disabled={busy || (!question.trim() && !image)}>{busy ? 'Analysing…' : 'Send to assistant'} <b>→</b></button></div>
      </form>
    </section>
    <p className="assistant-caution">AI guidance can be incomplete. For serious crop loss or uncertain treatment decisions, confirm findings with a qualified local agricultural extension worker.</p>
  </div>;
}
