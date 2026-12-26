export const modules = [
  {
    slug: 'pointage', label: 'Pointage des salariés',
    title: 'Pointage sur téléphone, badge ou pointeuse à Abidjan',
    description: 'Suivez arrivées, départs et retards dans Galon Time. Label Retail configure les terminaux compatibles et le pointage mobile pour vos équipes en Côte d’Ivoire.',
    h1: 'Rapprocher les heures d’arrivée et de départ',
    intro: 'Un salarié pointe à l’entrée du dépôt. Une technicienne démarre sa journée chez un client. Le responsable retrouve leurs heures dans Galon Time, avec le site et la date de chaque passage.',
    example: 'Une équipe commence à 8 h. À 8 h 15, deux personnes n’ont pas de pointage. Le responsable vérifie d’abord les congés et les missions extérieures avant de signaler une absence.',
    steps: [
      ['Choisir le moyen de pointage', 'Identifiez les équipes qui travaillent à poste fixe, sur plusieurs sites ou en déplacement. À chaque situation peut correspondre une pointeuse compatible, un badge ou un téléphone.'],
      ['Vérifier le premier passage', 'Contrôlez le matricule, le site et l’heure sur un passage de test. Faites le même essai à la sortie puis comparez le relevé avec la plage de travail prévue.'],
      ['Examiner les écarts', 'Distinguez oublis, sorties anticipées et retards. Le responsable examine les exceptions avec son équipe avant de valider les heures.']
    ],
    faq: [
      ['Faut-il une pointeuse pour chaque équipe ?', 'Un terminal peut servir à plusieurs équipes. Le choix dépend du nombre de passages simultanés et des entrées à couvrir.'],
      ['Comment vérifier une pointeuse déjà installée ?', 'Communiquez la marque et le modèle à Label Retail. Un essai de remontée confirme la configuration à retenir.']
    ], related: 'pointage-mobile'
  },
  {
    slug: 'plannings', label: 'Plannings et rotations',
    title: 'Plannings de travail et horaires décalés avec Galon Time',
    description: 'Organisez horaires fixes, roulements, pauses et gardes de nuit. Label Retail adapte Galon Time au planning de votre entreprise en Côte d’Ivoire.',
    h1: 'Préparer les horaires et gérer les changements d’équipe',
    intro: 'Le planning sert de référence pour interpréter un pointage. Une arrivée à 14 h peut correspondre au début du poste de l’après-midi ou à une reprise après la pause.',
    example: 'Un magasin ouvre six jours sur sept. La responsable alterne deux équipes et déplace le jour de repos d’un vendeur. Elle vérifie ses heures sur le planning modifié avant la clôture.',
    steps: [
      ['Décrire les horaires', 'Précisez le début et la fin de chaque poste, les interruptions et les jours de repos. Identifiez les horaires qui se prolongent après minuit.'],
      ['Affecter les équipes', 'Regroupez les personnes qui suivent le même rythme. Prévoyez les dates de début et de fin des remplacements temporaires.'],
      ['Relire une semaine', 'Comparez les heures attendues avec les entrées et sorties. Faites vérifier les écarts par le responsable avant de les transmettre au service RH.']
    ],
    faq: [
      ['Quel planning fournir pour la démo ?', 'Une semaine anonymisée suffit pour des horaires fixes. Pour un roulement, fournissez un cycle complet.'],
      ['Peut-on tester les postes de nuit ?', 'Oui. Apportez un exemple qui franchit minuit avec les pauses et le total d’heures attendu.']
    ], related: 'quarts-tournants'
  },
  {
    slug: 'conges', label: 'Congés et absences',
    title: 'Gestion des congés et des absences en Côte d’Ivoire',
    description: 'Organisez les demandes de congé, les validations et le suivi des absences avec Galon Time. Label Retail accompagne les responsables RH et les managers.',
    h1: 'Distinguer un congé validé d’une absence à vérifier',
    intro: 'Les responsables d’équipe ont besoin de savoir qui doit être présent. En rapprochant les absences prévues du planning, ils consacrent leur temps aux situations qui nécessitent une vérification.',
    example: 'Une employée a posé son vendredi. Le responsable vérifie que la demande a été acceptée pour cette date avant de répartir les postes du matin.',
    steps: [
      ['Préparer les motifs', 'Listez les types de congé et d’absence utilisés dans votre entreprise. Précisez les informations nécessaires pour chaque demande.'],
      ['Définir les validations', 'Identifiez les responsables autorisés à examiner les demandes. Testez une acceptation et un refus avec un compte de démonstration.'],
      ['Contrôler la période', 'Comparez congés approuvés, jours de repos et absences encore inexpliquées avant la préparation des états mensuels.']
    ],
    faq: [
      ['Que faire en cas de pointage oublié ?', 'Vérifiez avec l’équipe si la personne était présente. Une correction de pointage doit rester distincte d’un congé.'],
      ['Comment reprendre les soldes existants ?', 'Préparez les soldes à une date de référence. Label Retail vérifie avec vos RH les règles et la méthode de reprise avant la mise en service.']
    ], related: 'gestion-multisite'
  },
  {
    slug: 'rapports', label: 'Rapports et exports',
    title: 'Rapports de présence et export des heures pour la paie',
    description: 'Contrôlez les heures de présence, corrigez les anomalies et préparez les fichiers pour la paie. Label Retail configure Galon Time avec votre équipe RH.',
    h1: 'Vérifier les heures avant de préparer la paie',
    intro: 'Un rapport exploitable doit permettre au gestionnaire de retrouver les journées qui expliquent un total. Dans Galon Time, partez de la période à clôturer et examinez les écarts avant l’export.',
    example: 'Sur un relevé de cinq jours, le mercredi comporte une entrée et aucune sortie. L’équipe vérifie l’heure de départ et sa justification avant de transmettre le total de la semaine.',
    steps: [
      ['Choisir la période', 'Utilisez les mêmes dates de début et de fin que le service paie. Vérifiez les matricules et les affectations aux différents sites.'],
      ['Revoir les anomalies', 'Examinez les pointages incomplets, les absences et les heures à valider. Gardez le motif de chaque correction.'],
      ['Contrôler le fichier', 'Comparez les colonnes du fichier exporté avec votre modèle de paie. Vérifiez les unités, les arrondis et les totaux sur un échantillon.']
    ],
    faq: [
      ['Peut-on travailler avec Excel ?', 'Les rapports exportés peuvent être exploités dans un tableur. Apportez un exemple anonymisé pour vérifier les colonnes nécessaires.'],
      ['Le transfert vers notre paie est-il automatique ?', 'Le format d’import dépend de votre logiciel. Label Retail vérifie le fichier attendu avec vos équipes avant de proposer une intégration.']
    ], related: 'quarts-tournants'
  },
  {
    slug: 'employes', label: 'Personnel et équipes',
    title: 'Gestion du personnel et des affectations avec Galon Time',
    description: 'Reprenez les matricules, organisez les équipes et préparez les changements de site avec Galon Time. Label Retail accompagne votre déploiement à Abidjan.',
    h1: 'Réunir les affectations et les matricules du personnel',
    intro: 'Quand une personne change de département ou intervient sur plusieurs sites, les RH doivent pouvoir suivre ses heures sous le même matricule. La préparation du fichier du personnel est une étape importante du déploiement.',
    example: 'Deux agences utilisent le matricule 015 pour deux employés différents. Avant de reprendre leurs listes, le responsable RH attribue à chacun un identifiant unique et vérifie les deux fiches.',
    steps: [
      ['Fiabiliser la liste', 'Repérez les matricules manquants, les doublons et les anciens collaborateurs. Identifiez les colonnes à conserver dans votre modèle d’import.'],
      ['Organiser les équipes', 'Rattachez les personnes à leurs sites et départements. Testez les accès respectifs du chef de site et des RH.'],
      ['Gérer les mouvements', 'Vérifiez les changements de planning et les droits à chaque mutation. Pour un départ, contrôlez la désactivation des accès concernés.']
    ],
    faq: [
      ['Peut-on partir d’un fichier Excel ?', 'Oui. Comparez vos colonnes au modèle Galon Time puis testez la reprise de quelques lignes avant de traiter toute la liste.'],
      ['Qu’envoyer pour le premier échange ?', 'L’effectif et la répartition par site suffisent. Pour présenter votre fichier, utilisez des lignes fictives et retirez toute donnée personnelle.']
    ], related: 'gestion-multisite'
  },
  {
    slug: 'terminaux', label: 'Terminaux et accès',
    title: 'Gestion des pointeuses Hikvision et des accès à Abidjan',
    description: 'Vérifiez le raccordement et le suivi de vos pointeuses Hikvision avec Galon Time. Label Retail étudie les modèles et les accès sur vos sites en Côte d’Ivoire.',
    h1: 'Suivre les pointeuses et les droits d’accès par site',
    intro: 'Une pointeuse peut enregistrer un badge alors que le dernier passage n’apparaît pas encore dans un rapport. Label Retail vérifie avec vous la chaîne complète, du terminal au relevé de présence.',
    example: 'Sur deux dépôts équipés du même modèle, un seul remonte les passages du matin. Le technicien compare la connexion, l’heure et la dernière synchronisation avant de proposer une intervention.',
    steps: [
      ['Inventorier les lecteurs', 'Notez le modèle, la version du micrologiciel, l’emplacement et le type de connexion. Distinguez les terminaux de pointage des lecteurs qui commandent aussi une porte.'],
      ['Vérifier les droits', 'Définissez les zones et les horaires autorisés avec les responsables de site. Validez les accès sur une personne de test.'],
      ['Confirmer la synchronisation', 'Effectuez une entrée et une sortie. Comparez les horaires du lecteur avec ceux du journal Galon Time avant d’étendre les réglages.']
    ],
    faq: [
      ['Tous les terminaux Hikvision sont-ils compatibles ?', 'Les fonctions dépendent du modèle et de la version installée. Label Retail vérifie la compatibilité pour chaque référence.'],
      ['Quelles informations fournir au technicien ?', 'Le modèle, la ville, le nombre de lecteurs et le symptôme suffisent pour préparer le premier échange. Gardez vos mots de passe confidentiels.']
    ], related: 'installation-maintenance'
  }
];
