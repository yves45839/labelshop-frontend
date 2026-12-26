import Link from 'next/link';
import Image from 'next/image';
import { FaArrowRight, FaMobileAlt, FaRegClock, FaMapMarkerAlt, FaIdBadge, FaTools, FaFingerprint } from 'react-icons/fa';
import { Actions, base, Closing, mainDescription, mainTitle, meta, photo, Questions, Structured } from './common';
import { modules } from './modules';
import sectors from './secteurs.json';

export const metadata = meta(base,mainTitle,mainDescription);

const cases = [
  [FaFingerprint,'Choisissez le lecteur adapté au nombre de passages et aux conditions de travail.'],
  [FaMobileAlt,'Enregistrez les arrivées et les départs sur les chantiers et les sites clients.'],
  [FaRegClock,'Préparez les rotations en 2×8 ou 3×8 et contrôlez les heures de nuit.'],
  [FaMapMarkerAlt,'Consolidez les relevés de vos agences, boutiques et dépôts.'],
  [FaIdBadge,'Vérifiez les prises de poste, les relèves et les remplacements des agents.'],
  [FaTools,'Faites installer un terminal ou recherchez la cause de pointages manquants.']
] as const;
const faq = [
  ['Combien coûte une solution de pointage en Côte d’Ivoire ?', 'Le devis dépend de l’effectif, des sites à équiper et des modes de pointage. Label Retail distingue le logiciel, les terminaux éventuels, la pose, la formation et les prestations de suivi.'],
  ['Peut-on conserver nos pointeuses Hikvision ?', 'Indiquez les modèles déjà installés. Nous vérifions leur version et leurs possibilités de connexion, puis nous testons la réception des passages avant de recommander un remplacement.'],
  ['Peut-on démarrer sans pointeuse physique ?', 'Oui. Le pointage mobile permet de commencer sur un site pilote. Vous pouvez ensuite associer des terminaux compatibles aux équipes qui travaillent sur place.'],
  ['Qui assure la mise en service et le suivi ?', 'Galon AI LTD édite Galon Time. Label Retail est votre interlocuteur en Côte d’Ivoire pour étudier le projet, installer les terminaux, former les utilisateurs et assurer l’assistance.'],
  ['Comment préparer la démonstration ?', 'Prévoyez votre effectif, le nombre de sites et un exemple d’horaire. Nous pouvons illustrer un changement de quart, une absence ou la préparation des relevés avec des données fictives.']
];

export default function Page() {
  return <article className="gt">
    <Structured path={base} title={mainTitle} description={mainDescription} faq={faq}/>
    <section className="gt-hero"><div className="lr-container">
      <div>
        <div className="gt-kicker">Galon Time · Label Retail</div>
        <h1>Logiciel de pointage <em>en Côte d’Ivoire</em></h1>
        <p>Suivez les présences sur téléphone ou pointeuse, organisez les quarts et préparez les heures pour la paie. À Abidjan et en région, Label Retail installe Galon Time et forme vos équipes.</p>
        <Actions/>
      </div>
      <figure className="gt-photo">
        <Image src={photo} alt="Employée en tenue de travail à la caisse d’un commerce" width={940} height={788} priority unoptimized />
        <figcaption>Galon Time <span>Commerce et services</span></figcaption>
      </figure>
    </div></section>
    <section className="lr-container gt-section">
      <span className="gt-kicker">Votre projet</span>
      <h2>Comment vos équipes travaillent-elles ?</h2>
      <div className="gt-grid">{sectors.map(({slug,label},i) => {
        const [Icon,copy] = cases[i];
        return <Link key={slug} href={base + '/' + slug}>
          <Icon className="gt-icon" aria-hidden/><FaArrowRight className="gt-arrow" aria-hidden/>
          <h3>{label}</h3><p>{copy}</p>
        </Link>;
      })}</div>
    </section>
    <section className="gt-band"><div className="lr-container gt-section">
      <div><span className="gt-kicker">Fonctionnalités</span><h2>Du premier pointage au relevé mensuel</h2>
      <p>Les chefs d’équipe contrôlent les passages et les absences. Les RH vérifient les écarts et exportent les heures pour la paie.</p>
      <Link className="gt-textlink" href="/formations/systeme-pointage">Voir la formation au pointage</Link></div>
      <div className="gt-modules">{modules.map(({slug,label},i) => <Link key={slug} href={base + '/fonctionnalites/' + slug}>
        <span>0{i+1}</span>{label} <FaArrowRight aria-hidden/></Link>)}</div>
    </div></section>
    <Questions faq={faq}/><Closing/>
  </article>;
}
