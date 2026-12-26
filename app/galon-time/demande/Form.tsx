'use client';
import { useState, type FormEvent } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Form({quote,model,subject}:{quote:boolean;model:string;subject:string}) {
  const [retry,setRetry] = useState('');
  function send(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key:string) => String(data.get(key) || '').trim().replace(/\s+/g,' ');
    const message = [
      'Bonjour Label Retail, je souhaite ' + (quote ? 'un devis' : 'une démonstration') + ' pour Galon Time.',
      subject && 'Projet : ' + subject,
      get('effectif') + ' salariés · ' + get('sites') + ' site(s)',
      'Équipement : ' + get('equipement'),
      get('reference') && 'Modèle à étudier : ' + get('reference'),
      get('ville') && 'Localité : ' + get('ville'),
      get('besoin') && 'Besoin : ' + get('besoin')
    ].filter(Boolean).join('\n');
    const url = 'https://wa.me/2250788899965?text=' + encodeURIComponent(message);
    const analytics = window as Window & {gtag?:(...args:unknown[])=>void};
    analytics.gtag?.('event','galon_time_whatsapp_open',{request_type:quote?'devis':'demo',source_type:model?'catalogue':'site'});
    setRetry(url);
    window.open(url,'_blank','noopener,noreferrer');
  }

  return <form className="gt-form" onSubmit={send} onChange={()=>setRetry('')}>
    <div className="gt-pair">
      <label>Nombre de salariés<input name="effectif" inputMode="numeric" type="number" min="1" max="9999999" required placeholder="Ex. 120"/></label>
      <label>Nombre de sites<input name="sites" inputMode="numeric" type="number" min="1" max="99999" required placeholder="Ex. 3"/></label>
    </div>
    <label>Équipement actuel<select name="equipement" required defaultValue="">
      <option value="" disabled>Choisir une réponse</option>
      {['Aucune pointeuse','Pointeuses Hikvision','Autres pointeuses','Téléphones','Téléphones et pointeuses','À vérifier'].map(o=><option key={o}>{o}</option>)}
    </select></label>
    <label>Référence du modèle <small>(facultatif)</small><input name="reference" maxLength={64} defaultValue={model} placeholder="Ex. DS-K1T342MFWX-E1"/></label>
    <label>Ville ou commune <small>(facultatif)</small><input name="ville" maxLength={70} placeholder="Ex. Yopougon"/></label>
    <label>Votre besoin <small>(facultatif)</small><textarea rows={2} name="besoin" maxLength={350} placeholder="Ex. Gérer deux équipes de nuit"/></label>
    <small>Indiquez uniquement les informations sur le projet. Gardez les données du personnel et les mots de passe confidentiels.</small>
    <button type="submit" className="gt-demo"><FaWhatsapp aria-hidden/> Continuer sur WhatsApp</button>
    <small>Vous pourrez relire puis envoyer le message à Label Retail dans WhatsApp.</small>
    {retry && <span role="status">Si WhatsApp ne s’ouvre pas, <a href={retry} rel="noreferrer" className="gt-textlink">reprenez votre demande ici</a>.</span>}
  </form>;
}
