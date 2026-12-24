/* ================= LANGUE ================= */
let lang = 'fr';
try { lang = localStorage.getItem('lang') || 'fr'; } catch (e) {}
const t = a => a[lang === 'fr' ? 0 : 1];
const $ = id => document.getElementById(id);

const EN = {
  'nav.home': 'Home', 'nav.about': 'About', 'nav.exp': 'Journey', 'nav.skills': 'Skills', 'nav.projects': 'Projects', 'nav.contact': 'Contact',
  hello: 'Oran, Algeria · aiming for a Master’s in France',
  role: 'Telecommunications and IP networks engineering student, focused on network architecture, cloud and cybersecurity.',
  'b.projects': 'See my projects', 'b.contact': 'Contact me', 'b.cv': 'View my CV',
  qr: 'Scan to open my LinkedIn',
  'about.t': 'About',
  'about.p1': 'I am a 5th-year student at ENSTTIC Oran and a Master’s applicant in France in networks, cloud and cybersecurity. I like to understand how a packet travels from one point to another, then build and secure the path.',
  'about.p2': 'My routing, switching and cloud infrastructure skills are backed by two internships and an Oracle Cloud Infrastructure certification.',
  'lang.t': 'Languages', 'lang.ar': 'Arabic: native language',
  'lang.fr': 'French: B2 (TCF) · view the certificate', 'lang.en': 'English: C1 (EFSET) · view the certificate',
  'eng.t': 'Involvement', 'eng.v': 'Member of the Igenergie club, jiu-jitsu practice and community involvement.',
  'exp.t': 'Education and experience', 'exp.lead': 'My internships, studies and certifications. Use “Read more” to show the details.',
  'skills.t': 'Skills', 'skills.lead': 'Hover over or click a skill to see an explanation and examples.',
  'proj.t': 'Projects',
  'contact.t': 'Contact', 'contact.lead': 'An internship, or a chat about a network or cloud project? Write to me, I reply quickly.',
  'c.mail': 'E-mail', 'c.phone': 'Phone', ping: 'Send a ping'
};
const els = [...document.querySelectorAll('[data-i18n]')];
els.forEach(e => e._fr = e.innerHTML);

/* ================= NAV ================= */
const burger = $('burger'), menu = $('menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') menu.classList.remove('open'); });
const links = [...menu.querySelectorAll('a')];
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => io.observe(s));
$('year').textContent = new Date().getFullYear();

/* ================= PARCOURS (formation et expérience) ================= */
/* Pour ajouter plus d’explications : modifiez les textes "m" (lire plus). Les PDF sont dans le dossier certificates/. */
const BADGE = { stage: ['Stage', 'Internship'], cert: ['Certificat', 'Certificate'], edu: ['Formation', 'Education'] };
const EXP = [
  { k: 'stage', d: '07/2026 – 08/2026', pdf: 'attestation-mobilis-atm.pdf',
    h: ['Stagiaire, Mobilis ATM (Chlef)', 'Intern, Mobilis ATM (Chlef)'],
    p: ['Contribution opérationnelle à des projets techniques et appui aux équipes dans leurs activités quotidiennes.', 'Operational contribution to technical projects and support to the teams in their daily activities.'],
    m: ['Ce stage m’a permis de travailler au contact des équipes techniques d’un opérateur de télécommunications. Le détail de mes missions figure dans l’attestation de stage.', 'This internship let me work alongside the technical teams of a telecom operator. The details of my assignments are in the internship certificate.'] },
  { k: 'stage', d: '07/2025 – 08/2025', pdf: 'attestation-algerie-telecom.pdf',
    h: ['Stagiaire, Algérie Télécom (Chlef)', 'Intern, Algérie Télécom (Chlef)'],
    p: ['Découverte des équipements MSAN et de la fibre optique ; participation à la supervision et à la maintenance des réseaux de télécommunications.', 'Discovery of MSAN equipment and optical fibre; took part in the monitoring and maintenance of telecom networks.'],
    m: ['Le MSAN (Multi-Service Access Node) est l’équipement d’accès qui raccorde les abonnés au réseau de l’opérateur pour la téléphonie, l’ADSL et la fibre. La fibre optique, notamment en FTTH, apporte le très haut débit jusqu’au domicile de l’abonné.', 'The MSAN (Multi-Service Access Node) is the access equipment that connects subscribers to the operator’s network for telephony, ADSL and fibre. Optical fibre, especially FTTH, brings very high speed right to the subscriber’s home.'] },
  { k: 'cert', d: '07/2025 – 08/2025', pdf: 'oracle-oci-foundations.pdf',
    h: ['Oracle Cloud Infrastructure 2025 Certified Foundations Associate', 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate'],
    p: ['Certification Oracle University obtenue en ligne.', 'Oracle University certification earned online.'],
    m: ['Cette certification valide les bases du cloud Oracle : calcul, réseau virtuel (VCN), stockage, sécurité, tarification et gouvernance.', 'This certification validates the basics of Oracle cloud: compute, virtual networking (VCN), storage, security, pricing and governance.'] },
  { k: 'cert', d: '', pdf: 'certificat-tcf-b2.pdf',
    h: ['TCF : français, niveau B2', 'TCF: French, level B2'],
    p: ['Certificat de langue, niveau intermédiaire supérieur.', 'Language certificate, upper-intermediate level.'],
    m: ['Le TCF (Test de connaissance du français) évalue le niveau de français selon le cadre européen (CECRL). Mon résultat correspond au niveau B2.', 'The TCF (Test de connaissance du français) measures French proficiency on the European CEFR scale. My result is level B2.'] },
  { k: 'cert', d: '', pdf: 'certificat-efset-c1.pdf',
    h: ['EFSET : anglais, niveau C1', 'EFSET: English, level C1'],
    p: ['Certificat de langue, niveau avancé.', 'Language certificate, advanced level.'],
    m: ['L’EF SET est un test d’anglais en ligne aligné sur le cadre européen (CECRL). Mon résultat correspond au niveau C1.', 'The EF SET is an online English test aligned with the European CEFR scale. My result is level C1.'] },
  { k: 'edu', d: '09/2022 – en cours', dEn: '09/2022 – present',
    h: ['ENSTTIC, Oran : diplôme d’ingénieur d’État', 'ENSTTIC, Oran: State Engineering Degree'],
    p: ['Télécommunications et réseaux IP, 5e année.', 'Telecommunications and IP networks, 5th year.'],
    m: ['Cursus d’ingénieur en télécommunications et réseaux IP : routage, commutation, transmission optique, cloud et sécurité, avec des projets pratiques sous GNS3, VMware et Azure.', 'Engineering programme in telecommunications and IP networks: routing, switching, optical transmission, cloud and security, with hands-on projects on GNS3, VMware and Azure.'] }
];
const openSet = new Set();
function renderExp() {
  const ol = $('exp'); ol.innerHTML = '';
  EXP.forEach((x, i) => {
    const li = document.createElement('li');
    const open = openSet.has(i);
    li.innerHTML = `<span class="badge ${x.k}">${t(BADGE[x.k])}</span><time>${lang === 'en' && x.dEn ? x.dEn : x.d}</time>
      <h3>${t(x.h)}</h3><p>${t(x.p)}</p><div class="more" ${open ? '' : 'hidden'}>${t(x.m)}</div>`;
    const tg = document.createElement('button');
    tg.className = 'toggle'; tg.type = 'button'; tg.setAttribute('aria-expanded', open);
    tg.textContent = open ? t(['Lire moins', 'Read less']) : t(['Lire plus', 'Read more']);
    tg.onclick = () => { openSet.has(i) ? openSet.delete(i) : openSet.add(i); renderExp(); };
    li.appendChild(tg);
    if (x.pdf) {
      const a = document.createElement('a');
      a.className = 'proof'; a.target = '_blank'; a.rel = 'noopener'; a.href = 'certificates/' + x.pdf;
      a.textContent = t(x.k === 'stage' ? ['Voir l’attestation (PDF)', 'View the certificate (PDF)'] : ['Voir le certificat (PDF)', 'View the certificate (PDF)']);
      li.appendChild(a);
    }
    ol.appendChild(li);
  });
}

/* ================= COMPÉTENCES ================= */
const CATS = { reseaux: ['Réseaux', 'Networking'], telecom: ['Télécommunications', 'Telecommunications'], outils: ['Outils et systèmes', 'Tools and systems'],
  cloud: ['Cloud et cybersécurité', 'Cloud and cybersecurity'], dev: ['Développement', 'Development'] };
/* [id, catégorie, explication FR, explication EN, exemple, nom FR (option), nom EN (option)] */
const SK = [
 ['OSPF','reseaux','Protocole de routage dynamique à état de liens : chaque routeur connaît la topologie de son aire et calcule le meilleur chemin (algorithme SPF). Exemple : un réseau découpé en aires, l’aire 0 servant de backbone.','Dynamic link-state routing protocol: each router knows the topology of its area and computes the best path (SPF algorithm). Example: a network split into areas, with area 0 as the backbone.','router ospf 1\n network 10.0.0.0 0.0.0.255 area 0'],
 ['RIP','reseaux','Protocole de routage à vecteur de distance basé sur le nombre de sauts (15 maximum). Simple à configurer, adapté aux petits réseaux.','Distance-vector routing protocol based on hop count (15 maximum). Simple to configure, suited to small networks.','router rip\n version 2\n network 192.168.1.0'],
 ['Static','reseaux','Routes saisies à la main : prévisibles et légères, idéales pour une route par défaut vers l’opérateur ou un petit site.','Manually entered routes: predictable and lightweight, ideal for a default route to the provider or a small site.','ip route 0.0.0.0 0.0.0.0 192.168.1.1','Routage statique','Static routing'],
 ['VLAN','reseaux','Segmentation logique d’un réseau local sur le même commutateur : on isole par exemple les services RH et technique pour la sécurité et la performance.','Logical segmentation of a local network on the same switch: for example HR and technical departments are isolated for security and performance.','vlan 10\n name RH\ninterface fa0/1\n switchport access vlan 10'],
 ['Inter-VLAN','reseaux','Permet à des VLAN différents de communiquer, via un routeur (router-on-a-stick) ou un commutateur de niveau 3.','Lets different VLANs communicate, through a router (router-on-a-stick) or a layer 3 switch.','interface g0/0.10\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0'],
 ['HSRP','reseaux','Protocole Cisco de redondance de passerelle : deux routeurs partagent une adresse IP virtuelle, et le second prend le relais si le premier tombe.','Cisco gateway redundancy protocol: two routers share a virtual IP address and the second takes over if the first fails.','interface vlan 10\n standby 1 ip 192.168.10.254\n standby 1 priority 110\n standby 1 preempt'],
 ['STP','reseaux','Spanning Tree Protocol : évite les boucles de niveau 2 en élisant un pont racine (root bridge) et en bloquant les liens redondants.','Spanning Tree Protocol: prevents layer 2 loops by electing a root bridge and blocking redundant links.','spanning-tree vlan 10 root primary'],
 ['BGP','reseaux','Protocole de routage entre systèmes autonomes (AS) qui fait fonctionner Internet. eBGP relie des AS différents, iBGP relie les routeurs d’un même AS.','Routing protocol between autonomous systems (AS) that makes the Internet work. eBGP links different AS, iBGP links routers inside one AS.','router bgp 65001\n neighbor 203.0.113.2 remote-as 65002\n network 10.1.0.0 mask 255.255.0.0'],
 ['MPLS','reseaux','Commutation par étiquettes (labels) au lieu d’un routage IP à chaque saut. Très utilisé par les opérateurs pour l’ingénierie de trafic et les VPN.','Label-based switching instead of an IP lookup at every hop. Widely used by operators for traffic engineering and VPNs.','mpls label protocol ldp\ninterface g0/0\n mpls ip'],
 ['VLSM','reseaux','VLSM et CIDR : découper un bloc d’adresses en sous-réseaux de tailles différentes pour ne pas gaspiller d’adresses.','VLSM and CIDR: split an address block into subnets of different sizes so no addresses are wasted.','192.168.1.0/24 ->\n 192.168.1.0/26   (62 hôtes / hosts)\n 192.168.1.64/27  (30 hôtes / hosts)','VLSM / CIDR','VLSM / CIDR'],
 ['IPv6','reseaux','Adressage IPv4 (32 bits) et IPv6 (128 bits) : IPv6 répond à l’épuisement des adresses et simplifie l’auto-configuration.','IPv4 (32-bit) and IPv6 (128-bit) addressing: IPv6 answers address exhaustion and simplifies auto-configuration.','ipv6 unicast-routing\ninterface g0/0\n ipv6 address 2001:db8:10::1/64','IPv4 / IPv6','IPv4 / IPv6'],
 ['OSI','reseaux','Modèles OSI (7 couches) et TCP/IP (4 couches) : grille de lecture pour comprendre et dépanner une communication.','OSI (7 layers) and TCP/IP (4 layers) models: a framework to understand and troubleshoot a communication.','HTTP -> TCP (segment) -> IP (paquet/packet) -> Ethernet (trame/frame)','Modèles OSI et TCP/IP','OSI and TCP/IP models'],
 ['FTTH','telecom','Fibre jusqu’au domicile : un OLT chez l’opérateur envoie la lumière vers des splitters, puis vers le boîtier ONT de chaque abonné (technologie GPON).','Fibre to the home: an OLT at the operator sends light through splitters to each subscriber’s ONT box (GPON technology).','OLT -> fibre -> splitter 1:32 -> ONT (abonné / subscriber)'],
 ['Fibre','telecom','Transmission de données par la lumière dans un fil de verre. Fibre monomode pour les longues distances, multimode pour les courtes. On calcule un bilan optique en dB.','Data transmission by light in a glass strand. Single-mode fibre for long distances, multimode for short ones. An optical budget is calculated in dB.','Pertes / Loss = 0,35 dB/km x 10 km + connecteurs + soudures / splices','Fibre optique','Optical fibre'],
 ['GNS3','outils','Simulateur de réseaux qui exécute de vraies images de routeurs : parfait pour tester des topologies complètes avant un déploiement.','Network simulator that runs real router images: perfect to test full topologies before a deployment.','R1 <-> SW1 <-> R2  (console Telnet / Telnet console)'],
 ['PT','outils','Cisco Packet Tracer : outil de simulation pour s’exercer à la configuration de routeurs et de commutateurs.','Cisco Packet Tracer: simulation tool to practise router and switch configuration.','Router> enable\nRouter# show ip route','Packet Tracer','Packet Tracer'],
 ['Wireshark','outils','Analyseur de trafic qui capture les paquets pour diagnostiquer un problème ou observer un protocole en action.','Traffic analyser that captures packets to diagnose a problem or watch a protocol in action.','ip.addr == 192.168.1.10 && tcp.port == 80'],
 ['VMware','outils','Virtualisation de machines (VM) : plusieurs systèmes sur un même poste, pratique pour des laboratoires isolés.','Machine virtualisation (VMs): several systems on one computer, handy for isolated labs.','VM Linux + VM Windows, réseau host-only / host-only network'],
 ['Linux','outils','Administration système : utilisateurs, droits sur les fichiers et services.','System administration: users, file permissions and services.','useradd -m ishak\nchmod 640 rapport.txt\nsystemctl status ssh'],
 ['OCI','cloud','Cloud d’Oracle : réseau virtuel (VCN), machines, stockage et sécurité. Certification Foundations Associate 2025.','Oracle’s cloud: virtual network (VCN), compute, storage and security. Foundations Associate 2025 certified.','VCN 10.0.0.0/16 -> sous-réseau public / public subnet 10.0.1.0/24','Oracle Cloud Infrastructure','Oracle Cloud Infrastructure'],
 ['Azure','cloud','Cloud de Microsoft : machines virtuelles, réseaux virtuels et groupes de sécurité réseau (NSG). Utilisé pour mon laboratoire SIEM et honeypot.','Microsoft’s cloud: virtual machines, virtual networks and network security groups (NSG). Used for my SIEM and honeypot lab.','VM + NSG : autoriser / allow TCP 22 depuis / from mon IP'],
 ['Virtualisation','cloud','Faire tourner plusieurs environnements isolés sur une même machine physique, base du cloud moderne.','Running several isolated environments on one physical machine, the foundation of modern cloud.','1 hôte / host -> N machines virtuelles / virtual machines','Virtualisation','Virtualization'],
 ['SIEM','cloud','Centralise les journaux (logs), les corrèle et déclenche des alertes pour détecter des comportements suspects.','Centralises logs, correlates them and raises alerts to detect suspicious behaviour.','Règle / Rule : 5 échecs SSH en 1 min depuis une même IP -> alerte / alert'],
 ['Honeypot','cloud','Leurre volontairement exposé qui attire les attaquants pour étudier leurs méthodes sans risquer les vrais systèmes.','Deliberately exposed decoy that attracts attackers so their methods can be studied without risking real systems.','Faux service SSH sur Internet -> journal des tentatives / fake SSH service online -> attempt log'],
 ['Python','dev','Langage polyvalent que j’utilise pour le traitement d’image et l’automatisation réseau.','Versatile language I use for image processing and network automation.','import ipaddress\nnet = ipaddress.ip_network("192.168.1.0/24")\nprint(net.num_addresses)  # 256'],
 ['Java','dev','Langage orienté objet utilisé pour mes projets réseau avec sockets.','Object-oriented language used for my networked projects with sockets.','ServerSocket server = new ServerSocket(5000);\nSocket client = server.accept();'],
 ['C/C++','dev','Langages compilés proches de la machine, utiles pour comprendre la mémoire et les performances.','Compiled languages close to the machine, useful to understand memory and performance.','#include <stdio.h>\nint main(void){ puts("Hello"); return 0; }','C / C++','C / C++'],
 ['POO','dev','Programmation orientée objet : modéliser un problème avec des classes, de l’encapsulation et de l’héritage.','Object-oriented programming: model a problem with classes, encapsulation and inheritance.','class Joueur {\n  private String nom;\n  public String getNom() { return nom; }\n}','Programmation orientée objet','Object-oriented programming'],
 ['Sockets','dev','Communication réseau entre un client et un serveur via TCP/IP. Base de mon jeu Tic-Tac-Toe multijoueur.','Network communication between a client and a server over TCP/IP. The base of my multiplayer Tic-Tac-Toe game.','client -> connect(serveur:5000) -> envoie / sends "case 5"\nserveur / server -> relaie / relays -> adversaire / opponent','Sockets réseau','Network sockets'],
 ['Web','dev','Création d’interfaces web : structure (HTML), style (CSS) et interactivité (JavaScript).','Building web interfaces: structure (HTML), style (CSS) and interactivity (JavaScript).','<button onclick="alert(\'Hello\')">Click</button>','HTML / CSS / JavaScript','HTML / CSS / JavaScript'],
 ['SQL','dev','PHP côté serveur et base MySQL : base de ma plateforme de gestion des stocks et des employés.','Server-side PHP and MySQL database: the base of my stock and employee management platform.','SELECT nom, quantite FROM stock WHERE quantite < 5;','PHP / MySQL','PHP / MySQL']
];
const sk = id => SK.find(s => s[0] === id);
const skName = s => s[lang === 'fr' ? 5 : 6] || s[0];
const skText = s => s[lang === 'fr' ? 2 : 3];
let cat = 'reseaux';
const tabs = $('tabs'), chips = $('chips'), tip = $('tip'), dlg = $('dlg');

function renderSkills() {
  tabs.innerHTML = '';
  Object.keys(CATS).forEach(k => {
    const b = document.createElement('button');
    b.type = 'button'; b.role = 'tab'; b.textContent = t(CATS[k]); b.setAttribute('aria-selected', k === cat);
    b.onclick = () => { cat = k; renderSkills(); };
    tabs.appendChild(b);
  });
  chips.innerHTML = '';
  SK.filter(s => s[1] === cat).forEach((s, i) => {
    const c = document.createElement('button');
    c.type = 'button'; c.className = 'chip'; c.textContent = skName(s); c.style.animationDelay = i * 35 + 'ms';
    c.onclick = () => openSkill(s);
    c.onmouseenter = () => { if (!matchMedia('(hover:hover)').matches) return;
      tip.textContent = skText(s).split('. ')[0] + '.'; tip.hidden = false;
      const r = c.getBoundingClientRect();
      tip.style.left = Math.max(8, Math.min(r.left, innerWidth - 316)) + 'px';
      tip.style.top = r.bottom + 8 + 'px'; };
    c.onmouseleave = () => tip.hidden = true;
    chips.appendChild(c);
  });
}
function openSkill(s) {
  tip.hidden = true;
  $('dlg-t').textContent = skName(s);
  $('dlg-p').textContent = skText(s);
  $('dlg-l').textContent = t(['Exemple', 'Example']);
  $('dlg-x').textContent = s[4];
  $('dlg-c').textContent = t(['Fermer', 'Close']);
  dlg.showModal();
}
$('dlg-c').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ================= PROJETS ================= */
function art(c1, c2, shapes) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9">${shapes}</g></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
/* Remplacez "img" par une capture (ex: "img/siem.png") et "link" par vos liens GitHub. */
const PROJ = [
  { tag: ['Projet personnel', 'Personal project'], h: ['Laboratoire SIEM et honeypot dans le cloud', 'SIEM and honeypot lab in the cloud'],
    p: ['Mise en place sous Microsoft Azure d’un environnement de surveillance et d’analyse des menaces.', 'A threat monitoring and analysis environment built on Microsoft Azure.'],
    img: art('#0E7C7B', '#13233A', '<path d="M320 70l110 40v80c0 70-50 100-110 120-60-20-110-50-110-120v-80z"/><circle cx="320" cy="190" r="28"/><path d="M320 162v-30M348 190h30M320 218v30M292 190h-30"/>'), link: 'https://github.com/', gh: 1 },
  { tag: ['Projet académique', 'Academic project'], h: ['Simulation et virtualisation de réseaux', 'Network simulation and virtualization'],
    p: ['Configuration de routeurs, commutateurs, VLAN, DHCP et NAT sous GNS3, avec virtualisation sous VMware.', 'Configuration of routers, switches, VLAN, DHCP and NAT on GNS3, with virtualization on VMware.'],
    img: art('#13233A', '#2F5D8A', '<circle cx="320" cy="90" r="30"/><circle cx="150" cy="260" r="30"/><circle cx="320" cy="260" r="30"/><circle cx="490" cy="260" r="30"/><path d="M320 120v110M300 112L170 235M340 112l130 123"/>'), link: 'https://github.com/', gh: 1 },
  { tag: ['Projet académique', 'Academic project'], h: ['Détection et classification de pièces de monnaie', 'Coin detection and classification'],
    p: ['Application Python de traitement d’image qui identifie des pièces à partir de leurs caractéristiques visuelles.', 'Python image-processing application that identifies coins from their visual features.'],
    img: art('#E8A33D', '#B8601F', '<circle cx="230" cy="190" r="80"/><circle cx="230" cy="190" r="50"/><circle cx="420" cy="150" r="55"/><circle cx="420" cy="150" r="32"/><circle cx="440" cy="270" r="40"/>'), link: 'https://github.com/', gh: 1 },
  { tag: ['Projet académique', 'Academic project'], h: ['Jeu Tic-Tac-Toe en Java', 'Tic-Tac-Toe game in Java'],
    p: ['Jeu multijoueur en réseau développé avec les sockets Java (client et serveur).', 'Networked multiplayer game built with Java sockets (client and server).'],
    img: art('#51647A', '#13233A', '<path d="M255 80v200M385 80v200M170 150h300M170 220h300"/><path d="M190 100l50 40M240 100l-50 40"/><circle cx="320" cy="185" r="22"/>'), link: 'https://github.com/', gh: 1 },
  { tag: ['Projet réalisé', 'Completed project'], h: ['Plateforme web de gestion', 'Web management platform'],
    p: ['Plateforme de gestion des stocks et des employés, en HTML, CSS, JavaScript, PHP et MySQL.', 'Stock and employee management platform, in HTML, CSS, JavaScript, PHP and MySQL.'],
    img: art('#37B5B3', '#0E5A7C', '<rect x="150" y="80" width="340" height="200" rx="14"/><path d="M150 125h340M200 170h120M200 210h200M200 250h80"/><circle cx="170" cy="102" r="3"/><circle cx="190" cy="102" r="3"/>'), link: 'https://waremanag.free.nf', gh: 0 }
];
function renderCards() {
  $('cards').innerHTML = PROJ.map(p => `<article class="card"><img src="${p.img}" alt="${t(p.h)}" loading="lazy"><div><small>${t(p.tag)}</small><h3>${t(p.h)}</h3><p>${t(p.p)}</p>
    <a href="${p.link}" target="_blank" rel="noopener">${p.gh ? t(['Voir sur GitHub', 'View on GitHub']) : t(['Visiter le site', 'Visit the site'])}</a></div></article>`).join('');
}

/* ================= CONTACT : ping ================= */
let pinging = false;
$('ping').addEventListener('click', async () => {
  if (pinging) return; pinging = true;
  const term = $('term');
  term.textContent = '$ ping ishak.boussaid@ensttic.dz\n';
  for (let i = 1; i <= 4; i++) {
    await new Promise(r => setTimeout(r, 450));
    term.textContent += t([`Réponse de Ishak : seq=${i} ttl=64 temps=`, `Reply from Ishak: seq=${i} ttl=64 time=`]) + (8 + Math.random() * 6).toFixed(1) + ' ms\n';
  }
  term.textContent += t(['4 paquets envoyés, 4 reçus, 0 % de perte.\nÉcrivez-moi par e-mail pour continuer la conversation.', '4 packets sent, 4 received, 0% loss.\nWrite to me by e-mail to continue the conversation.']);
  pinging = false;
});

/* ================= QR CODE LINKEDIN ================= */
if (typeof QRCode !== 'undefined') {
  new QRCode($('qrbox'), { text: 'https://linkedin.com/in/ishak-boussaid-281999360', width: 120, height: 120, colorDark: '#13233A', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
}

/* ================= APPLIQUER LA LANGUE ================= */
function applyLang() {
  document.documentElement.lang = lang;
  els.forEach(e => e.innerHTML = lang === 'fr' ? e._fr : EN[e.dataset.i18n]);
  $('langbtn').textContent = lang === 'fr' ? 'EN' : 'FR';
  $('langbtn').setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
  document.title = lang === 'fr' ? 'Ishak Boussaid – Élève-ingénieur réseaux IP, cloud et cybersécurité' : 'Ishak Boussaid – IP networks, cloud and cybersecurity engineering student';
  renderExp(); renderSkills(); renderCards(); $('term').textContent = '';
}
$('langbtn').addEventListener('click', () => {
  lang = lang === 'fr' ? 'en' : 'fr';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  applyLang();
});
applyLang();

/* ================= HERO : réseau animé ================= */
(function () {
  const cv = $('net'), ctx = cv.getContext('2d'), hint = $('hint');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const labels = ['OSPF', 'BGP', 'MPLS', 'STP', 'VLAN', 'HSRP', 'Azure', 'SIEM', 'Fibre', 'Linux', 'Python', 'Java', 'GNS3', 'OCI'];
  let W, H, nodes = [], edges = [], packets = [], hover = -1, mouse = { x: -999, y: -999 };
  function build() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = W < 700 ? 9 : labels.length, wide = W > 800;
    nodes = labels.slice(0, n).map((l, i) => { const a = (i / n) * Math.PI * 2 + 0.4;
      return { l, x: wide ? W * (0.62 + 0.3 * Math.cos(a) * (0.6 + (i % 3) * 0.2)) : W * (0.5 + 0.42 * Math.cos(a)),
               y: H * (0.5 + 0.38 * Math.sin(a) * (0.6 + (i % 2) * 0.35)), ph: Math.random() * 6 }; });
    edges = [];
    nodes.forEach((a, i) => nodes.forEach((b, j) => { if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < Math.max(W, H) * 0.3) edges.push([i, j]); }));
    packets = edges.map((e, k) => ({ e, t: Math.random(), s: 0.002 + Math.random() * 0.003, dir: k % 2 }));
  }
  function frame(time) {
    ctx.clearRect(0, 0, W, H);
    const teal = css('--teal'), amber = css('--amber'), line = css('--line'), ink = css('--ink');
    nodes.forEach(n => { n.px = n.x + (reduce ? 0 : Math.sin(time / 1500 + n.ph) * 6); n.py = n.y + (reduce ? 0 : Math.cos(time / 1700 + n.ph) * 6); });
    edges.forEach(([i, j]) => { const hot = hover === i || hover === j;
      ctx.strokeStyle = hot ? teal : line; ctx.lineWidth = hot ? 2.5 : 1.5;
      ctx.beginPath(); ctx.moveTo(nodes[i].px, nodes[i].py); ctx.lineTo(nodes[j].px, nodes[j].py); ctx.stroke(); });
    packets.forEach(p => { if (!reduce) { p.t += p.s; if (p.t > 1) { p.t = 0; p.dir ^= 1; } }
      const a = nodes[p.e[p.dir]], b = nodes[p.e[1 - p.dir]];
      ctx.fillStyle = amber; ctx.beginPath(); ctx.arc(a.px + (b.px - a.px) * p.t, a.py + (b.py - a.py) * p.t, 3.5, 0, 7); ctx.fill(); });
    hover = -1;
    nodes.forEach((n, i) => { if (Math.hypot(n.px - mouse.x, n.py - mouse.y) < 26) hover = i; });
    nodes.forEach((n, i) => { const hot = i === hover;
      ctx.fillStyle = hot ? amber : teal; ctx.beginPath(); ctx.arc(n.px, n.py, hot ? 14 : 10, 0, 7); ctx.fill();
      ctx.strokeStyle = css('--paper'); ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = ink; ctx.font = '500 13px IBM Plex Sans, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(n.l, n.px, n.py + 28); });
    const s = hover >= 0 ? sk(nodes[hover].l) : null;
    hint.innerHTML = s ? '<b>' + skName(s) + ' : ' + skText(s).split('. ')[0] + '.</b>' : t(['Survolez le réseau : chaque routeur dévoile une de mes compétences.', 'Hover over the network: each router reveals one of my skills.']);
    cv.style.cursor = hover >= 0 ? 'pointer' : 'default';
    requestAnimationFrame(frame);
  }
  const hero = $('home');
  hero.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  hero.addEventListener('pointerleave', () => mouse = { x: -999, y: -999 });
  cv.addEventListener('click', () => { if (hover >= 0) { const s = sk(nodes[hover].l); if (s) openSkill(s); } });
  addEventListener('resize', build);
  build(); requestAnimationFrame(frame);
})();
