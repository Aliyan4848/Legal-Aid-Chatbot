import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { apiClient } from '../utils/api';
import { topics } from '../utils/topics';
import { useChatStore } from '../store/chatStore';

export default function ChatInterface() {
  const router = useRouter();
  const { messages, selectedCategory, isLoading, setLoading, setSelectedCategory, addMessage, clearMessages } = useChatStore();
  const [options, setOptions] = useState(topics.map(t => ({key:t.key,name:t.name})));
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLTextAreaElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let mounted = true;
    apiClient.getCategories().then(data => {
      const entries = Object.entries(data.categories || {}) as [string, { name:string }][];
      if (mounted && entries.length) setOptions(entries.map(([key,t])=>({key,name:t.name})));
    }).catch(() => { /* Built-in topics remain available offline. */ });
    return () => { mounted = false; };
  }, []);
  useEffect(() => {
    const key = router.query.topic;
    if(typeof key === 'string' && topics.some(t=>t.key===key)) setSelectedCategory(key);
  }, [router.query.topic,setSelectedCategory]);
  useEffect(() => {
    if(transcript.current) transcript.current.scrollTop=transcript.current.scrollHeight;
  },[messages,isLoading]);
  function fillQuestion(text:string) {
    setDraft(text);
    input.current?.focus();
  }
  async function send() {
    const text = draft.trim();
    if (!text || useChatStore.getState().isLoading) return;
    let session = useChatStore.getState().sessionId;
    if (!session) {
      session = Array.from(crypto.getRandomValues(new Uint8Array(16)), b=>b.toString(16).padStart(2,'0')).join('');
      useChatStore.getState().setSessionId(session);
    }
    const id=String(Date.now());
    addMessage({id,role:'user',content:text,timestamp:new Date()});
    setDraft(''); setLoading(true);
    try {
      const reply=await apiClient.sendMessage(text,session,selectedCategory);
      if(typeof reply.response!=='string' || !reply.response.trim()) throw new Error('Empty response');
      addMessage({id:id+'-answer',role:'assistant',content:reply.response,timestamp:new Date()});
    } catch {
      addMessage({id:id+'-error',role:'error',content:text,timestamp:new Date()});
    } finally { setLoading(false); }
  }
  const prompts=selectedCategory ? topics.filter(t=>t.key===selectedCategory) : topics.slice(0,3);
  return <div className="desk">
    <div className="tools"><label>Legal topic<select value={selectedCategory} onChange={e=>setSelectedCategory(e.target.value)}>
      <option value="">All topics</option>{options.map(t=><option key={t.key} value={t.key}>{t.name}</option>)}
    </select></label>{messages.length>0 && <button className="plain" disabled={isLoading} onClick={()=>{
      if(window.confirm('Clear this conversation from the screen and start a new session?')){
        clearMessages(); useChatStore.getState().setSessionId(''); setDraft(''); input.current?.focus();
      }
    }}>Clear chat</button>}</div>
    <div className="transcript" role="region" aria-label="Conversation" tabIndex={0} ref={transcript}>
      {!messages.length ? <div className="welcome"><span className="seal" aria-hidden="true">⚖︎</span><h1>What would you like<br/>to <em>understand?</em></h1>
        <p>Write your question, or choose a starting point below.</p><div className="suggestions">{prompts.map(t=><button key={t.key} onClick={()=>fillQuestion(t.prompt)}>{t.prompt}<span aria-hidden="true">↗</span></button>)}</div></div> : <h1 className="sr-only">Legal aid conversation</h1>}
      <div role="log" aria-label="Messages">{messages.map(m=><article className={'message '+m.role} key={m.id}>
        <strong>{m.role==='user'?'You':m.role==='error'?'Message unsuccessful':'Legal Aid Assistant'}</strong>
        {m.role==='error'?<><p>The assistant could not return an answer.</p><button className="plain" onClick={()=>fillQuestion(m.content)}>Edit and retry</button></>:<p dir="auto">{m.content}</p>}
      </article>)}</div><div role="status">{isLoading && 'Preparing your answer…'}</div>
    </div>
    <form className="composer" onSubmit={e=>{e.preventDefault(); void send();}}><label htmlFor="question">Your question</label>
      <div className="entry"><textarea id="question" ref={input} rows={2} dir="auto" value={draft} placeholder="Ask in English or Urdu…" onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{
        if(e.key==='Enter' && !e.shiftKey && !e.nativeEvent.isComposing){ e.preventDefault(); void send(); }
      }}/><button className="action" disabled={!draft.trim() || isLoading}>Send ↑</button></div>
      <small>AI-generated legal information. Leave out personal details.</small>
    </form>
  </div>;
}
