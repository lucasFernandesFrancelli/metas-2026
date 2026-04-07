"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const METAS = [
  { id: 1,  text: "Escrever uma carta para eu ler no dia 31/12/2026", emoji: "✉️" },
  { id: 2,  text: "Testar um novo esporte", emoji: "🏅" },
  { id: 3,  text: "Ler 6 livros", emoji: "📚" },
  { id: 4,  text: "Conhecer 10 lugares novos", emoji: "🗺️" },
  { id: 5,  text: "Juntar X em dinheiro", emoji: "💰" },
  { id: 6,  text: "Doar roupas que não uso mais", emoji: "🎁" },
  { id: 7,  text: "Fazer um curso online", emoji: "💻" },
  { id: 8,  text: "Começar um novo hobby", emoji: "🎨" },
  { id: 9,  text: "Aprender uma receita nova", emoji: "🍳" },
  { id: 10, text: "Fazer uma doação anônima", emoji: "🤍" },
  { id: 11, text: "Viajar sozinha ou ter uma experiência sozinha", emoji: "✈️" },
  { id: 12, text: "Passar um mês sem tomar refrigerante", emoji: "🚫🥤" },
  { id: 13, text: "Passar um dia inteiro sem o celular", emoji: "📵" },
  { id: 14, text: "Comemorar o meu aniversário", emoji: "🎂" },
  { id: 15, text: "Evoluir em um novo idioma", emoji: "🌍" },
  { id: 16, text: "Ir a um show", emoji: "🎶" },
  { id: 17, text: "Organizar uma viagem para um lugar", emoji: "🧳" },
  { id: 18, text: "Assistir o nascer do sol", emoji: "🌅" },
  { id: 19, text: "Criar uma playlist nova e ir alimentando ao longo do ano", emoji: "🎵" },
  { id: 20, text: "Organizar um jantar temático para amigos", emoji: "🍽️" },
  { id: 21, text: "Redecorar um ambiente da casa", emoji: "🏡" },
  { id: 22, text: "Experimentar uma comida nova", emoji: "🍜" },
  { id: 23, text: "Enviar flores para alguém importante", emoji: "🌸" },
  { id: 24, text: "Criar uma tradição anual só sua", emoji: "⭐" },
  { id: 25, text: "Guardar uma lembrança por mês e montar uma caixa da memória 2026", emoji: "📦" },
  { id: 26, text: "Fazer algo que sempre adiou — nem que seja pequeno, mas simbólico", emoji: "🦋" },
  { id: 27, text: "Cazuza Café Varanda", emoji: "☕" },
];

export default function Metas2026() {
  const [checked, setChecked] = useState({});
  const [loaded, setLoaded]   = useState(false);
  const [copied, setCopied]   = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("metas").select("id, checked");
      if (data) {
        const map = {};
        data.forEach(row => { map[row.id] = row.checked; });
        setChecked(map);
      }
      setLoaded(true);
    })();

    const channel = supabase
      .channel("metas-realtime")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "metas" },
        (payload) => {
          setChecked(prev => ({ ...prev, [payload.new.id]: payload.new.checked }));
        }
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const toggle = async (id) => {
    const next = !checked[id];
    setChecked(prev => ({ ...prev, [id]: next }));
    await supabase.from("metas").update({ checked: next }).eq("id", id);
  };

  const done = Object.values(checked).filter(Boolean).length;
  const pct  = Math.round((done / METAS.length) * 100);

  const handleShare = () => {
    const lines = METAS.map(m => `${checked[m.id] ? "✅" : "⬜"} ${m.text}`).join("\n");
    const text = `✨ Minhas Metas 2026 ✨\n\n${lines}\n\nProgresso: ${done}/${METAS.length} (${pct}%)`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  if (!loaded) return (
    <div style={{ minHeight:"100vh", background:"#0f0f0f", display:"flex", alignItems:"center", justifyContent:"center", color:"#c9a96e", fontFamily:"Georgia, serif", fontSize:"1.1rem" }}>
      Carregando suas metas...
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#0f0f0f 0%,#1a1208 100%)", fontFamily:"Georgia,serif", padding:"0 0 60px", color:"#f0e6d3" }}>
      <div style={{ textAlign:"center", padding:"52px 24px 36px" }}>
        <div style={{ fontSize:"0.75rem", letterSpacing:"0.3em", color:"#c9a96e", textTransform:"uppercase", marginBottom:14 }}>✦ suas escolhas ✦</div>
        <h1 style={{ margin:0, fontSize:"clamp(2.4rem,6vw,3.8rem)", fontWeight:"400", color:"#f0e6d3", letterSpacing:"0.04em", lineHeight:1.1 }}>
          Metas <span style={{ color:"#c9a96e" }}>2026</span>
        </h1>
        <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
  <img
    src="/gata.jpeg"
    alt="Minha gatinha"
    style={{
      width: 140,
      height: 140,
      borderRadius: "50%",
      objectFit: "cover",
      border: "3px solid #c9a96e",
      boxShadow: "0 0 24px rgba(201,169,110,0.35)",
    }}
  />
</div>
        <div style={{ marginTop:10, fontSize:"0.9rem", color:"#8a7560", letterSpacing:"0.05em" }}>27 intenções para um ano extraordinário</div>
        <div style={{ maxWidth:420, margin:"32px auto 0" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:"0.8rem", color:"#8a7560", letterSpacing:"0.08em" }}>
            <span style={{ textTransform:"uppercase" }}>Progresso</span>
            <span style={{ color:"#c9a96e", fontWeight:"bold" }}>{done} / {METAS.length}</span>
          </div>
          <div style={{ height:4, background:"#2a2010", borderRadius:99, overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${pct}%`, background:"linear-gradient(90deg,#8a6020,#c9a96e,#e8c98a)", borderRadius:99, transition:"width 0.6s cubic-bezier(.4,0,.2,1)" }} />
          </div>
          <div style={{ textAlign:"right", marginTop:6, fontSize:"0.75rem", color:"#5a4a38" }}>{pct}% concluído</div>
        </div>
      </div>

      <div style={{ display:"flex", alignItems:"center", maxWidth:560, margin:"0 auto 36px", padding:"0 24px" }}>
        <div style={{ flex:1, height:"1px", background:"linear-gradient(90deg,transparent,#3a2a10)" }} />
        <div style={{ margin:"0 16px", color:"#4a3820" }}>❧</div>
        <div style={{ flex:1, height:"1px", background:"linear-gradient(90deg,#3a2a10,transparent)" }} />
      </div>

      <div style={{ maxWidth:580, margin:"0 auto", padding:"0 20px" }}>
        {METAS.map((meta, i) => {
          const isDone = !!checked[meta.id];
          return (
            <div key={meta.id} onClick={() => toggle(meta.id)} style={{ display:"flex", alignItems:"flex-start", gap:16, padding:"16px 20px", marginBottom:8, borderRadius:12, cursor:"pointer", background: isDone ? "linear-gradient(135deg,rgba(201,169,110,0.08),rgba(201,169,110,0.04))" : "rgba(255,255,255,0.025)", border: isDone ? "1px solid rgba(201,169,110,0.2)" : "1px solid rgba(255,255,255,0.04)", transition:"all 0.25s ease", userSelect:"none" }}>
              <div style={{ flexShrink:0, width:22, height:22, marginTop:2, borderRadius:"50%", border: isDone ? "2px solid #c9a96e" : "2px solid #3a2a10", background: isDone ? "rgba(201,169,110,0.15)" : "transparent", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.7rem", color:"#c9a96e" }}>
                {isDone && "✓"}
              </div>
              <div style={{ flexShrink:0, fontSize:"0.7rem", color: isDone ? "#6a5030" : "#3a2a10", fontWeight:"bold", letterSpacing:"0.05em", marginTop:4, minWidth:20, textAlign:"right" }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <div style={{ flex:1 }}>
                <span style={{ fontSize:"0.97rem", lineHeight:1.55, color: isDone ? "#6a5030" : "#d4c4a8", textDecoration: isDone ? "line-through" : "none", textDecorationColor:"#c9a96e", transition:"all 0.25s ease" }}>
                  {meta.emoji} {meta.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ textAlign:"center", marginTop:44 }}>
        <button onClick={handleShare} style={{ background: copied ? "linear-gradient(135deg,#2a4a20,#3a6a28)" : "linear-gradient(135deg,#8a6020,#c9a96e)", border:"none", borderRadius:99, padding:"14px 38px", color:"#fff", fontSize:"0.85rem", letterSpacing:"0.15em", textTransform:"uppercase", cursor:"pointer", fontFamily:"Georgia,serif", boxShadow:"0 4px 20px rgba(201,169,110,0.2)" }}>
          {copied ? "✓ Copiado!" : "✦ Compartilhar Lista"}
        </button>
      </div>
    </div>
  );
}