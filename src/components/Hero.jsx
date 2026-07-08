import { ArrowDown, MessageCircle, Star, Wrench } from 'lucide-react';
import workshop from '../assets/workshop.jpg';
import { WHATSAPP_URL } from '../constants/business';

export default function Hero(){return <section className="hero" id="inicio">
  <div className="hero-media" aria-hidden="true"><img src={workshop} alt="" /></div>
  <div className="container hero-grid"><div className="hero-content">
    <span className="eyebrow"><i/> Centro automotivo em Curitiba</span>
    <h1>Cuidado automotivo para <em>nacionais e importados.</em></h1>
    <p>Experiência, transparência e atenção aos detalhes para você dirigir com confiança.</p>
    <div className="hero-actions"><a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/> Agendar pelo WhatsApp</a><a className="button button-ghost" href="#servicos">Conhecer serviços <ArrowDown size={18}/></a></div>
    <div className="hero-proof"><div><strong>+20</strong><span>anos de experiência</span></div><div><Wrench/><span>Equipe<br/>especializada</span></div><div><Star/><span>Qualidade<br/>em cada detalhe</span></div></div>
  </div></div>
  </section>}
