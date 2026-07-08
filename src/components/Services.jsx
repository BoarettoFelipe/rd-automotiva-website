import { services } from '../data/services';
export default function Services(){return <section className="section services" id="servicos"><div className="container">
  <div className="section-head"><div><span className="kicker">O que fazemos</span><h2>Serviços completos para <span>cuidar do seu carro.</span></h2></div><p>Da manutenção preventiva ao diagnóstico, tudo em um só lugar.</p></div>
  <div className="service-grid">{services.map(({icon:Icon,title,text},i)=><article className="service-card" key={title}><span className="card-num">{String(i+1).padStart(2,'0')}</span><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>}
