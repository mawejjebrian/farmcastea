'use client';

import { FormEvent, useState } from 'react';

type Message = { id: string; role: 'user' | 'assistant'; content: string };
type Conversation = { id: string; title: string };

const starters = [
  'Help me plan this week on my farm.',
  'What should I monitor on my crops?',
  'Help me understand a crop problem.',
  'How can I prepare for changing rainfall?'
];

export function FarmerAssistantChat({ conversations, initialConversationId, initialMessages }: {
  conversations: Conversation[];
  initialConversationId: string | null;
  initialMessages: Message[];
}) {
  const [items, setItems] = useState(conversations);
  const [conversationId, setConversationId] = useState(initialConversationId);
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  function newConversation() {
    setConversationId(null);
    setMessages([]);
    setDraft('');
    setError('');
  }

  async function send(event?: FormEvent) {
    event?.preventDefault();
    const message = draft.trim();
    if (!message || pending) return;
    setPending(true);
    setError('');
    const temporaryId = 'local-' + Date.now();
    setMessages((current) => [...current, { id: temporaryId, role: 'user', content: message }]);
    setDraft('');
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, conversationId })
      });
      const result = await response.json();
      if (!conversationId && result.conversationId) {
        setConversationId(result.conversationId);
        setItems((current) => [{ id: result.conversationId, title: message.slice(0, 76) }, ...current.filter((item) => item.id !== result.conversationId)]);
      }
      if (!response.ok) throw new Error(result.error || 'The assistant could not respond.');
      setMessages((current) => [...current, { id: 'reply-' + Date.now(), role: 'assistant', content: result.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setMessages((current) => current.filter((item) => item.id !== temporaryId));
      setDraft(message);
    } finally {
      setPending(false);
    }
  }

  return <div className="assistant-layout">
    <aside className="assistant-history">
      <button type="button" className="assistant-new" onClick={newConversation}>＋ New conversation</button>
      <span className="assistant-history-label">YOUR CONVERSATIONS</span>
      {items.length ? items.map((item) => <a key={item.id} className={'assistant-history-item' + (item.id === conversationId ? ' selected' : '')} href={'/app/assistant?conversation=' + encodeURIComponent(item.id)}>{item.title}</a>) : <p className="assistant-history-empty">Your saved conversations will appear here.</p>}
      <p className="assistant-private-note">🔒 Your conversations are private to your signed-in account.</p>
    </aside>
    <section className="assistant-chat-panel">
      <header className="assistant-chat-header"><div className="assistant-orb">✳</div><div><strong>FARMCAST AI</strong><small>Grounded in your farm records and conversation history</small></div><span className="assistant-online">READY</span></header>
      <div className="assistant-messages" aria-live="polite">
        {!messages.length && <div className="assistant-welcome"><span className="assistant-welcome-icon">🌱</span><h2>Let’s work on your farm.</h2><p>I can help you think through crop care, field observations and farming decisions. As you add farm details and chat, my guidance can use that saved context.</p><div className="assistant-starters">{starters.map((starter) => <button key={starter} type="button" onClick={() => setDraft(starter)}>{starter} <span>↗</span></button>)}</div></div>}
        {messages.map((item) => <article key={item.id} className={'assistant-message ' + item.role}><span>{item.role === 'user' ? 'YOU' : 'FARMCAST AI'}</span><p>{item.content}</p></article>)}
        {pending && <article className="assistant-message assistant"><span>FARMCAST AI</span><p className="assistant-thinking">Considering your farm context…</p></article>}
      </div>
      {error && <p className="assistant-error" role="alert">{error}</p>}
      <form className="assistant-composer" onSubmit={send}>
        <textarea value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={1500} rows={2} placeholder="Ask about your crops, farm conditions or next steps…" aria-label="Message FARMCAST AI" />
        <div><small>AI guidance can be incomplete. Avoid sharing passwords or sensitive personal information.</small><button type="submit" disabled={pending || !draft.trim()}>{pending ? 'Thinking…' : 'Send message'} <span>→</span></button></div>
      </form>
    </section>
  </div>;
}
