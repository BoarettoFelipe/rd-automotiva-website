import { useEffect, useRef, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import logo from '../assets/rd-logo.png';
import { WHATSAPP_URL } from '../constants/business';

const links = [['Início','#inicio'],['Sobre a RD','#sobre'],['Serviços','#servicos'],['Produtos','#produtos'],['Atualizações','#atualizacoes'],['Avaliações','#atendimentos'],['Clássicos à venda','#classicos'],['Contato','#contato']];

export default function Header(){
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const [hidden,setHidden]=useState(false);
  const previousY=useRef(0);

  useEffect(()=>{
    let frame;
    const threshold=8;
    const topLimit=16;
    previousY.current=window.scrollY;
    const update=()=>{
      const currentY=window.scrollY;
      const difference=currentY-previousY.current;
      setScrolled(currentY>50);

      if(currentY<=topLimit || open){
        setHidden(false);
        previousY.current=currentY;
        frame=undefined;
        return;
      }

      if(Math.abs(difference)<threshold){
        frame=undefined;
        return;
      }

      setHidden(difference>0);
      previousY.current=currentY;
      frame=undefined;
    };
    const onScroll=()=>{if(!frame) frame=requestAnimationFrame(update)};
    update();
    window.addEventListener('scroll',onScroll,{passive:true});
    return ()=>{window.removeEventListener('scroll',onScroll);if(frame) cancelAnimationFrame(frame)};
  },[open]);

  const toggleMenu=()=>{setOpen(value=>!value);setHidden(false)};
  const closeMenu=()=>{setOpen(false);setHidden(false)};
  const headerClass=['header',scrolled&&'header-scrolled',hidden&&'header-hidden',open&&'menu-open'].filter(Boolean).join(' ');

  return <header className={headerClass}><div className="container nav-wrap">
    <a href="#inicio" className="brand" aria-label="RD Automotiva - início"><img src={logo} alt="RD Automotiva" /></a>
    <nav id="main-navigation" className={open?'nav open':'nav'} aria-label="Navegação principal">
      {links.map(([label,href])=><a key={href} href={href} onClick={closeMenu}>{label}</a>)}
      <a className="button button-whatsapp mobile-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> WhatsApp</a>
    </nav>
    <a className="button button-whatsapp desktop-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> WhatsApp</a>
    <button className="menu-button" type="button" onClick={toggleMenu} aria-label={open?'Fechar menu':'Abrir menu'} aria-controls="main-navigation" aria-expanded={open}>{open?<X/>:<Menu/>}</button>
  </div></header>
}
