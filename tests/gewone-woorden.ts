/**
 * Woorden in de teksten Met vakwoorden en Technisch die nergens anders op de site staan, maar geen
 * uitleg nodig hebben. Staat een woord hier niet en is het ook geen begrip, dan keurt tests/vaktermen.test.ts
 * de tekst af. Een vakwoord hoort niet hier, maar in src/content/vaktermen.ts.
 */

/** Gewone woorden: gewoon Nederlands of Engels, of een samenstelling van woorden die al uitgelegd zijn. Kleine letters. */
export const GEWOON: string[] = [
  /* Gewone woorden bij Cybersecurity; vaktermen zijn apart uitgelegd. */
  'aankoop', 'aanmeldcode', 'achteraf', 'advert', 'advertentie', 'affected', 'afford', 'afgeschermd', 'afterward',
  'afwijkingen', 'afzonderlijke', 'anomalies', 'appearing', 'assess', 'asset', 'assign', 'attachments',
  'attempting', 'authority', 'bedoeling', 'behandel', 'beheerd', 'beheerdersaccounts', 'behouden', 'bescherm',
  'besmet', 'bestaande', 'beveilig', 'beveiligingsactiviteit', 'beveiligingswaarschuwing', 'bewerken', 'bewerkt',
  'bewijsmateriaal', 'bewuste', 'bezit', 'beëindig', 'bijlagen', 'caused', 'claiming', 'compromised',
  'consequences', 'corrigeer', 'credentials', 'dagelijks', 'deliberate', 'deserves', 'determines', 'diagnose',
  'disappears', 'doorbreken', 'duration', 'editing', 'elevated', 'entering', 'establish', 'established',
  'evalueer', 'eventuele', 'fixes', 'fluent', 'forwarding', 'foutloze', 'gehandeld', 'gekoppeld', 'getroffen',
  'gevaar', 'gevoelige', 'gevolgen', 'gezochte', 'guides', 'handelingen', 'helpdesk', 'hergebruik',
  'herinstalleren', 'herleidbaar', 'high-impact', 'hoofdwachtwoord', 'identifies', 'inbox', 'includes',
  'independence', 'indringer', 'ingetrokken', 'ingrijpen', 'inlogcodes', 'inlogde', 'insecure', 'inspect',
  'intent', 'intervene', 'investigate', 'invitations', 'kopieën', 'leestoegang', 'lezers', 'locatie', 'location',
  'locations', 'magnify', 'mail', 'mailapp', 'managed', 'meldknop', 'meldproces', 'misleading', 'misleidend',
  'mistakenly', 'mocht', 'namenlijst', 'ná', 'obtain', 'occurred', 'onafhankelijk', 'onafhankelijkheid',
  'onbetrouwbare', 'onderbreek', 'onderzoeken', 'ongewenste', 'ontbrak', 'ontfutselen', 'onveilige', 'openbare',
  'openblijft', 'opvallende', 'periodically', 'periodiek', 'plaatsvond', 'possession', 'poster', 'potentially',
  'presenteert', 'promptly', 'prove', 'purchase', 'readers', 'reasons', 'recent', 'recentere', 'records',
  'redenen', 'rehearse', 'reinstalling', 'reservebewijs', 'retention', 'reused', 'revoke', 'revoking', 'richt',
  'risk', 'rooster', 'schade', 'scheid', 'scheiding', 'schoolapparaat', 'scope', 'separation', 'shortens',
  'spreading', 'suspect', 'telefoonnummer', 'timetable', 'toegangsregel', 'toegankelijk', 'toestel', 'traceable',
  'treat', 'tweemaal', 'uitnodigingen', 'unauthorised', 'unlocked', 'unsafe', 'untrustworthy', 'unwanted',
  'urgency', 'variaties', 'variations', 'vastgelegd', 'verdient', 'verdwijnt', 'vergissing', 'vergroten',
  'verifieer', 'verifies', 'verkeer', 'verkort', 'verkorten', 'vermoedt', 'versies', 'versleutelde', 'verspreiden',
  'vertrekpunt', 'vertrouwd', 'voorkeur', 'vormgeving', 'waarschuwen', 'weaknesses', 'wegnemen', 'werkaccount',
  'werkapparaat', 'werkelijk', 'werkte', 'wijzigingsrechten', 'wiping',
  /* AI onder de motorkap, fase 3. */
  'zuiverheid', 'actie', 'afweging', 'belooft', 'benutten', 'beperk', 'bladeren', 'coarse', 'depth', 'diepte', 'eindigen', 'exploiting', 'grof', 'imitate', 'impurity', 'purity', 'kommagetal', 'kwaliteit', 'leertempo', 'map', 'meng', 'nadoen', 'nodes', 'oefenplaatjes', 'oefentokens', 'predicted', 'predicting', 'predicts', 'preferences', 'proces', 'prune', 'pure', 'removing', 'sigmoïde', 'snoei', 'splitsing', 'stemming', 'stijlen', 'styles', 'tabellen', 'tables', 'toetsset', 'trade-off', 'tree', 'max', 'summed', 'uitschietertje', 'verlies', 'verwachtte', 'voorkeuren', 'voorspelde', 'voorspelt', 'voorwaartse', 'widely', 'gradiënten', 'neighbours', 'forest', 'σ',
  'index',
  'aangrenzende', 'account', 'accumulate', 'accurate', 'achtergrond', 'achtige', 'acties', 'actions', 'actuele', 'adjacent',
  'adresinvoer', 'afbeelding', 'afgehandeld', 'afhangt', 'aflegt', 'afsluit', 'aftrekking', 'afvangen', 'afwijking', 'alias',
  'ambient', 'animatie', 'arbiter', 'assigning', 'avoid', 'avoids', 'background', 'barely', 'basis', 'basissen', 'batterijspanning',
  'begrensde', 'begrenzen', 'behuizingen', 'belangrijk', 'belangrijke', 'belast', 'beperkt', 'bereik', 'besturings', 'bevriest',
  'bitpositie', 'blijf', 'bomen', 'bounded', 'bovendien', 'branches', 'breiden', 'bypass', 'bypassed', 'bypasses', 'bypassing',
  'bytes', 'centraal', 'characteristics', 'chatter', 'chiptemperatuur', 'circa', 'classic', 'clocking', 'closest', 'codeert',
  'coderen', 'collectorstroom', 'combineren', 'comparison', 'componenten', 'conditionele', 'conducting', 'consider', 'contents',
  'controleert', 'conversie', 'conversion', 'corrigeert', 'couple', 'cross-coupled', 'cycli', 'daalt', 'daaraan', 'daarnaast',
  'deadlines', 'deeltal', 'default', 'delayed', 'delen', 'deler', 'delers', 'desgewenst', 'designs', 'detecteert', 'detector',
  'deviation', 'dichtdrukt', 'dichtst', 'dimensioneren', 'diodegedrag', 'disables', 'discrete', 'distribution', 'dividend',
  'divisor', 'dn', 'doorgaans', 'doseren', 'dosing', 'doven', 'draaisnelheid', 'drempelregeling', 'drempelwaarde', 'drijft',
  'dwingt', 'eigenschap', 'eindtoestand', 'element', 'encodes', 'encoding', 'entry', 'essentially', 'exceed', 'exceeds', 'executes',
  'execution', 'expliciete', 'explicit', 'expose', 'expression', 'external', 'externe', 'fast', 'fed', 'feite', 'filteren',
  'flinke', 'footprint', 'forbidden', 'forceert', 'forces', 'foutbronnen', 'freezes', 'functie', 'functies', 'function',
  'functions', 'gebarenherkenning', 'gebeurtenissen', 'geheel', 'geheugenvariabelen', 'gekoppelde', 'gelatchte', 'geldt',
  'geleidende', 'gelijktijdig', 'geschakeld', 'gescheiden', 'gesture', 'gevoeligst', 'gevolgd', 'gladde', 'global', 'globale',
  'handled', 'handmatige', 'hardware-vermenigvuldiger', 'herhalingen', 'herkend', 'herstelt', 'hoekfout', 'hoekfouten',
  'hoekpennen', 'hooguit', 'horizontaal', 'horizontally', 'hovers', 'human', 'idiomatic', 'idiomatischer', 'images', 'impliciet',
  'implicit', 'impractical', 'inclusive', 'incrementeert', 'incrementing', 'increments', 'indexed', 'indexeren', 'indicator',
  'infrared', 'infrarood', 'ingangs', 'inhoud', 'instructiebits', 'integratie', 'integration', 'intern', 'interval', 'invalid',
  'inverses', 'inverteert', 'jump-instructie', 'kabelbreuk', 'kamertemperatuur', 'kans', 'keypad', 'klassieke', 'klokingangen',
  'klokpuls', 'klokpulsen', 'klokt', 'kolomsom', 'kortgesloten', 'kortsluit', 'kosten', 'krachtiger', 'kruisgekoppelde',
  'kruislings', 'laadingang', 'lag', 'latched', 'latere', 'leesactie', 'lend', 'lichtafhankelijke', 'lijnvolgen', 'limiting',
  'linear', 'load', 'logisch', 'lokaal', 'lokale', 'lookup', 'lopend', 'lusteller', 'maximaal', 'maximum', 'measurements',
  'mechanical', 'mechanische', 'meetcyclus', 'meetfrequentie', 'meetpauze', 'meetpunten', 'memorise', 'microseconden',
  'microseconds', 'middel', 'min-rails', 'minimaal', 'minimal', 'minimale', 'minimaliseer', 'minimise', 'minpool', 'mode-lijn',
  'mode-lijnen', 'modes', 'modus', 'motorkarakteristiek', 'multiplier', 'n-traps', 'nature', 'nauwelijks', 'nauwkeurig',
  'nauwkeurige', 'navigatie', 'navigation', 'netstructuur', 'netter', 'niveau', 'nut', 'occurs', 'omgeving', 'omheen', 'onbepaald',
  'onderscheiden', 'ongecorrigeerd', 'ongeldige', 'onpraktisch', 'ontlaadt', 'ontlading', 'onwaar', 'ophogen', 'oplossing',
  'opstapelen', 'optellingen', 'optelslagen', 'optionally', 'opzoektabel', 'overbrugt', 'overgeslagen', 'overshoots', 'overweeg',
  'overzicht', 'packages', 'parallel-load', 'parallelle', 'passief', 'passieve', 'passive', 'pauzeert', 'peaks', 'pendelt',
  'pennenparen', 'pieken', 'planning', 'pluspool', 'pompen', 'positie', 'positiefout', 'positieve', 'powerful', 'precedence',
  'precisely', 'prioriteit', 'prioriteiten', 'prioriteitsarbiter', 'priorities', 'prioritised', 'proposes', 'pulsgewijs', 'qn',
  'quad', 'quotient', 'quotiënt', 'rails', 'raw', 'reactief', 'reactieve', 'reactive', 'reageer', 'rechterhandregel', 'recognised',
  'recognition', 'reflectance', 'reflectiesensoren', 'reflects', 'regelmodus', 'relaismodule', 'relates', 'reliably', 'removes',
  'remweg', 'renders', 'rendert', 'replacing', 'requesting', 'resetten', 'resistieve', 'resistive', 'respect', 'restores',
  'robotica', 'robotics', 'robust', 'robuust', 'rol', 'role', 'ruwe', 'scalable', 'scaled-down', 'schaalbaar', 'schaalt',
  'schudbeweging', 'schudgebaar', 'script', 'select', 'sensitive', 'sensorwaarden', 'seriegeschakelde', 'serieketen', 'shorting',
  'sizeable', 'sizing', 'skipped', 'sla', 'sleep-aanroepen', 'slip', 'slippery', 'sloten', 'smoothly', 'soepeler', 'softwarematige',
  'stabiele', 'standaard', 'statements', 'stijl', 'stopafstand', 'stopconditie', 'stuurlijn', 'style', 'symbolen', 'symbols',
  'synchroniseert', 'synchronises', 'systeemklok', 't-flipflopgedrag', 't-functie', 'tactiele', 'tactile', 'takken', 'terminal',
  'teruggekoppeld', 'tijdgestuurde', 'tijdstempel', 'timestamp', 'tn', 'toegangstransistors', 'toekennen', 'toestaan', 'tone',
  'trees', 'tussenresultaat', 'tussentijd', 'uitdrukking', 'uitgelezen', 'uitlenen', 'uitschakelen', 'uitslagen', 'uitvoermodel',
  'uncorrected', 'undefined', 'uniform', 'uniforme', 'varieert', 'vat', 'vb', 'veiligheidslogica', 'veiligheidsregel', 'verband',
  'verboden', 'verdeling', 'vergelijking', 'vergrendelde', 'verkleinde', 'vermenigvuldiger', 'vermijd', 'verschuift', 'versnelt',
  'vertraagd', 'vervanging', 'verzoeken', 'vloeiend', 'vloeit', 'voed', 'voetafdruk', 'volledig', 'volstaat', 'voorganger',
  'voorkomen', 'voorrangsterm', 'vormt', 'vraagteken', 'wachttijd', 'ware', 'warms', 'weerkaatst', 'weggeschoven', 'weghaalt',
  'afbouwen', 'analyse', 'approximation', 'benaderen', 'benaderingsstelling', 'berglandschap', 'bewerkingen', 'blijkt', 'classes', 'computation', 'dalletjes', 'daarover', 'decrease', 'dips', 'embarrassingly', 'error', 'gebruikelijke', 'getraind', 'grootte', 'klassen', 'krimpt', 'kromme', 'kwadraten', 'landscape', 'landschap', 'lineaire', 'maal', 'men', 'method', 'methode', 'methoden', 'methods', 'minimum', 'niet-lineaire', 'operations', 'optimalisatie', 'optimisation', 'opwarmen', 'overall', 'pass', 'praktijk', 'punishes', 'reasonable', 'redelijke', 'rekeneenheden', 'saddles', 'schedule', 'squared', 'squaring', 'straft', 'theorem', 'trained', 'trainingsstap', 'trapfunctie', 'typical', 'varianten', 'variants', 'voorspelling', 'vuistregel', 'zadels',
  'arises', 'begrensd', 'beloont', 'berekeningen', 'beroemd', 'breedte', 'cite', 'citeren', 'computations', 'concatenated', 'connection', 'correct', 'decoding', 'dimensies', 'dimensions', 'documenten', 'documents', 'dull', 'geleerde', 'generation', 'geometry', 'gewogen', 'herhalende', 'herkenbaars', 'kapt', 'knowledge', 'leidt', 'limited', 'meegroeit', 'meetkunde', 'ongehinderd', 'picking', 'plattere', 'probability', 'recognisable', 'reduce', 'repetitive', 'research', 'rewards', 'saaie', 'samengevoegd', 'similarity', 'summarise', 'tidy', 'toegang', 'unhindered', 'verminderen', 'waarheid', 'waarschijnlijke', 'waarschijnlijkheid', 'weighted', 'woordparenmodel',
  'weglopen', 'wheelbase', 'wielafstand', 'wifichip', 'zelfbouwcomputers', 'zigzags', 'zigzagt',
];

/**
 * Namen en typenummers: merken, winkels, onderdelen uit de catalogus, voorbeeldcodes en namen op knoppen.
 * Die leggen niets uit en hoeven dus geen begrip te zijn.
 */
export const NAMEN: string[] = [
  'AA', 'AAA', 'AMD', 'Intel', 'BOOT', 'BOOTSEL', 'ESAPE', 'BV', 'MIT', 'SLO', 'GitHub', 'DigiKey', 'TME', 'macOS', 'JavaScript',
  'DevKit', 'DevKitM', 'GL5528', 'CD4511', 'N3904', 'TO', 'HD44780', 'AO3400', 'BC547', 'SG90', 'LCD1602', 'Thonny',
  'ABCD', 'EFGH', 'JKLM', 'NPQR', 'HOI', 'SOS', 'CarryIn', 'CarryOut', 'DisplayPort', 'HyperText',
  /* Formules van poorten met ingangen A, B en C (AB + BC + AC), en een hexadecimaal getal. */
  'AB', 'AC', 'BC', 'FF',
  /* Namen bij AI: een leermethode en de makers van terugrekenen. */
  'Adam', 'Hinton', 'Pythagoras', 'Williams', 'Rumelhart', 'Vaswani', 'ChatGPT', 'GPT',
];
