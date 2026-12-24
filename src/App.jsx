import { useMemo, useState } from 'react'

const WA = 'https://wa.me/5598970012213'
const wa = (msg) => `${WA}?text=${encodeURIComponent(msg)}`

const departures = [
  { code: 'C47-01', dest: 'Lagoa Azul', sub: 'Circuito clássico · banho nas lagoas', time: '08:30', gate: 'A1', dur: '4h30', price: 120, status: ['ok', 'Embarque aberto'] },
  { code: 'C47-02', dest: 'Lagoa Bonita', sub: 'Duna alta · pôr do sol nas lagoas', time: '14:00', gate: 'A2', dur: '4h30', price: 130, status: ['ok', 'Embarque aberto'] },
  { code: 'C47-03', dest: 'Rio Preguiças', sub: 'Voadeira · Vassouras, Mandacaru e Caburé', time: '08:45', gate: 'B1', dur: '6h', price: 150, status: ['warn', 'Últimas vagas'] },
  { code: 'C47-04', dest: 'Atins', sub: 'Praia, rio e lagoas · dia inteiro', time: '07:30', gate: 'B2', dur: '8h', price: 220, status: ['ok', 'Embarque aberto'] },
  { code: 'C47-05', dest: 'Santo Amaro', sub: 'Lagoas da Gaivota e Andorinhas', time: '07:00', gate: 'C1', dur: '9h', price: 280, status: ['warn', 'Últimas vagas'] },
  { code: 'C47-06', dest: 'Quadriciclo · Caburé', sub: 'Trilha guiada pela costa · 2 pessoas', time: '09:00', gate: 'C2', dur: '3h', price: 350, status: ['full', 'Esgotado hoje'] },
]

const tickets = [
  { img: '/images/hero.webp', tag: 'Saída C47-01 · 08:30', title: 'Lagoa Azul', text: 'O circuito mais pedido dos Lençóis: travessia de 4x4 pelas dunas, caminhada curta e banho nas lagoas de água cristalina da manhã.', rows: [['Duração', '4h30'], ['Embarque', 'Cais A1'], ['Grupo', 'até 10 pessoas']], price: 120 },
  { img: '/images/rio-preguicas.webp', tag: 'Saída C47-03 · 08:45', title: 'Rio Preguiças', text: 'Voadeira pelo rio até a foz: Pequenos Lençóis em Vassouras, farol de Mandacaru e almoço livre em Caburé, entre rio e mar.', rows: [['Duração', '6h'], ['Embarque', 'Cais B1'], ['Grupo', 'até 12 pessoas']], price: 150 },
  { img: '/images/atins.webp', tag: 'Saída C47-04 · 07:30', title: 'Atins dia inteiro', text: 'Praia de kitesurf, encontro do rio com o mar e lagoas escondidas no caminho de volta. Tempo livre para almoçar na vila.', rows: [['Duração', '8h'], ['Embarque', 'Cais B2'], ['Grupo', 'até 8 pessoas']], price: 220 },
]

const faqs = [
  ['De onde saem os passeios?', 'Do nosso ponto de embarque no centro de Barreirinhas. Na reserva pelo WhatsApp você recebe a localização exata e o cais da sua saída (A1, B1, C1…). Chegue 20 minutos antes do horário do quadro.'],
  ['O que está incluído no preço?', 'Transporte em veículo credenciado, guia local, água mineral e taxas de entrada do parque quando aplicáveis. Alimentação não está incluída, salvo indicação no roteiro.'],
  ['Qual a melhor época para as lagoas?', 'As lagoas ficam mais cheias entre junho e setembro, depois do período de chuvas. Fora dessa janela o quadro continua com saídas para rio, praia e dunas — a gente indica o melhor roteiro para a sua data.'],
  ['Posso remarcar ou cancelar?', 'Pode. Remarcação sem custo até 24h antes da saída e cancelamento com reembolso integral até 48h antes, direto pelo WhatsApp.'],
  ['Vocês buscam na pousada?', 'Buscamos em hospedagens no centro de Barreirinhas sem custo extra nos circuitos de 4x4. Para saídas de voadeira, o encontro é no cais indicado no seu bilhete.'],
  ['Criança paga?', 'Crianças até 5 anos no colo não pagam. De 6 a 10 anos, meia tarifa nos circuitos compartilhados.'],
]

const WaIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.6 28l6.3-1.7c1.6.9 3.3 1.3 5.1 1.3 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.7 0-3.3-.5-4.8-1.3l-.3-.2-3.6 1 1-3.5-.2-.4c-1-1.5-1.5-3.3-1.5-5.1C6.6 9.8 10.8 5.7 16 5.7s9.4 4.1 9.4 9.2-4.2 9.9-9.4 9.9zm5.2-7.2c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.1-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>
)

export default function App() {
  const [code, setCode] = useState(departures[0].code)
  const [date, setDate] = useState('')
  const [pax, setPax] = useState(2)
  const [name, setName] = useState('')
  const dep = departures.find((d) => d.code === code) || departures[0]
  const total = useMemo(() => dep.price * Number(pax || 0), [dep, pax])
  const dateFmt = date ? new Date(date + 'T12:00:00').toLocaleDateString('pt-BR') : 'data a definir'
  const msg = `Olá, Cais 47 Turismo! Quero reservar a saída ${dep.code} — ${dep.dest} às ${dep.time} (cais ${dep.gate}) no dia ${dateFmt}, para ${pax} passageiro(s). Valor estimado: R$ ${total}. ${name ? `Meu nome é ${name}.` : ''}`

  return (
    <>
      <div className="ticker"><span>Quadro de embarque atualizado</span><span>Saídas diárias de Barreirinhas</span><span>Reserva pelo WhatsApp (98) 97001-2213</span><span>Chegue 20 min antes</span></div>
      <header>
        <div className="header-in">
          <a className="logo" href="#topo"><span className="logo-badge">47</span><span><b>Cais 47</b><small>Turismo · Barreirinhas/MA</small></span></a>
          <nav>
            <a href="#saidas">Saídas</a><a href="#roteiros">Roteiros</a><a href="#galeria">Galeria</a><a href="#faq">Dúvidas</a>
          </nav>
          <a className="btn small" href={wa('Olá, Cais 47 Turismo! Quero informações sobre as saídas para os Lençóis Maranhenses.')}>Reservar →</a>
        </div>
      </header>

      <div className="hero" id="topo">
        <img className="bg" src="/images/hero.webp" alt="Lagoa azul entre dunas brancas dos Lençóis Maranhenses"/>
        <div className="hero-in">
          <div>
            <div className="eyebrow">Terminal de saídas · Lençóis Maranhenses</div>
            <h1>Seu embarque<br/>para as <span className="hl">lagoas</span><br/>sai daqui.</h1>
            <p className="lead">Quadro de saídas com horário, cais e status — como num porto. Você escolhe o destino, a gente confirma no WhatsApp e você só aparece 20 minutos antes.</p>
            <div className="hero-ctas">
              <a className="btn" href="#saidas">Ver quadro de saídas ↓</a>
              <a className="btn ghost" href={wa('Olá, Cais 47 Turismo! Quero montar meu roteiro nos Lençóis Maranhenses.')}>Falar no WhatsApp</a>
            </div>
          </div>
          <div className="board" aria-label="Quadro de embarque de hoje">
            <div className="board-head"><span>Embarques de hoje</span><span className="live">● Ao vivo</span></div>
            <table>
              <thead><tr><th>Hora</th><th>Destino</th><th>Cais</th><th>Status</th></tr></thead>
              <tbody>
                {departures.slice(0, 5).map((d) => (
                  <tr key={d.code}><td className="time">{d.time}</td><td>{d.dest}</td><td>{d.gate}</td><td><span className={`status ${d.status[0]}`}>{d.status[1]}</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="strip"><div className="strip-in">
          <div><b>06</b><span>Saídas por dia</span></div>
          <div><b>4x4 + voadeira</b><span>Frota própria</span></div>
          <div><b>20 min</b><span>Antes do embarque</span></div>
          <div><b>100%</b><span>Reserva no WhatsApp</span></div>
        </div></div>
      </div>

      <section id="saidas">
        <div className="sec-head">
          <div><div className="eyebrow">Painel 01 · Quadro geral</div><h2>Saídas e horários</h2></div>
          <p>Preço por pessoa nos circuitos compartilhados. Saída privativa e grupos: peça cotação no WhatsApp.</p>
        </div>
        <div className="table-wrap">
          <table className="dep">
            <thead><tr><th>Código</th><th>Destino</th><th>Hora</th><th>Cais</th><th>Duração</th><th>Status</th><th>Tarifa</th><th></th></tr></thead>
            <tbody>
              {departures.map((d) => (
                <tr key={d.code}>
                  <td><span className="code">{d.code}</span></td>
                  <td><span className="dest">{d.dest}</span><span className="sub">{d.sub}</span></td>
                  <td className="price">{d.time}</td>
                  <td className="gate">{d.gate}</td>
                  <td>{d.dur}</td>
                  <td><span className={`status ${d.status[0]}`}>{d.status[1]}</span></td>
                  <td className="price">R$ {d.price}</td>
                  <td><a className="btn small" href={wa(`Olá, Cais 47 Turismo! Quero reservar a saída ${d.code} — ${d.dest} às ${d.time} (cais ${d.gate}).`)}>Reservar</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">* Horários sujeitos às condições do parque e da maré. Status do quadro é ilustrativo nesta página de demonstração; a confirmação real da vaga acontece na conversa do WhatsApp.</p>
      </section>

      <section id="roteiros">
        <div className="sec-head">
          <div><div className="eyebrow">Painel 02 · Bilhetes</div><h2>Roteiros em destaque</h2></div>
          <p>Três bilhetes para começar. O quadro completo está acima — todos com guia local e água mineral.</p>
        </div>
        <div className="tickets">
          {tickets.map((t) => (
            <article className="ticket" key={t.title}>
              <div className="ph"><img src={t.img} alt={t.title}/><span className="tag">{t.tag}</span></div>
              <div className="body">
                <h3>{t.title}</h3><p>{t.text}</p>
                <ul>{t.rows.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>
              </div>
              <div className="perf">
                <div><div className="from">A partir de</div><div className="val">R$ {t.price}<small> /pessoa</small></div></div>
                <a className="btn small" href={wa(`Olá, Cais 47 Turismo! Quero reservar o roteiro ${t.title} (${t.tag}).`)}>Embarcar →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="sec-head">
          <div><div className="eyebrow">Painel 03 · Terminal</div><h2>Por que o Cais 47</h2></div>
        </div>
        <div className="difs">
          {[['01', 'Horário de porto', 'Saída na hora do quadro, com chamada pelo nome no cais. Atraso nosso vira crédito no próximo passeio.'],
            ['02', 'Guia local credenciado', 'Condutores de Barreirinhas que conhecem cada lagoa pelo nome — e sabem onde o banho está melhor hoje.'],
            ['03', 'Grupo pequeno', 'Máximo de 12 pessoas por saída. Sem ônibus lotado, sem fila para a foto na duna.'],
            ['04', 'Remarcação simples', 'Mudou o plano? Remarque sem custo até 24h antes, direto na conversa do WhatsApp.']].map(([n, h, p]) => (
            <div className="dif" key={n}><div className="num">/{n}</div><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
        <div style={{ height: 26 }} />
        <div className="steps">
          {[['1', 'Escolha a saída', 'Confira destino, hora e cais no quadro.'],
            ['2', 'Reserve no WhatsApp', 'Envie data e passageiros; confirmamos a vaga.'],
            ['3', 'Chegue 20 min antes', 'Apresente-se no cais do seu bilhete.'],
            ['4', 'Embarque', 'Pulseira no pulso, água gelada e lagoa pela frente.']].map(([n, h, p]) => (
            <div className="step" key={n}><div className="n">{n}</div><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </section>

      <section id="galeria">
        <div className="sec-head">
          <div><div className="eyebrow">Painel 04 · Registro</div><h2>Da janela do embarque</h2></div>
          <p>Dunas, rio e mar: os três cenários que o quadro de saídas cruza todos os dias.</p>
        </div>
        <div className="gallery">
          <figure className="big"><img src="/images/por-do-sol.webp" alt="Pôr do sol sobre lagoa dos Lençóis"/><figcaption><b>C47-02</b> · Lagoa Bonita ao entardecer</figcaption></figure>
          <figure><img src="/images/rio-preguicas-detalhe.webp" alt="Voadeira no Rio Preguiças"/><figcaption><b>C47-03</b> · Rio Preguiças</figcaption></figure>
          <figure><img src="/images/atins-detalhe.webp" alt="Kitesurf em Atins"/><figcaption><b>C47-04</b> · Atins</figcaption></figure>
          <figure><img src="/images/hero-detalhe.webp" alt="Lagoa entre dunas"/><figcaption><b>C47-01</b> · Lagoa Azul</figcaption></figure>
          <figure className="big"><img src="/images/por-do-sol-detalhe.webp" alt="Reflexo do pôr do sol na lagoa"/><figcaption><b>Última saída</b> · Volta com o céu laranja</figcaption></figure>
        </div>
      </section>

      <section id="reserva">
        <div className="booking">
          <div className="left">
            <img src="/images/por-do-sol.webp" alt=""/>
            <div className="eyebrow">Bilheteria</div>
            <h2>Monte seu bilhete</h2>
            <p>Escolha a saída, a data e os passageiros. A gente monta a mensagem e você só confirma o envio no WhatsApp — sem cadastro, sem pagamento antecipado nesta etapa.</p>
            <p className="mono" style={{ fontSize: 14 }}>Atendimento todos os dias<br/>06h30 — 20h00 · (98) 97001-2213</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); window.open(wa(msg), '_blank') }}>
            <label>Saída
              <select value={code} onChange={(e) => setCode(e.target.value)}>
                {departures.map((d) => <option key={d.code} value={d.code}>{d.code} · {d.dest} — {d.time} · cais {d.gate} · R$ {d.price}/pessoa</option>)}
              </select>
            </label>
            <div className="row2">
              <label>Data<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required/></label>
              <label>Passageiros<input type="number" min="1" max="30" value={pax} onChange={(e) => setPax(e.target.value)} required/></label>
            </div>
            <label>Seu nome<input type="text" placeholder="Como chamamos no cais?" value={name} onChange={(e) => setName(e.target.value)}/></label>
            <div className="summary">
              BILHETE · {dep.code} — {dep.dest.toUpperCase()}<br/>
              {dateFmt} · embarque {dep.time} · cais {dep.gate} · {pax} passageiro(s)<br/>
              <b>Total estimado: R$ {total}</b>
            </div>
            <button className="btn" type="submit" style={{ justifyContent: 'center' }}>Enviar reserva no WhatsApp →</button>
          </form>
        </div>
      </section>

      <section id="faq">
        <div className="sec-head">
          <div><div className="eyebrow">Painel 05 · Informações</div><h2>Perguntas do terminal</h2></div>
        </div>
        <div className="faq">
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <footer>
        <div className="foot-in">
          <div>
            <a className="logo" href="#topo"><span className="logo-badge">47</span><span><b>Cais 47</b><small>Turismo · Barreirinhas/MA</small></span></a>
            <p>Agência fictícia criada para demonstração de conceito. Saídas diárias para os Lençóis Maranhenses a partir de Barreirinhas, com quadro de embarque e reserva pelo WhatsApp.</p>
          </div>
          <div>
            <h4>Saídas</h4>
            <ul>{departures.slice(0, 5).map((d) => <li key={d.code}><a href="#saidas">{d.time} · {d.dest} · cais {d.gate}</a></li>)}</ul>
          </div>
          <div>
            <h4>Bilheteria</h4>
            <ul>
              <li>WhatsApp: <a href={wa('Olá, Cais 47 Turismo!')}>(98) 97001-2213</a></li>
              <li>Todos os dias · 06h30 às 20h00</li>
              <li>Centro · Barreirinhas/MA</li>
              <li><a href="#reserva">Montar bilhete →</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bar"><div className="foot-bar-in"><span>© 2026 Cais 47 Turismo — conceito fictício</span><span>Próxima saída: confira o quadro ↑</span></div></div>
      </footer>

      <a className="wa" href={wa('Olá, Cais 47 Turismo! Quero informações sobre as saídas para os Lençóis Maranhenses.')} aria-label="Conversar no WhatsApp"><WaIcon/></a>
    </>
  )
}
