import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Guitar, Menu, X, Instagram, MapPin, Clock3, CheckCircle2, Music2, ShieldCheck, Users, CalendarDays, Wallet, LogOut, Plus, Search, Phone, ChevronDown } from "lucide-react";
import { isBackendConfigured, supabase, type Lead, type Student, type Lesson, type Payment } from "./lib/supabase";

const whatsapp = ""; // Configure o número oficial em Configurações antes de publicar.
const levels = ["Iniciante", "Intermediário", "Avançado"];
const nav = [{ label: "A escola", href: "#escola" }, { label: "Aulas", href: "#aulas" }, { label: "Método", href: "#metodo" }, { label: "Dúvidas", href: "#duvidas" }];

function App() {
  const [adminRoute, setAdminRoute] = useState(window.location.pathname.startsWith("/admin"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", age: "", level: "Iniciante", availability: "", message: "" });

  useEffect(() => {
    const onPop = () => setAdminRoute(window.location.pathname.startsWith("/admin"));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const goAdmin = () => { history.pushState({}, "", "/admin/login"); setAdminRoute(true); window.scrollTo(0, 0); };
  const goHome = () => { history.pushState({}, "", "/"); setAdminRoute(false); window.scrollTo(0, 0); };

  async function submitLead(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!supabase) { setFormError("O formulário ainda está sendo configurado. Tente novamente mais tarde ou entre em contato pelo canal oficial da escola."); return; }
    setSending(true);
    const { error } = await supabase.from("leads").insert({
      name: form.name.trim(), phone: form.phone.trim(), age: form.age ? Number(form.age) : null,
      level: form.level, availability: form.availability, message: form.message.trim() || null
    });
    setSending(false);
    if (error) setFormError("Não foi possível enviar agora. Confira os dados e tente novamente.");
    else { setSent(true); setForm({ name: "", phone: "", age: "", level: "Iniciante", availability: "", message: "" }); }
  }

  if (adminRoute) return <Admin onHome={goHome} />;
  return <>
    <header className="site-header">
      <a className="brand" href="#" onClick={goHome}><span className="brand-mark">VK</span><span><b>VIOLÃO</b><small>COM KAIO</small></span></a>
      <nav className={menuOpen ? "nav open" : "nav"}>{nav.map(n => <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>)}<a className="nav-cta" href="#contato">Começar agora <ArrowRight size={15}/></a></nav>
      <button className="mobile-menu" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero">
        <div className="hero-shade"/>
        <div className="hero-content">
          <span className="eyebrow light"><span/> AULAS PRESENCIAIS · NOVA MARINGÁ — MT</span>
          <h1>A música que você<br/><em>sempre quis tocar.</em></h1>
          <p>Aprenda violão no seu ritmo, com orientação próxima e uma metodologia feita para transformar vontade em música.</p>
          <a className="button button-gold" href="#contato">Quero aprender <ArrowRight size={17}/></a>
          <div className="hero-note"><span className="note-line"/> DO PRIMEIRO ACORDE À SUA PRIMEIRA CANÇÃO</div>
        </div>
        <div className="hero-index">VK <span>—</span> 01 / 04</div>
      </section>

      <section className="intro section" id="escola">
        <div className="intro-label"><span className="eyebrow">01 / A ESCOLA</span><span className="vertical-line"/></div>
        <div className="intro-copy"><h2>Mais do que aprender acordes.<br/><em>É encontrar seu som.</em></h2><p>O violão pode fazer parte da sua rotina, dos seus momentos e da sua história. Na VK, cada aluno é acompanhado de perto, respeitando seu tempo e seus objetivos.</p><p className="muted">Um espaço para aprender com consistência, desenvolver confiança e aproveitar cada evolução.</p></div>
        <div className="intro-stamp"><Guitar size={28}/><span>APRENDA<br/>NO SEU RITMO</span></div>
      </section>

      <section className="courses section" id="aulas">
        <div className="section-head"><div><span className="eyebrow">02 / AULAS</span><h2>Seu começo. <em>Seu caminho.</em></h2></div><p>Conteúdo organizado para acompanhar sua evolução, do primeiro contato com o instrumento até novos desafios.</p></div>
        <div className="course-grid">
          <article className="course-card"><span className="course-no">01</span><div className="course-icon"><Music2/></div><h3>Iniciante</h3><p>Conheça o instrumento, aprenda os primeiros acordes, ritmos e comece a tocar suas músicas favoritas.</p><span className="course-tag">PRIMEIROS PASSOS</span></article>
          <article className="course-card featured"><span className="course-no">02</span><div className="course-icon"><Guitar/></div><h3>Intermediário</h3><p>Amplie seu repertório, desenvolva transições, levadas e ganhe mais fluidez ao tocar.</p><span className="course-tag">EVOLUÇÃO</span></article>
          <article className="course-card"><span className="course-no">03</span><div className="course-icon"><Music2/></div><h3>Avançado</h3><p>Aprofunde técnica, interpretação e musicalidade para explorar novas possibilidades.</p><span className="course-tag">APERFEIÇOAMENTO</span></article>
        </div>
      </section>

      <section className="method section" id="metodo"><div className="method-photo"><div className="photo-caption">A JORNADA COMEÇA COM UM ACORDE.</div></div><div className="method-copy"><span className="eyebrow">03 / METODOLOGIA</span><h2>Aprender bem.<br/><em>Sem complicar.</em></h2><p>O aprendizado acontece etapa por etapa. Você pratica, recebe orientação e acompanha sua evolução com objetivos claros.</p><ul><li><CheckCircle2/> Acompanhamento próximo</li><li><CheckCircle2/> Conteúdo por nível</li><li><CheckCircle2/> Prática desde as primeiras aulas</li><li><CheckCircle2/> Evolução respeitando seu ritmo</li></ul><a className="text-link" href="#contato">Converse com a escola <ArrowRight size={16}/></a></div></section>

      <section className="quote-band"><span className="quote-mark">“</span><p>Todo músico começa de algum lugar.<br/><em>O importante é começar.</em></p><span className="eyebrow">VK — VIOLÃO COM KAIO</span></section>

      <section className="contact section" id="contato"><div className="contact-copy"><span className="eyebrow">04 / SEU PRÓXIMO PASSO</span><h2>Vamos começar<br/><em>a tocar?</em></h2><p>Conte um pouco sobre você. A equipe VK poderá entrar em contato para conversar sobre as aulas e explicar os próximos passos.</p><div className="contact-detail"><MapPin/><span><b>Nova Maringá — MT</b><small>Aulas presenciais</small></span></div><div className="contact-detail"><Clock3/><span><b>Horários a combinar</b><small>Consulte disponibilidade</small></span></div></div>
        <div className="form-panel"><div className="form-heading"><span>FALE COM A VK</span><small>INTERESSE EM AULAS</small></div>
          {sent ? <div className="success-state"><CheckCircle2 size={36}/><h3>Mensagem enviada!</h3><p>Seu interesse foi registrado. A escola poderá entrar em contato em breve.</p><button className="text-link" onClick={() => setSent(false)}>Enviar outra mensagem <ArrowRight size={16}/></button></div> :
          <form onSubmit={submitLead}><label>Seu nome<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Como podemos chamar você?"/></label><div className="form-row"><label>WhatsApp<input required value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="(00) 00000-0000"/></label><label>Idade <small>(opcional)</small><input type="number" min="5" max="100" value={form.age} onChange={e => setForm({...form, age:e.target.value})} placeholder="Sua idade"/></label></div><label>Seu nível<select value={form.level} onChange={e => setForm({...form, level:e.target.value})}>{levels.map(l=><option key={l}>{l}</option>)}</select></label><label>Melhor período<input required value={form.availability} onChange={e => setForm({...form, availability:e.target.value})} placeholder="Ex.: manhã, tarde ou noite"/></label><label>Quer contar mais alguma coisa? <small>(opcional)</small><textarea rows={3} value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Conte seus objetivos com o violão..."/></label>{formError && <p className="form-error">{formError}</p>}<button className="button button-dark submit-button" disabled={sending}>{sending ? "Enviando..." : "Enviar interesse"} <ArrowRight size={17}/></button><p className="privacy-note"><ShieldCheck size={13}/> Seus dados serão usados somente para retorno sobre as aulas.</p></form>}
        </div>
      </section>

      <section className="faq section" id="duvidas"><span className="eyebrow">DÚVIDAS FREQUENTES</span><h2>Antes de <em>começar.</em></h2><div className="faq-list"><details><summary>Preciso ter violão para começar? <ChevronDown/></summary><p>Você pode informar isso no formulário de interesse. A equipe poderá orientar sobre o instrumento necessário para iniciar.</p></details><details><summary>As aulas são para quem nunca tocou? <ChevronDown/></summary><p>Sim. Há uma trilha para iniciantes, além de conteúdos para quem já tem experiência.</p></details><details><summary>Como saber os valores e horários? <ChevronDown/></summary><p>Envie seu interesse pelo formulário. Valores e disponibilidade serão informados diretamente pela escola.</p></details><details><summary>Onde acontecem as aulas? <ChevronDown/></summary><p>As aulas são presenciais em Nova Maringá — MT. O endereço será informado no contato com a escola.</p></details></div></section>
    </main>
    <footer className="footer"><a className="brand brand-footer" href="#"><span className="brand-mark">VK</span><span><b>VIOLÃO</b><small>COM KAIO</small></span></a><span>APRENDA NO SEU RITMO.</span><span>© {new Date().getFullYear()} VK — VIOLÃO COM KAIO</span><button className="admin-secret" onClick={goAdmin} aria-label="Acesso administrativo">Acesso</button></footer>
  </>;
}

function Admin({ onHome }: { onHome: () => void }) {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("Resumo");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [search, setSearch] = useState("");
  const [newStudent, setNewStudent] = useState({ name:"", phone:"", level:"Iniciante" });
  const [newLesson, setNewLesson] = useState({ student_id:"", title:"", starts_at:"", duration_minutes:"50" });
  const [newPayment, setNewPayment] = useState({ student_id:"", description:"Mensalidade", amount:"", due_date:"" });

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({data}) => setSession(data.session));
    const {data:listener} = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => listener.subscription.unsubscribe();
  }, []);

  async function signIn(e: FormEvent) {
    e.preventDefault(); setLoading(true); setError("");
    if (!supabase) { setError("O painel ainda não está conectado ao banco de dados. Siga o guia README para configurar."); setLoading(false); return; }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError("E-mail ou senha inválidos, ou acesso não autorizado.");
    setLoading(false);
  }
  async function loadData() {
    if (!supabase) return;
    const { data: current } = await supabase.auth.getUser();
    if (!current.user) return;
    const { data: admin, error: adminError } = await supabase
      .from("admin_users").select("user_id").eq("user_id", current.user.id).maybeSingle();
    if (adminError || !admin) {
      setError("Esta conta não está autorizada como administradora.");
      await supabase.auth.signOut();
      return;
    }
    const [a,b,c,d] = await Promise.all([
      supabase.from("leads").select("*").order("created_at",{ascending:false}),
      supabase.from("students").select("*").order("created_at",{ascending:false}),
      supabase.from("lessons").select("*").order("starts_at",{ascending:true}),
      supabase.from("payments").select("*").order("due_date",{ascending:true})
    ]);
    if (!a.error) setLeads(a.data || []);
    if (!b.error) setStudents(b.data || []);
    if (!c.error) setLessons(c.data || []);
    if (!d.error) setPayments(d.data || []);
  }
  useEffect(() => { if(session) loadData(); }, [session]);
  async function addStudent(e: FormEvent) {
    e.preventDefault(); if(!supabase) return;
    const {error} = await supabase.from("students").insert({...newStudent, status:"Ativo"});
    if(error) setError("Não foi possível cadastrar o aluno."); else { setNewStudent({name:"",phone:"",level:"Iniciante"}); loadData(); }
  }
  async function addLesson(e: FormEvent) {
    e.preventDefault(); if(!supabase) return;
    const {error} = await supabase.from("lessons").insert({
      student_id:newLesson.student_id || null, title:newLesson.title,
      starts_at:new Date(newLesson.starts_at).toISOString(), duration_minutes:Number(newLesson.duration_minutes), status:"Agendada"
    });
    if(error) setError("Não foi possível cadastrar a aula."); else { setNewLesson({student_id:"",title:"",starts_at:"",duration_minutes:"50"}); loadData(); }
  }
  async function addPayment(e: FormEvent) {
    e.preventDefault(); if(!supabase) return;
    const {error} = await supabase.from("payments").insert({
      student_id:newPayment.student_id, description:newPayment.description,
      amount:Number(newPayment.amount), due_date:newPayment.due_date, status:"Pendente"
    });
    if(error) setError("Não foi possível cadastrar a mensalidade."); else { setNewPayment({student_id:"",description:"Mensalidade",amount:"",due_date:""}); loadData(); }
  }
  async function markPaymentPaid(id:string) {
    if(!supabase) return;
    const {error} = await supabase.from("payments").update({status:"Pago",paid_at:new Date().toISOString()}).eq("id",id);
    if(error) setError("Não foi possível atualizar o pagamento."); else loadData();
  }
  async function updateLead(id:string,status:string) {
    if(!supabase) return;
    await supabase.from("leads").update({status}).eq("id",id); loadData();
  }
  async function signOut() { await supabase?.auth.signOut(); setSession(null); }

  if (!session) return <div className="login-screen"><button className="back-home" onClick={onHome}>← Voltar ao site</button><div className="login-card"><div className="brand login-brand"><span className="brand-mark">VK</span><span><b>VIOLÃO</b><small>COM KAIO</small></span></div><span className="eyebrow">ÁREA RESTRITA</span><h1>Painel <em>administrativo.</em></h1><p>Entre com a conta administrativa autorizada.</p><form onSubmit={signIn}><label>E-mail<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="seu@email.com"/></label><label>Senha<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Sua senha"/></label>{error && <p className="form-error">{error}</p>}<button className="button button-dark submit-button" disabled={loading}>{loading?"Entrando...":"Entrar no painel"} <ArrowRight size={17}/></button></form><small className="login-safe"><ShieldCheck size={14}/> Acesso protegido. Não há cadastro público.</small></div></div>;

  const filtered = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.phone.includes(search));
  const pending = payments.filter(p => p.status !== "Pago");
  return <div className="admin-layout"><aside className="admin-sidebar"><a className="brand" href="#" onClick={onHome}><span className="brand-mark">VK</span><span><b>VIOLÃO</b><small>COM KAIO</small></span></a><span className="sidebar-caption">GESTÃO DA ESCOLA</span>{[{n:"Resumo",i:<Wallet/>},{n:"Alunos",i:<Users/>},{n:"Interessados",i:<Phone/>},{n:"Agenda",i:<CalendarDays/>},{n:"Mensalidades",i:<Wallet/>}].map(x=><button key={x.n} className={tab===x.n?"side-link active":"side-link"} onClick={()=>setTab(x.n)}>{x.i}{x.n}</button>)}<button className="side-link side-logout" onClick={signOut}><LogOut/> Sair</button></aside>
    <main className="admin-main"><div className="admin-top"><div><span className="eyebrow">VK / ADMINISTRAÇÃO</span><h1>{tab}</h1></div><button className="button button-outline" onClick={onHome}>Ver site <ArrowRight size={15}/></button></div>
      {error && <p className="form-error">{error}</p>}
      {tab==="Resumo" && <><div className="stats-grid"><div className="stat-card"><span>ALUNOS ATIVOS</span><strong>{students.filter(s=>s.status==="Ativo").length}</strong><Users/></div><div className="stat-card"><span>NOVOS INTERESSADOS</span><strong>{leads.filter(l=>l.status==="Novo").length}</strong><Phone/></div><div className="stat-card"><span>AULAS AGENDADAS</span><strong>{lessons.filter(l=>l.status==="Agendada").length}</strong><CalendarDays/></div><div className="stat-card"><span>PENDÊNCIAS</span><strong>{pending.length}</strong><Wallet/></div></div><div className="admin-panel"><h2>Próximas aulas</h2>{lessons.filter(l=>new Date(l.starts_at)>=new Date()).slice(0,5).map(l=><div className="data-row" key={l.id}><b>{l.title}</b><span>{new Date(l.starts_at).toLocaleString("pt-BR")}</span></div>)}{lessons.length===0&&<p className="empty">Nenhuma aula cadastrada ainda.</p>}</div></>}
      {tab==="Alunos" && <><div className="admin-panel"><h2>Novo aluno</h2><form className="inline-form" onSubmit={addStudent}><input required placeholder="Nome completo" value={newStudent.name} onChange={e=>setNewStudent({...newStudent,name:e.target.value})}/><input required placeholder="WhatsApp" value={newStudent.phone} onChange={e=>setNewStudent({...newStudent,phone:e.target.value})}/><select value={newStudent.level} onChange={e=>setNewStudent({...newStudent,level:e.target.value})}>{levels.map(l=><option key={l}>{l}</option>)}</select><button className="button button-dark"><Plus size={16}/> Cadastrar</button></form></div><div className="admin-panel"><div className="panel-title"><h2>Alunos cadastrados</h2><div className="search-box"><Search/><input placeholder="Buscar aluno..." value={search} onChange={e=>setSearch(e.target.value)}/></div></div>{filtered.map(s=><div className="data-row" key={s.id}><div><b>{s.name}</b><small>{s.phone} · {s.level}</small></div><span className="status-pill">{s.status}</span></div>)}{filtered.length===0&&<p className="empty">Nenhum aluno encontrado.</p>}</div></>}
      {tab==="Interessados" && <div className="admin-panel"><h2>Interessados nas aulas</h2>{leads.map(l=><div className="lead-row" key={l.id}><div><b>{l.name}</b><small>{l.phone} · {l.level} · {l.availability}</small>{l.message&&<p>{l.message}</p>}</div><select value={l.status} onChange={e=>updateLead(l.id,e.target.value)}><option>Novo</option><option>Em contato</option><option>Convertido</option><option>Arquivado</option></select></div>)}{leads.length===0&&<p className="empty">Nenhum interessado recebido ainda.</p>}</div>}
      {tab==="Agenda" && <><div className="admin-panel"><h2>Agendar aula</h2><form className="inline-form" onSubmit={addLesson}><select value={newLesson.student_id} onChange={e=>setNewLesson({...newLesson,student_id:e.target.value})}><option value="">Aula sem aluno vinculado</option>{students.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select><input required placeholder="Título da aula" value={newLesson.title} onChange={e=>setNewLesson({...newLesson,title:e.target.value})}/><input required type="datetime-local" value={newLesson.starts_at} onChange={e=>setNewLesson({...newLesson,starts_at:e.target.value})}/><button className="button button-dark"><Plus size={16}/> Agendar</button></form></div><div className="admin-panel"><h2>Aulas cadastradas</h2>{lessons.map(l=><div className="data-row" key={l.id}><b>{l.title}</b><span>{new Date(l.starts_at).toLocaleString("pt-BR")} · {l.status}</span></div>)}{lessons.length===0&&<p className="empty">Nenhuma aula cadastrada ainda.</p>}</div></>}
      {tab==="Mensalidades" && <><div className="admin-panel"><h2>Nova mensalidade</h2><form className="inline-form" onSubmit={addPayment}><select required value={newPayment.student_id} onChange={e=>setNewPayment({...newPayment,student_id:e.target.value})}><option value="">Selecione o aluno</option>{students.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select><input required placeholder="Descrição" value={newPayment.description} onChange={e=>setNewPayment({...newPayment,description:e.target.value})}/><input required type="number" min="0" step="0.01" placeholder="Valor (R$)" value={newPayment.amount} onChange={e=>setNewPayment({...newPayment,amount:e.target.value})}/><input required type="date" value={newPayment.due_date} onChange={e=>setNewPayment({...newPayment,due_date:e.target.value})}/><button className="button button-dark"><Plus size={16}/> Lançar</button></form></div><div className="admin-panel"><h2>Controle de mensalidades</h2>{payments.map(p=><div className="data-row" key={p.id}><div><b>{p.description}</b><small>Vencimento: {p.due_date}</small></div><span>R$ {Number(p.amount).toFixed(2)} · {p.status} {p.status!=="Pago"&&<button className="text-link" onClick={()=>markPaymentPaid(p.id)}>Marcar como pago</button>}</span></div>)}{payments.length===0&&<p className="empty">Nenhuma mensalidade cadastrada ainda.</p>}</div></>}
    </main></div>;
}

export default App;