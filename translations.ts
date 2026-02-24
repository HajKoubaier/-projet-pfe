
import { Language } from './types';

export const translations: Record<Language, any> = {
  fr: {
    dir: 'ltr',
    common: {
      more: "En savoir plus",
      download: "Télécharger",
      consult: "Consulter",
      contact_us: "Contactez-nous",
      back: "Retour",
      search: "Rechercher",
      all: "Tous",
      read_more: "Lire la suite",
      open: "Ouvert",
      closed: "Fermé",
      date_limit: "Date limite",
      type: "Type",
      partners_title: "Nos Partenaires Stratégiques",
      localization: "Localisation",
      scan: "Scanner"
    },
    nav: {
      home: 'ACCUEIL',
      about: 'A PROPOS DE NOUS',
      services: 'PRESTATIONS',
      documents: 'DOCUMENTS',
      tenders: "APPELS D'OFFRES",
      contact: 'CONTACT',
      login: 'CONNEXION',
      dashboard: 'MON ESPACE'
    },
    hero: {
      badge: "50 ANS D'EXPERTISE ET D'EXCELLENCE",
      title: "Centre National de l'Informatique",
      subtitle: "Au service de l'administration et du citoyen tunisien depuis 1975.",
      cta_services: "Nos Services",
      cta_more: "En savoir plus"
    },
    about_sec: {
      title: "À Propos du CNI",
      p1: "Créé en 1975, le Centre National de l'Informatique (CNI) est un établissement public placé sous la tutelle du Ministère des Technologies de la Communication.",
      p2: "Le CNI accompagne les départements ministériels et les entreprises publiques dans leur transformation digitale.",
      stats: {
        years: "Années d'expérience",
        projects: "Projets réalisés",
        experts: "Experts qualifiés",
        quality: "Certifié qualité"
      }
    },
    services_sec: {
      title: "Nos Prestations",
      subtitle: "Le CNI offre une gamme complète de services informatiques pour moderniser l'administration tunisienne.",
      new_service: "Nouveau Service",
      quote: "Innover aujourd'hui pour l'administration de demain.",
      cta: "Demande de devis personnalisé",
      cta_desc: "Vous êtes une administration ou une entreprise publique ? Contactez nos experts.",
      contact_btn: "Formulaire de contact"
    },
    news_sec: {
      title: "Actualités",
      subtitle: "Restez informé des dernières nouvelles et annonces du CNI.",
      all_news: "Voir toutes les actualités"
    },
    footer: {
      address: "17, rue Belhassen Ben Chaâbane, Tunis",
      copyright: "© 2025 Centre National de l'Informatique. Tous droits réservés.",
      quick_links: "Liens Rapides",
      useful_links: "Liens Utiles",
      certifications: "Certifications",
      follow: "Suivez-nous"
    },
    contact_page: {
      title: "À votre écoute",
      subtitle: "Nos équipes sont disponibles pour répondre à vos interrogations.",
      form_name: "Nom & Prénom",
      form_email: "Email",
      form_subject: "Sujet",
      form_msg: "Message",
      form_send: "Envoyer le message",
      directory: "Annuaires des Directions"
    },
    auth: {
      portal_name: "Portail E-CNI",
      portal_hub: "Hub d'Administration Digitale",
      left_title: "Portail Services CNI",
      left_desc1: "Accès sécurisé à vos dossiers administratifs.",
      left_desc2: "Services publics disponibles 24/7.",
      security_trust: "Sécurité & Confiance",
      instant_services: "Services Instantanés",
      title: "Connexion",
      subtitle: "Accédez à votre espace citoyen ou entreprise",
      email_label: "Adresse Email",
      email_placeholder: "votre@email.tn",
      pwd_label: "Mot de Passe",
      pwd_placeholder: "••••••••",
      login_btn: "Se Connecter",
      forgot_pwd: "Mot de passe oublié ?",
      register_link: "Pas encore de compte ? S'inscrire",
      login_link: "Déjà un compte ? Se connecter",
      register_title: "Création de Compte",
      register_subtitle: "Rejoignez le portail E-CNI pour accéder à vos services",
      full_name_label: "Nom Complet",
      full_name_placeholder: "Ex: Ahmed Ben Mohamed",
      confirm_pwd_label: "Confirmer le Mot de Passe",
      register_btn: "Créer mon compte",
      role_label: "Type de compte",
      role_citizen: "Citoyen",
      role_enterprise: "Entreprise",
      reg_success: "Compte créé avec succès ! Vous pouvez maintenant vous connecter.",
      pwd_mismatch: "Les mots de passe ne correspondent pas.",
      demo_hint: "Démo : admin@cni.tn / admin123",
      copyright: "© 2026 Centre National de l'Informatique - Tunisie",
      error_title: "Erreur de Connexion",
      invalid_creds: "Identifiants invalides.",
      lockout_msg: "Trop de tentatives. Bloqué 30s.",
      too_many_attempts: "Trop de tentatives"
    },
    dashboard: {
      title: "Tableau de Bord",
      welcome: "Bienvenue,",
      overview: "Vue d'ensemble",
      users_mgmt: "Gestion Utilisateurs",
      messages: "Messages Reçus",
      content_mgmt: "Gestion Contenu",
      visibility: "Contrôle Visibilité",
      notifs: "Notifications",
      settings: "Configuration",
      logout: "Déconnexion",
      menu_title: "Menu Principal",
      welcome_msg: "Sélectionnez un module pour commencer",
      admin_tag: "ADMINISTRATEUR",
      admin_panel_title: "Panneau de Contrôle Central",
      admin_panel_desc: "Vous avez le contrôle total sur les informations publiques du portail.",
      articles: "Articles & Blog",
      media: "Médiathèque",
      hero_mgr: "Accueil / Hero",
      services_mgr: "Nos Services",
      news_mgr: "Actualités",
      pending_requests: "Demandes en attente",
      active_users: "Utilisateurs Actifs",
      rejected: "Refusé",
      approve: "APPROUVER",
      reject: "REFUSER",
      send_notif: "Envoyer une Notification",
      recipient: "Destinataire",
      all_users: "Tous les utilisateurs",
      subject: "Sujet",
      message: "Message",
      send: "Envoyer",
      stats: {
        citizens: "Citoyens Inscrits",
        pending: "Dossiers à Valider",
        services: "Services Actifs",
        uptime: "Disponibilité Système"
      },
      common: {
        add: "Ajouter",
        delete: "Supprimer",
        edit: "Modifier",
        save: "Enregistrer",
        cancel: "Annuler",
        title: "Titre",
        subtitle: "Sous-titre",
        description: "Description",
        url: "URL de l'image",
        cta_link: "Lien du bouton (CTA)",
        date: "Date",
        category: "Catégorie",
        author: "Auteur",
        status: "Statut",
        published: "Publié",
        draft: "Brouillon",
        actions: "Actions",
        save_all: "Enregistrer tout",
        confirm_delete: "Êtes-vous sûr de vouloir supprimer cet élément ?",
        success_save: "Modifications enregistrées avec succès !",
        no_data: "Aucun élément trouvé.",
        add_slide: "Ajouter Slide",
        delete_slide: "Supprimer ce slide",
        add_service: "Ajouter un Service",
        add_news: "Nouvelle Actualité",
        add_media: "Ajouter un Média",
        add_article: "Nouvel Article",
        visible: "Visible",
        hidden: "Masqué",
        overview_stats: {
          visits: "Visites Totales",
          services: "Services Actifs",
          uptime: "Uptime Système"
        }
      }
    },
    docs_page: {
      title: "Documentation & Téléchargements",
      subtitle: "Accédez à l'ensemble des documents officiels du CNI.",
      search_placeholder: "Rechercher un document..."
    },
    tenders_page: {
      title: "Appels d'Offres & Marchés Publics",
      subtitle: "Consultez les opportunités de collaboration avec le CNI.",
      alert_title: "Abonnement aux alertes",
      alert_desc: "Recevez les nouveaux appels d'offres par email."
    },
    presentation_page: {
      title: "Présentation du CNI",
      breadcrumb_about: "À PROPOS DE NOUS",
      founded: "Institué le 30 Décembre 1975, le Centre National de l’Informatique est un établissement public à caractère non administratif doté de la personnalité civile et de l’autonomie financière.",
      tutelle_title: "Tutelle & Secteur",
      tutelle_desc: "Le CNI est un organisme placé sous la tutelle du Ministre des Technologies de la Communication, et opérant dans les domaines du secteur de l’informatique et des technologies de la communication.",
      cert_title: "Certification",
      cert_desc: "Le centre est fier d’être certifié ISO 9001 version 2015, gage de notre engagement envers la qualité et l’excellence opérationnelle."
    },
    missions_page: {
      title: "Missions du CNI",
      subtitle: "Principal appui aux structures publiques de l’administration dans la réalisation, le déploiement et l’exploitation des systèmes d’information.",
      items: [
        { title: "I/ Maîtrise d’ouvrage déléguée", content: "Maîtrise d’ouvrage déléguée et Pilotage de projet." },
        { title: "II/ Etudes & Conseil", content: "Audit de SI, Étude d'opportunité, Schémas Directeurs Informatiques (SDI), Assistance au dépouillement." },
        { title: "III/ Développement", content: "Développement et Maintenance des systèmes d’Information, Formation sur les SI développés." },
        { title: "IV/ Hébergement", content: "Hébergement des serveurs, des applications et des données avec ou sans exploitation." },
        { title: "V/ Backup & Continuité", content: "Assurer la continuité de fonctionnement en cas de sinistre, Plans de Continuité d’Activité (PCA)." },
        { title: "VI/ Formation & Certification", content: "Formation sur applications nationales, séminaires d'expertise, formation certifiante." },
        { title: "VII/ Déploiement & Assistance", content: "Déploiement des applications sur site ou locaux CNI, assistance et accompagnement des utilisateurs." }
      ]
    },
    history_page: {
      title: "Historique & Évolution",
      subtitle: "Depuis 1975, le CNI façonne le paysage numérique de la Tunisie.",
      milestones: [
        { year: "1975", title: "Création", content: "Créé par la Loi n° 75-83 en tant qu’Établissement Public à caractère Industriel et Commercial (EPIC)." },
        { year: "1992", title: "Formation", content: "Institution d’un cycle de formation pour l’initiation au travail dans les administrations publiques." },
        { year: "1997", title: "Reclassement", content: "Reclassé Établissement Public à caractère Non Administratif (EPNA)." },
        { year: "2007", title: "Nouvelle Ère e-Gov", content: "Nouvelles missions fixées par décret (e-Administration, MOA, RNIA, Centre de Backup)." }
      ],
      evolution_title: "Évolution des missions",
      evolution_items: [
        "Formation certifiante pour le personnel de l'État",
        "Mise en œuvre de l’e-Administration",
        "Gestion du RNIA et de l’Intranet gouvernemental",
        "Responsable de la continuité via le centre de Backup",
        "Fixation des normes d’ingénierie"
      ]
    },
    consulting_page: {
      title: "Études & Conseil",
      subtitle: "Une expertise reconnue pour auditer, planifier et sécuriser vos systèmes d'information.",
      stats: [
        { label: "Années d'expérience" },
        { label: "Projets réalisés" },
        { label: "Taux de satisfaction" },
        { label: "Support disponible" }
      ],
      isi_title: "Ingénierie des Systèmes d'Information",
      isi_items: [
        "Analyse des risques et plan de mitigation",
        "Étude d'opportunité et étude préalable",
        "Étude organisationnelle approfondie",
        "Élaboration des Schémas Directeurs Informatiques (SDI)",
        "Assistance au dépouillement des offres"
      ],
      ns_title: "Réseaux & Sécurité",
      ns_items: [
        "Conformité aux normes ISO 27001",
        "Étude de réseaux et architectures sécurisées",
        "Assistance à la réception et installation",
        "Élaboration des cahiers des charges réseaux",
        "Conseil et avis techniques avancés"
      ],
      meth_title: "Notre Méthodologie",
      meth_steps: [
        { title: "Analyse", desc: "Diagnostic complet de l'existant" },
        { title: "Conception", desc: "Élaboration de solutions sur mesure" },
        { title: "Déploiement", desc: "Mise en œuvre progressive" },
        { title: "Suivi", desc: "Accompagnement et transfert de compétences" }
      ],
      quote: "Anticiper et accompagner vos défis technologiques de demain.",
      cta_title: "Prêt à lancer votre projet ?",
      cta_desc: "Nos experts sont à votre disposition pour étudier vos besoins et vous proposer des solutions sur mesure.",
      cta_btn: "Contactez-nous"
    },
    hosting_page: {
      title: "Hébergement & Data Center",
      subtitle: "Une infrastructure sécurisée et performante pour vos applications critiques.",
      stats: [
        { label: "Disponibilité" },
        { label: "Serveurs actifs" },
        { label: "Postes connectés" },
        { label: "Monitoring 24/7" }
      ],
      infra_title: "Infrastructure de pointe",
      infra_p1: "Le CNI dispose d'un Data Center dédié à l'État, gérant plus de 50 serveurs actifs et environ 4500 postes de travail connectés sur tout le territoire.",
      infra_p2: "Nos services reposent sur des plateformes technologiques multi-sources, intégrant logiciels propriétaires et environnements Open Source.",
      key_services: [
        { title: "Hébergement Physique", desc: "Serveurs dédiés et colocation sécurisée" },
        { title: "Hébergement Applicatif", desc: "Cloud privé et plateformes web" },
        { title: "Gestion de Données", desc: "Bases de données haute disponibilité" },
        { title: "Backup & Réplication", desc: "Solutions de réplication asynchrone" },
        { title: "Monitoring 24/7", desc: "Surveillance proactive et alertes" }
      ],
      security_title: "Sécurité & Conformité",
      security_cats: [
        { title: "Sécurité Physique", items: ["Contrôle d'accès biométrique", "Vidéosurveillance 24/7", "Détection incendie avancée", "Redondance électrique (UPS)"] },
        { title: "Sécurité Logique", items: ["Firewalls nouvelle génération", "IDS/IPS actifs", "Chiffrement des données", "Audits de sécurité réguliers"] },
        { title: "Conformité", items: ["Certifié ISO 27001", "Compatible RGPD", "SOC 2 Type II", "Normes gouvernementales"] }
      ],
      cta_title: "Hébergez vos applications en toute sérénité",
      cta_desc: "Bénéficiez d'une infrastructure certifiée Tier III avec des garanties maximales de disponibilité.",
      cta_btn: "Demander un hébergement"
    },
    development_page: {
      title: "Ingénierie & Développement",
      subtitle: "Solutions sur mesure, e-services et m-services performants pour l'administration.",
      stats: [
        { label: "Applications développées" },
        { label: "Utilisateurs actifs" },
        { label: "Disponibilité" },
        { label: "Certification" }
      ],
      tech_title: "Environnements & Technologies",
      tech_desc: "Le CNI maîtrise des environnements variés, garantissant agilité et pérennité des solutions.",
      tech_os: "Open Source",
      tech_ms: "Microsoft",
      grid_items: [
        { title: "E-Services", desc: "Portails web sécurisés" },
        { title: "M-Services", desc: "Applications mobiles natives" },
        { title: "Expertise DB", desc: "Bases de données optimisées" },
        { title: "Full-Stack", desc: "Ingénierie de bout en bout" }
      ],
      projects_title: "Exemples de projets",
      projects: [
        { title: "Portails e-Gov", desc: "Plateformes de services en ligne pour citoyens" },
        { title: "Applications Métier", desc: "Systèmes de gestion intégrés pour ministères" },
        { title: "M-Administration", desc: "Apps iOS/Android pour services publics" }
      ],
      meth_title: "Méthodologie de développement",
      meth_items: [
        { title: "Agile/Scrum", desc: "Cycles itératifs, livraisons régulières" },
        { title: "DevSecOps", desc: "Sécurité intégrée dès la conception" },
        { title: "CI/CD", desc: "Intégration et déploiement continus" },
        { title: "Assurance Qualité", desc: "Tests automatisés et validation" }
      ],
      cta_title: "Développons ensemble vos solutions",
      cta_desc: "Transformez vos idées en applications performantes grâce à notre expertise.",
      cta_btn: "Demander un devis"
    },
    deployment_page: {
      title: "Déploiement & Assistance",
      subtitle: "Accompagner les utilisateurs pour une exploitation optimale des solutions.",
      ateliers_title: "Ateliers de Déploiement",
      ateliers: [
        { title: "Applications Nationales", list: "INSAF, ADEB, RACHED, SIGER, AMEN" },
        { title: "Applications Communes (SDICA)", list: "MANKOULET, MAKHZOUN, SYGEC, GESPARC" },
        { title: "Applications Régionales", list: "MADANIA, GRB, Taxe Locative, IGEBI" }
      ],
      support_title: "Centre de Services & Assistance",
      support_p1: "Le CNI a mis en place un centre de services basé sur les normes ISO 9001:2008 et ITIL V3 pour une qualité de service constante.",
      support_items: ["Hébergement", "Réseaux", "Formation", "Réalisation de projets"]
    }
  },
  en: {
    dir: 'ltr',
    common: {
      more: "Learn More",
      download: "Download",
      consult: "Consult",
      contact_us: "Contact Us",
      back: "Back",
      search: "Search",
      all: "All",
      read_more: "Read More",
      open: "Open",
      closed: "Closed",
      date_limit: "Deadline",
      type: "Type",
      partners_title: "Our Strategic Partners",
      localization: "Localization",
      scan: "Scan"
    },
    nav: {
      home: 'HOME',
      about: 'ABOUT US',
      services: 'SERVICES',
      documents: 'DOCUMENTS',
      tenders: 'TENDERS',
      contact: 'CONTACT',
      login: 'LOGIN',
      dashboard: 'DASHBOARD'
    },
    hero: {
      badge: "50 YEARS OF EXPERTISE AND EXCELLENCE",
      title: "National Digital Center",
      subtitle: "Serving the Tunisian administration and citizens since 1975.",
      cta_services: "Our Services",
      cta_more: "Learn More"
    },
    about_sec: {
      title: "About CNI",
      p1: "Founded in 1975, the National Digital Center (CNI) is a public institution under the Ministry of Communication Technologies.",
      p2: "CNI supports ministerial departments and public enterprises in their digital transformation journey.",
      stats: {
        years: "Years of experience",
        projects: "Projects completed",
        experts: "Qualified experts",
        quality: "Quality certified"
      }
    },
    services_sec: {
      title: "Our Services",
      subtitle: "CNI offers a complete range of IT services to modernize the Tunisian administration.",
      new_service: "New Service",
      quote: "Innovating today for the administration of tomorrow.",
      cta: "Request a Custom Quote",
      cta_desc: "Are you a public administration or company? Contact our experts.",
      contact_btn: "Contact Form"
    },
    news_sec: {
      title: "Latest News",
      subtitle: "Stay updated with the latest news and announcements from CNI.",
      all_news: "See all news"
    },
    footer: {
      address: "17, Belhassen Ben Chaâbane St, Tunis",
      copyright: "© 2025 National Digital Center. All rights reserved.",
      quick_links: "Quick Links",
      useful_links: "Useful Links",
      certifications: "Certifications",
      follow: "Follow Us"
    },
    contact_page: {
      title: "At your service",
      subtitle: "Our teams are available to answer your questions.",
      form_name: "Full Name",
      form_email: "Email",
      form_subject: "Subject",
      form_msg: "Message",
      form_send: "Send Message",
      directory: "Directives Directory"
    },
    auth: {
      portal_name: "E-CNI Portal",
      portal_hub: "Digital Administration Hub",
      left_title: "CNI Services Portal",
      left_desc1: "Secure access to your administrative files.",
      left_desc2: "Public services available 24/7.",
      security_trust: "Security & Trust",
      instant_services: "Instant Services",
      title: "Login",
      subtitle: "Access your citizen or enterprise space",
      email_label: "Email Address",
      email_placeholder: "your@email.tn",
      pwd_label: "Password",
      pwd_placeholder: "••••••••",
      login_btn: "Login",
      forgot_pwd: "Forgot password?",
      register_link: "Don't have an account? Register",
      login_link: "Already have an account? Login",
      register_title: "Create Account",
      register_subtitle: "Join the E-CNI portal to access your services",
      full_name_label: "Full Name",
      full_name_placeholder: "e.g. John Doe",
      confirm_pwd_label: "Confirm Password",
      register_btn: "Create my account",
      role_label: "Account Type",
      role_citizen: "Citizen",
      role_enterprise: "Enterprise",
      reg_success: "Account created successfully! You can now login.",
      pwd_mismatch: "Passwords do not match.",
      demo_hint: "Demo: admin@cni.tn / admin123",
      copyright: "© 2026 National Center for Informatics - Tunisia",
      error_title: "Login Error",
      invalid_creds: "Invalid credentials.",
      lockout_msg: "Too many attempts. Blocked for 30s.",
      too_many_attempts: "Too many attempts"
    },
    dashboard: {
      title: "Dashboard",
      welcome: "Welcome,",
      overview: "Overview",
      users_mgmt: "User Management",
      messages: "Messages Received",
      content_mgmt: "Content Management",
      visibility: "Visibility Control",
      notifs: "Notifications",
      settings: "Settings",
      logout: "Logout",
      menu_title: "Main Menu",
      welcome_msg: "Select a module to get started",
      admin_tag: "ADMINISTRATOR",
      admin_panel_title: "Central Control Panel",
      admin_panel_desc: "You have full control over the portal's public information.",
      articles: "Articles & Blog",
      media: "Media Library",
      hero_mgr: "Home / Hero",
      services_mgr: "Our Services",
      news_mgr: "News",
      pending_requests: "Pending requests",
      active_users: "Active Users",
      rejected: "Rejected",
      approve: "APPROVE",
      reject: "REJECT",
      send_notif: "Send Notification",
      recipient: "Recipient",
      all_users: "All users",
      subject: "Subject",
      message: "Message",
      send: "Send",
      stats: {
        citizens: "Registered Citizens",
        pending: "Files to Validate",
        services: "Active Services",
        uptime: "System Uptime"
      },
      common: {
        add: "Add",
        delete: "Delete",
        edit: "Edit",
        save: "Save",
        cancel: "Cancel",
        title: "Title",
        subtitle: "Subtitle",
        description: "Description",
        url: "Image URL",
        cta_link: "Button Link (CTA)",
        date: "Date",
        category: "Category",
        author: "Author",
        status: "Status",
        published: "Published",
        draft: "Draft",
        actions: "Actions",
        save_all: "Save All",
        confirm_delete: "Are you sure you want to delete this item?",
        success_save: "Changes saved successfully!",
        no_data: "No items found.",
        add_slide: "Add Slide",
        delete_slide: "Delete this slide",
        add_service: "Add Service",
        add_news: "New News Item",
        add_media: "Add Media",
        add_article: "New Article",
        visible: "Visible",
        hidden: "Hidden",
        overview_stats: {
          visits: "Total Visits",
          services: "Active Services",
          uptime: "System Uptime"
        }
      }
    },
    docs_page: {
      title: "Documentation & Downloads",
      subtitle: "Access all official CNI documents.",
      search_placeholder: "Search for a document..."
    },
    tenders_page: {
      title: "Tenders & Public Markets",
      subtitle: "Check collaboration opportunities with CNI.",
      alert_title: "Alert Subscription",
      alert_desc: "Receive new tenders by email."
    },
    presentation_page: {
      title: "Presentation of CNI",
      breadcrumb_about: "ABOUT US",
      founded: "Established on December 30, 1975, the National Digital Center is a public non-administrative institution with legal personality and financial autonomy.",
      tutelle_title: "Tutelage & Sector",
      tutelle_desc: "CNI is an organization under the tutelage of the Minister of Communication Technologies, operating in the fields of information technology and communication.",
      cert_title: "Certification",
      cert_desc: "The center is proud to be ISO 9001 version 2015 certified, a guarantee of our commitment to quality and operational excellence."
    },
    missions_page: {
      title: "Missions of CNI",
      subtitle: "Main support for public administration structures in the realization, deployment, and exploitation of information systems.",
      items: [
        { title: "I/ Delegated Project Management", content: "Delegated project management and project steering." },
        { title: "II/ Studies & Consulting", content: "IS Audit, Opportunity Study, IT Master Plans (SDI), Assistance in evaluation of offers." },
        { title: "III/ Development", content: "Development and Maintenance of Information Systems, Training on developed IS." },
        { title: "IV/ Hosting", content: "Hosting of servers, applications, and data with or without operation." },
        { title: "V/ Backup & Continuity", content: "Ensuring business continuity in case of disaster, Business Continuity Plans (BCP)." },
        { title: "VI/ Training & Certification", content: "Training on national applications, expertise seminars, certifying training." },
        { title: "VII/ Deployment & Assistance", content: "Deployment of applications on-site or at CNI premises, assistance and user support." }
      ]
    },
    history_page: {
      title: "History & Evolution",
      subtitle: "Since 1975, CNI has been shaping Tunisia's digital landscape.",
      milestones: [
        { year: "1975", title: "Foundation", content: "Created by Law No. 75-83 as a Public Industrial and Commercial Establishment (EPIC)." },
        { year: "1992", title: "Training", content: "Institution of a training cycle for initiation to work in public administrations." },
        { year: "1997", title: "Reclassification", content: "Reclassified as a Public Non-Administrative Establishment (EPNA)." },
        { year: "2007", title: "New e-Gov Era", content: "New missions fixed by decree (e-Administration, MOA, RNIA, Backup Center)." }
      ],
      evolution_title: "Evolution of Missions",
      evolution_items: [
        "Certifying training for state personnel",
        "Implementation of e-Administration",
        "Management of RNIA and government Intranet",
        "Responsible for continuity via the Backup center",
        "Setting engineering standards"
      ]
    },
    consulting_page: {
      title: "Studies & Consulting",
      subtitle: "Recognized expertise to audit, plan, and secure your information systems.",
      stats: [
        { label: "Years of experience" },
        { label: "Projects completed" },
        { label: "Satisfaction rate" },
        { label: "Support available" }
      ],
      isi_title: "Information Systems Engineering",
      isi_items: [
        "Risk analysis and mitigation plan",
        "Opportunity study and preliminary study",
        "In-depth organizational study",
        "Development of IT Master Plans (SDI)",
        "Assistance in tender evaluation"
      ],
      ns_title: "Networks & Security",
      ns_items: [
        "ISO 27001 compliance",
        "Network study and secure architectures",
        "Assistance in reception and installation",
        "Development of network specifications",
        "Advanced technical advice and opinions"
      ],
      meth_title: "Our Methodology",
      meth_steps: [
        { title: "Analysis", desc: "Complete diagnosis of the existing" },
        { title: "Design", desc: "Development of tailored solutions" },
        { title: "Deployment", desc: "Progressive implementation" },
        { title: "Follow-up", desc: "Continuous support and knowledge transfer" }
      ],
      quote: "Anticipating and accompanying your technological challenges of tomorrow.",
      cta_title: "Ready to launch your project?",
      cta_desc: "Our experts are at your disposal to study your needs and suggest tailored solutions.",
      cta_btn: "Contact Us"
    },
    hosting_page: {
      title: "Hosting & Data Center",
      subtitle: "A secure and high-performance infrastructure for your critical applications.",
      stats: [
        { label: "Availability" },
        { label: "Active servers" },
        { label: "Connected stations" },
        { label: "24/7 Monitoring" }
      ],
      infra_title: "State-of-the-art Infrastructure",
      infra_p1: "CNI has a Data Center dedicated to the State, managing over 50 active servers and approximately 4500 connected workstations across the country.",
      infra_p2: "Our services rely on multi-source technological platforms, integrating proprietary software and Open Source environments.",
      key_services: [
        { title: "Physical Hosting", desc: "Dedicated servers and secure colocation" },
        { title: "Application Hosting", desc: "Private cloud and web platforms" },
        { title: "Data Management", desc: "High availability databases" },
        { title: "Backup & Replication", desc: "Asynchronous replication solutions" },
        { title: "24/7 Monitoring", desc: "Proactive surveillance and alerts" }
      ],
      security_title: "Security & Compliance",
      security_cats: [
        { title: "Physical Security", items: ["Biometric access control", "24/7 video surveillance", "Advanced fire detection", "Power redundancy (UPS)"] },
        { title: "Logical Security", items: ["Next-generation firewalls", "IDS/IPS active", "Data encryption", "Regular security audits"] },
        { title: "Compliance", items: ["ISO 27001 Certified", "GDPR Compliant", "SOC 2 Type II", "Government standards"] }
      ],
      cta_title: "Host your applications with peace of mind",
      cta_desc: "Benefit from a Tier III certified infrastructure with maximum availability guarantees.",
      cta_btn: "Request Hosting"
    },
    development_page: {
      title: "Engineering & Development",
      subtitle: "Custom solutions, high-performance e-services, and m-services for the administration.",
      stats: [
        { label: "Developed applications" },
        { label: "Active users" },
        { label: "Availability" },
        { label: "Certification" }
      ],
      tech_title: "Environments & Technologies",
      tech_desc: "CNI masters various environments, ensuring agility and durability of solutions.",
      tech_os: "Open Source",
      tech_ms: "Microsoft",
      grid_items: [
        { title: "E-Services", desc: "Secure web portals" },
        { title: "M-Services", desc: "Native mobile applications" },
        { title: "DB Expertise", desc: "Optimized databases" },
        { title: "Full-Stack", desc: "End-to-end engineering" }
      ],
      projects_title: "Project Examples",
      projects: [
        { title: "e-Gov Portals", desc: "Online service platforms for citizens and businesses" },
        { title: "Business Applications", desc: "Integrated management systems for ministries" },
        { title: "M-Administration", desc: "Native iOS/Android apps for public services" }
      ],
      meth_title: "Development Methodology",
      meth_items: [
        { title: "Agile/Scrum", desc: "Iterative cycles, regular deliveries" },
        { title: "DevSecOps", desc: "Security integrated from design" },
        { title: "CI/CD", desc: "Continuous integration and deployment" },
        { title: "Quality Assurance", desc: "Automated testing and validation" }
      ],
      cta_title: "Let's develop your solutions together",
      cta_desc: "Transform your ideas into high-performance applications with our technical expertise.",
      cta_btn: "Request a Quote"
    },
    deployment_page: {
      title: "Deployment & Assistance",
      subtitle: "Supporting users for optimal use of administrative solutions.",
      ateliers_title: "Deployment Workshops",
      ateliers: [
        { title: "National Applications", list: "INSAF, ADEB, RACHED, SIGER, AMEN" },
        { title: "Common Applications (SDICA)", list: "MANKOULET, MAKHZOUN, SYGEC, GESPARC" },
        { title: "Regional Applications", list: "MADANIA, GRB, Taxe Locative, IGEBI" }
      ],
      support_title: "Service & Assistance Center",
      support_p1: "CNI has established a service center based on ISO 9001:2008 and ITIL V3 standards for consistent service quality.",
      support_items: ["Hosting", "Networks", "Training", "Project Implementation"]
    }
  },
  ar: {
    dir: 'rtl',
    common: {
      more: "اكتشف المزيد",
      download: "تحميل",
      consult: "اطلاع",
      contact_us: "اتصل بنا",
      back: "رجوع",
      search: "بحث",
      all: "الكل",
      read_more: "اقرأ المزيد",
      open: "مفتوح",
      closed: "مغلق",
      date_limit: "التاريخ الأقصى",
      type: "النوع",
      partners_title: "شركاؤنا الاستراتيجيون",
      localization: "الموقع",
      scan: "مسح"
    },
    auth: {
      portal_name: "بوابة الإعلامية",
      portal_hub: "قطب الإدارة الرقمية",
      left_title: "بوابة خدمات المركز الوطني للإعلامية",
      left_desc1: "وصول آمن إلى ملفاتك الإدارية.",
      left_desc2: "خدمات عمومية متاحة على مدار الساعة.",
      security_trust: "أمان وثقة",
      instant_services: "خدمات فورية",
      title: "تسجيل الدخول",
      subtitle: "الولوج إلى فضاء المواطن أو المؤسسة",
      email_label: "البريد الإلكتروني",
      email_placeholder: "email@example.tn",
      pwd_label: "كلمة السر",
      pwd_placeholder: "••••••••",
      login_btn: "دخول",
      forgot_pwd: "نسيت كلمة السر؟",
      demo_hint: "تجربة: admin@cni.tn / admin123",
      copyright: "© 2026 المركز الوطني للإعلامية - تونس",
      error_title: "خطأ في الدخول",
      invalid_creds: "بيانات الاعتماد غير صالحة.",
      lockout_msg: "محاولات كثيرة جدا. تم الحظر لمدة 30 ثانية.",
      too_many_attempts: "محاولات كثيرة جدا"
    },
    dashboard: {
      title: "لوحة التحكم",
      welcome: "مرحباً،",
      overview: "نظرة عامة",
      users_mgmt: "إدارة المستخدمين",
      messages: "الرسائل الواردة",
      content_mgmt: "إدارة المحتوى",
      visibility: "التحكم في الظهور",
      notifs: "الإشعارات",
      settings: "الإعدادات",
      logout: "تسجيل الخروج",
      menu_title: "القائمة الرئيسية",
      welcome_msg: "اختر وحدة للبدء",
      admin_tag: "مسؤول النظام",
      admin_panel_title: "لوحة التحكم المركزية",
      admin_panel_desc: "لديك تحكم كامل في المعلومات العامة للبوابة.",
      articles: "المقالات والمدونة",
      media: "المكتبة الإعلامية",
      hero_mgr: "الرئيسية / البانر",
      services_mgr: "خدماتنا",
      news_mgr: "آخر الأخبار",
      pending_requests: "طلبات قيد الانتظار",
      active_users: "المستخدمون النشطون",
      rejected: "مرفوض",
      approve: "قبول",
      reject: "رفض",
      send_notif: "إرسال إشعار",
      recipient: "المستلم",
      all_users: "جميع المستخدمين",
      subject: "الموضوع",
      message: "الرسالة",
      send: "إرسال",
      stats: {
        citizens: "المواطنون المسجلون",
        pending: "ملفات في انتظار التثبت",
        services: "الخدمات النشطة",
        uptime: "توفر النظام"
      },
      common: {
        add: "إضافة",
        delete: "حذف",
        edit: "تعديل",
        save: "حفظ",
        cancel: "إلغاء",
        title: "العنوان",
        subtitle: "العنوان الفرعي",
        description: "الوصف",
        url: "رابط الصورة",
        cta_link: "رابط الزر",
        date: "التاريخ",
        category: "الفئة",
        author: "الكاتب",
        status: "الحالة",
        published: "منشور",
        draft: "مسودة",
        actions: "إجراءات",
        save_all: "حفظ الكل",
        confirm_delete: "هل أنت متأكد من حذف هذا العنصر؟",
        success_save: "تم حفظ التغييرات بنجاح!",
        no_data: "لا توجد عناصر.",
        add_slide: "إضافة شريحة",
        delete_slide: "حذف هذه الشريحة",
        add_service: "إضافة خدمة",
        add_news: "إضافة خبر",
        add_media: "إضافة ميديا",
        add_article: "إضافة مقال",
        visible: "مرئي",
        hidden: "مخفي",
        overview_stats: {
          visits: "إجمالي الزيارات",
          services: "الخدمات النشطة",
          uptime: "جاهزية النظام"
        }
      }
    },
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'الخدمات',
      documents: 'الوثائق',
      tenders: 'العروض',
      contact: 'اتصل بنا',
      login: 'تسجيل الدخول',
      dashboard: 'فضاءي'
    },
    hero: {
      badge: "50 سنة من الخبرة والتميز",
      title: "المركز الوطني للإعلامية",
      subtitle: "في خدمة الإدارة والمواطن التونسي منذ سنة 1975.",
      cta_services: "خدماتنا",
      cta_more: "اكتشف المزيد"
    },
    about_sec: {
      title: "حول المركز الوطني للإعلامية",
      p1: "تأسس المركز الوطني للإعلامية عام 1975، وهو مؤسسة عمومية تحت إشراف وزارة تكنولوجيات الاتصال.",
      p2: "يرافق المركز الوزارات والمؤسسات العمومية في مسار تحولها الرقمي.",
      stats: {
        years: "سنة من الخبرة",
        projects: "مشروع منجز",
        experts: "خبير مؤهل",
        quality: "شهادة الجودة"
      }
    },
    services_sec: {
      title: "خدماتنا",
      subtitle: "يقدم المركز مجموعة متكاملة من الخدمات الإعلامية لتحديث الإدارة التونسية.",
      new_service: "خدمة جديدة",
      quote: "نبتكر اليوم لإدارة الغد.",
      cta: "طلب عرض أسعار مخصص",
      cta_desc: "هل أنت إدارة أو مؤسسة عمومية؟ اتصل بخبرائنا.",
      contact_btn: "استمارة الاتصال"
    },
    news_sec: {
      title: "آخر الأخبار",
      subtitle: "ابق على اطلاع بآخر أخبار وإعلانات المركز الوطني للإعلامية.",
      all_news: "عرض كل الأخبار"
    },
    footer: {
      address: "17 نهج بلحسن بن شعبان، تونس",
      copyright: "© 2025 المركز الوطني للإعلامية. كل الحقوق محفوظة.",
      quick_links: "روابط سريعة",
      useful_links: "روابط مفيدة",
      certifications: "شهادات الجودة",
      follow: "تابعنا"
    },
    contact_page: {
      title: "في خدمتكم",
      subtitle: "فرقنا على ذمتكم للإجابة على جميع تساؤلاتكم الفنية والإدارية.",
      form_name: "الاسم واللقب",
      form_email: "البريد الإلكتروني",
      form_subject: "الموضوع",
      form_msg: "الرسالة",
      form_send: "إرسال الرسالة",
      directory: "دليل الإدارات"
    },
    docs_page: {
      title: "الوثائق والتحميل",
      subtitle: "الوصول إلى جميع الوثائق الرسمية للمركز.",
      search_placeholder: "بحث عن وثيقة..."
    },
    tenders_page: {
      title: "طلبات العروض والصفقات العمومية",
      subtitle: "اطلع على فرص التعاون مع المركز.",
      alert_title: "الاشتراك في التنبيهات",
      alert_desc: "تلقي طلبات العروض الجديدة عبر البريد الإلكتروني."
    },
    presentation_page: {
      title: "عرض المركز",
      breadcrumb_about: "حول المركز",
      founded: "تأسس المركز الوطني للإعلامية في 30 ديسمبر 1975، وهو مؤسسة عمومية ذات صبغة غير إدارية تتمتع بالشخصية المدنية والاستقلال المالي.",
      tutelle_title: "الإشراف والقطاع",
      tutelle_desc: "المركز مؤسسة تخضع لإشراف وزير تكنولوجيات الاتصال، وتنشط في مجالات قطاع الإعلامية وتكنولوجيات الاتصال.",
      cert_title: "شهادة الجودة",
      cert_desc: "يفخر المركز بحصوله على شهادة ISO 9001 إصدار 2015، وهي ضمان لالتزامنا بالجودة والتميز التشغيلي."
    },
    missions_page: {
      title: "مهام المركز",
      subtitle: "الداعم الأساسي للهياكل العمومية للإدارة في إنجاز ونشر واستغلال نظم المعلومات.",
      items: [
        { title: "أولاً/ صاحب المشروع المفوض", content: "صاحبة المشروع المفوضة وقيادة المشاريع." },
        { title: "ثانياً/ دراسات واستشارات", content: "تدقيق نظم المعلومات، دراسة الجدوى، المخططات المديرية للإعلامية، المساعدة في فرز العروض." },
        { title: "ثالثاً/ تطوير البرمجيات", content: "تطوير وصيانة نظم المعلومات، التكوين على نظم المعلومات المطورة." },
        { title: "رابعاً/ الاستضافة", content: "استضافة الخوادم والتطبيقات والبيانات مع أو بدون استغلال." },
        { title: "خامساً/ تواصل النشاط", content: "ضمان استمرارية العمل في حالة حدوث كوارث، مخططات استمرارية العمل (PCA)." },
        { title: "سادساً/ التكوين والشهائد", content: "التكوين على التطبيقات الوطنية، ندوات الخبرة، التكوين الإشهادي." },
        { title: "سابعاً/ النشر والمساعدة", content: "نشر التطبيقات في المواقع أو في مقرات المركز، المساعدة ومرافقة المستخدمين." }
      ]
    },
    history_page: {
      title: "التاريخ والتطور",
      subtitle: "منذ عام 1975، يساهم المركز الوطني للإعلامية في صياغة المشهد الرقمي في تونس.",
      milestones: [
        { year: "1975", title: "التأسيس", content: "أحدث بمقتضى القانون عدد 75-83 كمؤسسة عمومية ذات صبغة صناعية وتجارية (EPIC)." },
        { year: "1992", title: "التكوين", content: "إحداث دورة تكوينية للمبادرة بالعمل في الإدارات العمومية." },
        { year: "1997", title: "إعادة التصنيف", content: "إعادة تصنيفه كمؤسسة عمومية ذات صبغة غير إدارية (EPNA)." },
        { year: "2007", title: "عهد جديد للإدارة الإلكترونية", content: "مهام جديدة محددة بمقتضى أمر (الإدارة الإلكترونية، صاحب المشروع، الشبكة الوطنية المندمجة للإدارة، مركز تواصل النشاط)." }
      ],
      evolution_title: "تطور المهام",
      evolution_items: [
        "تكوين إشهادي لفائدة أعوان الدولة",
        "تنفيذ الإدارة الإلكترونية",
        "التصرف في الشبكة الوطنية المندمجة للإدارة والشبكة الداخلية للحكومة",
        "مسؤول عن تواصل النشاط من خلال مركز تواصل النشاط",
        "ضبط معايير الهندسة"
      ]
    },
    consulting_page: {
      title: "دراسات واستشارات",
      subtitle: "خبرة معترف بها لتدقيق وتخطيط وتأمين نظم المعلومات الخاصة بكم.",
      stats: [
        { label: "سنوات من الخبرة" },
        { label: "مشروع منجز" },
        { label: "نسبة الرضا" },
        { label: "الدعم المتاح" }
      ],
      isi_title: "نظم المعلومات",
      isi_items: [
        "تحليل المخاطر وخطة التخفيف",
        "دراسة الجدوى والدراسة الأولية",
        "دراسة تنظيمية متعمقة",
        "إعداد المخططات المديرية للإعلامية (SDI)",
        "المساعدة في فرز العروض"
      ],
      ns_title: "الشبكات والأمن",
      ns_items: [
        "الامتثال لمعايير ISO 27001",
        "دراسة الشبكات والهندسة الآمنة",
        "المساعدة في الاستلام والتركيب",
        "إعداد كراسات الشروط الخاصة بالشبكات",
        "استشارات وآراء فنية متقدمة"
      ],
      meth_title: "منهجيتنا",
      meth_steps: [
        { title: "التحليل", desc: "تشخيص كامل للوضع الحالي" },
        { title: "التصميم", desc: "إعداد حلول مناسبة" },
        { title: "التنفيذ", desc: "التنفيذ التدريجي" },
        { title: "المتابعة", desc: "مرافقة مستمرة" }
      ],
      quote: "استباق ومرافقة تحدياتكم التكنولوجية في المستقبل.",
      cta_title: "هل أنت مستعد لبدء مشروعك؟",
      cta_desc: "فريق خبرائنا على ذمتكم لدراسة احتياجاتكم واقتراح حلول مصممة خصيصاً لكم.",
      cta_btn: "اتصل بنا"
    },
    hosting_page: {
      title: "الاستضافة ومركز البيانات",
      subtitle: "بنية تحتية آمنة وفعالة للتطبيقات الحكومية الحساسة.",
      stats: [
        { label: "توفر مضمون" },
        { label: "خوادم فعالة" },
        { label: "محطات متصلة" },
        { label: "مراقبة مستمرة" }
      ],
      infra_title: "بنية تحتية متطورة",
      infra_p1: "يمتلك المركز الوطني للإعلامية مركز بيانات مخصصاً للدولة، يدير أكثر من 50 خادماً فعالاً وحوالي 4500 محطة عمل متصلة في جميع أنحاء التراب التونسي.",
      infra_p2: "تعتمد خدماتنا على منصات تكنولوجية متعددة المصادر، تدمج البرمجيات الملكية والبيئات مفتوحة المصدر لضمان المرونة والتوافق.",
      key_services: [
        { title: "استضافة مادية", desc: "خوادم مخصصة وإيواء آمن" },
        { title: "استضافة تطبيقات", desc: "سحابة خاصة ومنصات ويب" },
        { title: "إدارة البيانات", desc: "قواعد بيانات ذات توفر عالٍ" },
        { title: "نسخ احتياطي متماثل", desc: "حلول نسخ متماثل غير متزامن" },
        { title: "مراقبة 24/7", desc: "مراقبة استباقية وتنبيهات" }
      ],
      security_title: "الأمن والامتثال",
      security_cats: [
        { title: "الأمن المادي", items: ["مراقبة الدخول بالبصمة", "مراقبة 24/7", "كشف متقدم عن الحرائق", "مزود طاقة مؤمن (UPS)"] },
        { title: "الأمن المنطقي", items: ["جدار حماية من الجيل الجديد", "أنظمة كشف ومنع التسلل النشطة", "تشفير البيانات", "تدقيق أمني منتظم"] },
        { title: "الامتثال", items: ["شهادة ISO 27001", "متوافق مع GDPR", "SOC 2 Type II", "المعايير الحكومية"] }
      ],
      cta_title: "استضف تطبيقاتك بكل أمان",
      cta_desc: "استفد من بنية تحتية حكومية معتمدة من فئة Tier III مع ضمانات قصوى للتوفر والأمن.",
      cta_btn: "طلب استضافة"
    },
    development_page: {
      title: "الهندسة والتطوير",
      subtitle: "حلول مصممة خصيصاً، خدمات إلكترونية وخدمات جوالة فعالة للإدارة التونسية.",
      stats: [
        { label: "تطبيقات مطورة" },
        { label: "مستخدم نشط" },
        { label: "التوفر" },
        { label: "شهادة الجودة" }
      ],
      tech_title: "البيئات والتكنولوجيات",
      tech_desc: "يمتلك المركز الوطني للإعلامية مهارات معتمدة في بيئات متعددة، سواء كانت مفتوحة المصدر أو مملوكة، مما يضمن الرشاقة والاستمرارية.",
      tech_os: "مفتوح المصدر",
      tech_ms: "مايكروسوفت",
      grid_items: [
        { title: "خدمات إلكترونية", desc: "بوابات ويب آمنة" },
        { title: "خدمات جوالة", desc: "تطبيقات محمولة أصلية" },
        { title: "خبير قواعد بيانات", desc: "قواعد بيانات محسنة" },
        { title: "تطوير شامل", desc: "هندسة كاملة" }
      ],
      projects_title: "أمثلة لمشاريع منجزة",
      projects: [
        { title: "بوابات الحكومة الإلكترونية", desc: "منصات خدمات عبر الإنترنت للمواطنين والشركات" },
        { title: "تطبيقات مهنية", desc: "نظم تصرف مدمجة للإدارات" },
        { title: "تطبيقات جوالة", desc: "تطبيقات أصلية iOS/Android للمرافق العمومية" }
      ],
      meth_title: "منهجية التطوير",
      meth_items: [
        { title: "Agile/Scrum", desc: "دورات تطوير تكرارية، تسليمات منتظمة" },
        { title: "DevSecOps", desc: "أمن مدمج منذ بداية التطوير" },
        { title: "CI/CD", desc: "تكامل ونشر مستمر" },
        { title: "ضمان الجودة", desc: "اختبارات آلية ومصادقة" }
      ],
      cta_title: "لنطور معاً حلول برمجية",
      cta_desc: "حول أفكارك إلى تطبيقات فعالة وآمنة بفضل خبرتنا الفنية.",
      cta_btn: "طلب عرض أسعار"
    },
    deployment_page: {
      title: "النشر والمساعدة",
      subtitle: "مرافقة المستخدمين للاستغلال الأمثل للحلول الإدارية.",
      ateliers_title: "ورشات النشر",
      ateliers: [
        { title: "التطبيقات الوطنية", list: "INSAF, ADEB, RACHED, SIGER, AMEN" },
        { title: "التطبيقات المشتركة (SDICA)", list: "MANKOULET, MAKHZOUN, SYGEC, GESPARC" },
        { title: "التطبيقات الجهوية", list: "MADANIA, GRB, Taxe Locative, IGEBI" }
      ],
      support_title: "مركز الخدمات والمساعدة",
      support_p1: "أنشأ المركز الوطني للإعلامية مركز خدمات يعتمد على معايير ISO 9001:2008 ومرجع ITIL V3 لضمان جودة خدمة مستمرة.",
      support_items: ["الاستضافة", "الشبكات", "التكوين", "إنجاز المشاريع"]
    }
  }
};
