/* ═══════════════════════════════════════════════════════════════
   PixelMatch — app.js
   Ghicește Fotbalistul · UPT Vibe Programming Project
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── 1. BAZA DE DATE: 100+ fotbaliști ───────────────────────── */
const ALL_PLAYERS = [
  { name: "lionel messi", hint: "Argentinian, atacant, a jucat la FC Barcelona și PSG. A câștigat de 8 ori Balonul de Aur și Cupa Mondială în 2022." },
  { name: "cristiano ronaldo", hint: "Portughez, atacant, a jucat la Manchester United, Real Madrid, Juventus și Al Nassr. A câștigat de 5 ori Balonul de Aur." },
  { name: "kylian mbappe", hint: "Francez, atacant, a câștigat Cupa Mondială în 2018 cu Franța. A jucat la Monaco, PSG și Real Madrid." },
  { name: "erling haaland", hint: "Norvegian, atacant de mare forță fizică, a jucat la Borussia Dortmund și Manchester City. Este cunoscut pentru rata excepțională de goluri." },
  { name: "neymar jr", hint: "Brazilian, atacant, a jucat la Santos, Barcelona și PSG. Este cunoscut pentru driblinguri spectaculoase și a câștigat Champions League în 2015." },
  { name: "karim benzema", hint: "Francez, atacant, a petrecut majoritatea carierei la Real Madrid. A câștigat Balonul de Aur în 2022 și multiple titluri în Champions League." },
  { name: "zinedine zidane", hint: "Francez de origine algeriană, mijlocaș creativ, a câștigat Cupa Mondială 1998 și Euro 2000. A jucat la Juventus și Real Madrid." },
  { name: "gheorghe hagi", hint: "Român, mijlocaș ofensiv, supranumit 'Maradona Carpaților'. A jucat la Steaua București, Real Madrid, Barcelona și Galatasaray." },
  { name: "ronaldinho", hint: "Brazilian, mijlocaș ofensiv spectaculos, a câștigat Balonul de Aur în 2005. A jucat la Barcelona unde a impresionat prin driblinguri unice." },
  { name: "pele", hint: "Brazilian, atacant, considerat de mulți cel mai bun fotbalist din toate timpurile. A câștigat de 3 ori Cupa Mondială (1958, 1962, 1970)." },
  { name: "diego maradona", hint: "Argentinian, mijlocaș ofensiv legendar, a câștigat Cupa Mondială în 1986. Celebru pentru 'Mâna lui Dumnezeu' și golul secolului." },
  { name: "andres iniesta", hint: "Spaniol, mijlocaș central, a marcat golul decisiv în finala Cupei Mondiale 2010. A jucat aproape întreaga carieră la FC Barcelona." },
  { name: "xavi hernandez", hint: "Spaniol, mijlocaș central, a câștigat de 2 ori Cupa Mondială și de 2 ori Euro cu Spania. A jucat la Barcelona și Al Sadd. Ulterior a devenit antrenor." },
  { name: "zlatan ibrahimovic", hint: "Suedez, atacant carismatic, a jucat la Ajax, Juventus, Inter, Barcelona, Milan, PSG, Manchester United și LA Galaxy. Cunoscut pentru goluri acrobatice." },
  { name: "luka modric", hint: "Croat, mijlocaș central elegant, câștigătorul Balonului de Aur în 2018. A jucat la Dinamo Zagreb, Tottenham și Real Madrid." },
  { name: "mohamed salah", hint: "Egiptean, extremă dreaptă, joacă la Liverpool. A câștigat Premier League, Champions League și multiple trofee cu clubul englez." },
  { name: "harry kane", hint: "Englez, atacant centru, fost căpitan al lui Tottenham Hotspur, transferat la Bayern München. Este golgheterul all-time al echipei naționale a Angliei." },
  { name: "robert lewandowski", hint: "Polonez, atacant prolific, a jucat la Borussia Dortmund, Bayern München și FC Barcelona. A înscris 41 de goluri într-un singur sezon de Bundesliga." },
  { name: "kevin de bruyne", hint: "Belgian, mijlocaș ofensiv considerat cel mai bun din lume pe poziția sa. Joacă la Manchester City și este cunoscut pentru pasele decisive." },
  { name: "virgil van dijk", hint: "Olandez, fundaș central dominant, joacă la Liverpool. A fost finalist pentru Balonul de Aur în 2019 și este căpitanul echipei naționale a Olandei." },
  { name: "thibaut courtois", hint: "Belgian, portar de înaltă clasă, joacă la Real Madrid. A câștigat Champions League și a fost ales cel mai bun portar al lumii de mai multe ori." },
  { name: "sadio mane", hint: "Senegalez, extremă stângă, a câștigat Cupa Africii pe Națiuni cu Senegal în 2022. A jucat la Liverpool și Bayern München." },
  { name: "raheem sterling", hint: "Englez, extremă, a jucat la Liverpool, Manchester City și Chelsea. Este rapid și are un stil de joc dinamic." },
  { name: "antoine griezmann", hint: "Francez, atacant polivalent, a câștigat Cupa Mondială în 2018. A jucat la Atletico Madrid și Barcelona." },
  { name: "paul pogba", hint: "Francez de origine guineean, mijlocaș puternic și tehnic, a câștigat Cupa Mondială în 2018. A jucat la Juventus și Manchester United." },
  { name: "sergio ramos", hint: "Spaniol, fundaș central lider, a câștigat 4 titluri în Champions League cu Real Madrid și 2 Cupe Mondiale cu Spania." },
  { name: "thiago silva", hint: "Brazilian, fundaș central elegant și curajos, a jucat la Milan, PSG și Chelsea. Căpitanul legendar al naționalei Braziliei." },
  { name: "manuel neuer", hint: "German, portar revoluționar cu stil de 'portar-libero', a câștigat Cupa Mondială în 2014 cu Germania și multiple titluri cu Bayern München." },
  { name: "gianluigi buffon", hint: "Italian, portar legendar, a câștigat Cupa Mondială în 2006 cu Italia. A jucat aproape toată cariera la Juventus și a bătut recordul de meciuri internaționale." },
  { name: "ronaldo nazario", hint: "Brazilian, atacant fenomenal, supranumit 'Il Fenomeno', a câștigat Cupa Mondială în 1994 și 2002. A jucat la Inter, Real Madrid și Barcelona." },
  { name: "rivaldo", hint: "Brazilian, mijlocaș ofensiv, câștigătorul Balonului de Aur în 1999. A jucat la Barcelona și a câștigat Cupa Mondială în 2002." },
  { name: "roberto carlos", hint: "Brazilian, fundaș stânga celebru pentru șuturile fulminante cu efect. A câștigat Cupa Mondială în 2002 și 4 Champions League cu Real Madrid." },
  { name: "cafu", hint: "Brazilian, fundaș dreapta, a câștigat de 2 ori Cupa Mondială (1994, 2002). A jucat la Roma și Milan, fiind consideratul cel mai bun fundaș dreapta din istorie." },
  { name: "thierry henry", hint: "Francez, atacant elegant și eficient, a câștigat Cupa Mondială în 1998. A jucat la Arsenal, Barcelona și New York Red Bulls." },
  { name: "patrick vieira", hint: "Francez, mijlocaș puternic, a câștigat Cupa Mondială în 1998. A dominat mijlocul terenului la Arsenal sub comanda lui Arsène Wenger." },
  { name: "david beckham", hint: "Englez, mijlocaș dreapta celebru pentru centrări și lovituri libere. A jucat la Manchester United, Real Madrid, AC Milan, LA Galaxy și PSG." },
  { name: "michael owen", hint: "Englez, atacant rapid, câștigătorul Balonului de Aur în 2001. A jucat la Liverpool, Real Madrid și Newcastle." },
  { name: "ryan giggs", hint: "Galez, extremă stângă legendară, a jucat întreaga carieră la Manchester United. Deține recordul de meciuri și titluri câștigate în Premier League." },
  { name: "frank lampard", hint: "Englez, mijlocaș central cu un număr remarcabil de goluri, a jucat la Chelsea și Manchester City. A câștigat multiple trofee cu Chelsea." },
  { name: "steven gerrard", hint: "Englez, mijlocaș complet și lider carismatic, și-a petrecut cea mai mare parte a carierei la Liverpool. A câștigat Champions League în 2005 într-un mod dramatic." },
  { name: "luis figo", hint: "Portughez, extremă dreaptă tehnică, câștigătorul Balonului de Aur în 2000. A jucat la Sporting, Barcelona și Real Madrid într-un transfer controversat." },
  { name: "samuel etoo", hint: "Camerunez, atacant eficient, a câștigat Champions League de 3 ori cu două echipe diferite: Barcelona (2006, 2009) și Inter (2010)." },
  { name: "didier drogba", hint: "Ivorian, atacant puternic și decisiv, a câștigat Champions League cu Chelsea în 2012, marcând golul de egalare în ultimul minut al finalei." },
  { name: "wayne rooney", hint: "Englez, atacant complet, golgheterul all-time al lui Manchester United și al echipei naționale a Angliei. A cucerit multiple titluri cu United." },
  { name: "andrea pirlo", hint: "Italian, regizor de joc cu o calitate tehnică excepțională, a câștigat Cupa Mondială în 2006. A jucat la Milan, Juventus și New York City FC." },
  { name: "gennaro gattuso", hint: "Italian, mijlocaș defensiv combativ și determinat, partenerul de mijloc al lui Pirlo la Milan. A câștigat Cupa Mondială în 2006." },
  { name: "xabi alonso", hint: "Spaniol, mijlocaș defensiv cu pase lungi precise, a câștigat Cupa Mondială în 2010. A jucat la Liverpool, Real Madrid și Bayern München." },
  { name: "cesc fabregas", hint: "Spaniol, mijlocaș ofensiv cu viziune excelentă, a câștigat Cupa Mondială în 2010. A jucat la Arsenal, Barcelona și Chelsea." },
  { name: "fernando torres", hint: "Spaniol, atacant de mare viteză, a câștigat Euro 2008, Cupa Mondială 2010 și Euro 2012. A jucat la Atletico Madrid, Liverpool și Chelsea." },
  { name: "david villa", hint: "Spaniol, atacant prolific, golgheterul all-time al echipei naționale spaniole. A câștigat Cupa Mondială în 2010 și a jucat la Valencia, Barcelona și Atletico." },
  { name: "iker casillas", hint: "Spaniol, portar legendar, 'Sfântul Iker', a câștigat 2 titluri europene și Cupa Mondială cu Spania, plus Champions League cu Real Madrid." },
  { name: "carles puyol", hint: "Spaniol, fundaș central, liderul defensiv al Barcelonei și Spaniei în era de aur. A câștigat Cupa Mondială în 2010 și multiple titluri cu Barça." },
  { name: "petr cech", hint: "Ceh, portar reputat pentru reflexe excepționale, a jucat la Chelsea și Arsenal. Deține recordul de clean sheet-uri în Premier League." },
  { name: "john terry", hint: "Englez, fundaș central dominant și lider defensiv, și-a petrecut cariera la Chelsea. A câștigat multiple titluri în Premier League și Champions League." },
  { name: "ashley cole", hint: "Englez, fundaș stânga considerat cel mai bun din lume pe poziția sa timp de un deceniu., A jucat la Arsenal și Chelsea." },
  { name: "claude makelele", hint: "Francez, mijlocaș defensiv, a dat numele unei noi poziții pe teren. A câștigat Cupa Mondială în 1998 și a jucat la Real Madrid și Chelsea." },
  { name: "nicolas anelka", hint: "Francez, atacant talentat dar controversat, a jucat la Arsenal, Real Madrid, PSG, Manchester City, Bolton și Chelsea." },
  { name: "marc-andre ter stegen", hint: "German, portar cu piciorul tehnic, joacă la FC Barcelona. Este portarul titular al echipei naționale a Germaniei." },
  { name: "jan oblak", hint: "Sloven, portar cu reflexe extraordinare, joacă la Atletico Madrid. A câștigat multiple trofee în Spania și este evaluat printre cei mai buni portari ai lumii." },
  { name: "jerome boateng", hint: "German, fundaș central robust, a câștigat Cupa Mondială în 2014. A jucat la Bayern München o lungă perioadă de timp." },
  { name: "mats hummels", hint: "German, fundaș central cu calități de construire a jocului, a câștigat Cupa Mondială în 2014. A jucat la Borussia Dortmund și Bayern München." },
  { name: "thomas muller", hint: "German, atacant cu o inteligență tactică rară, specializat în 'Raumdeuter'. A câștigat Cupa Mondială în 2014 și mai multe Bundesliga cu Bayern München." },
  { name: "mario gotze", hint: "German, mijlocaș ofensiv, a marcat golul decisiv din prelungiri în finala Cupei Mondiale 2014 împotriva Argentinei." },
  { name: "bastian schweinsteiger", hint: "German, mijlocaș puternic și lider, a câștigat Cupa Mondială în 2014. A jucat la Bayern München și Manchester United." },
  { name: "mesut ozil", hint: "German de origine turcă, mijlocaș ofensiv cu viziune excepțională, a câștigat Cupa Mondială în 2014. A jucat la Real Madrid și Arsenal." },
  { name: "mario balotelli", hint: "Italian, atacant talentat și controversat, a jucat la Inter, Manchester City, AC Milan și Liverpool. Cunoscut pentru personalitate imprevizibilă." },
  { name: "eden hazard", hint: "Belgian, extremă stângă talentată, a jucat la Lille, Chelsea și Real Madrid. A condus echipa națională a Belgiei către locul 3 mondial în 2018." },
  { name: "jan vertonghen", hint: "Belgian, fundaș central elegant, a jucat la Ajax, Tottenham și Benfica. Unul dintre jucătorii de bază ai Belgiei în generația de aur." },
  { name: "romelu lukaku", hint: "Belgian, atacant puternic, a jucat la Everton, Manchester United, Inter și Chelsea. A câștigat titlul Serie A cu Inter în 2021." },
  { name: "dries mertens", hint: "Belgian, atacant tehnic, golgheterul all-time al lui Napoli. Este cunoscut pentru goluri de o calitate tehnic remarcabilă." },
  { name: "toni kroos", hint: "German, mijlocaș central cu pase impecabile, a câștigat Cupa Mondială în 2014. A jucat la Bayern München și Real Madrid, câștigând 5 Champions League." },
  { name: "james rodriguez", hint: "Columbian, mijlocaș ofensiv, golgheterul Cupei Mondiale 2014. A jucat la Monaco, Real Madrid, Bayern München și Everton." },
  { name: "radamel falcao", hint: "Columbian, atacant complet supranumit 'El Tigre', a jucat la River Plate, Porto, Atletico Madrid, Monaco și Manchester United." },
  { name: "carlos valderrama", hint: "Columbian, mijlocaș creativ cu frizura afro emblematică, a condus Columbia la 3 Cupe Mondiale consecutive și este considerată legenda absolută a fotbalului columbian." },
  { name: "jordi alba", hint: "Spaniol, fundaș stânga ofensiv, a câștigat Euro 2012 cu Spania și multiple titluri cu FC Barcelona." },
  { name: "dani alves", hint: "Brazilian, fundaș dreapta cu cele mai multe trofee din istoria fotbalului. A jucat la Sevilla, Barcelona, Juventus și PSG." },
  { name: "marcelo", hint: "Brazilian, fundaș stânga ofensiv, considerat cel mai bun pe poziția sa în ultimul deceniu. A câștigat 4 Champions League cu Real Madrid." },
  { name: "pepe", hint: "Portughez de origine braziliană, fundaș central dur și agresiv, a câștigat multiple trofee cu Real Madrid. A jucat alături de Cristiano Ronaldo la națională." },
  { name: "gareth bale", hint: "Galez, extremă cu viteză extraordinară, a câștigat 5 Champions League cu Real Madrid. Cunoscut pentru golurile în finale și pentru voleu." },
  { name: "philippe coutinho", hint: "Brazilian, mijlocaș ofensiv cu lovituri libere spectaculoase, a jucat la Liverpool și Barcelona. A câștigat Champions League cu Bayern München ca împrumut." },
  { name: "roberto firmino", hint: "Brazilian, atacant cu muncă intensă fără minge, element cheie în tripla lui Liverpool în 2019. Joacă în prezent în Arabia Saudită." },
  { name: "alisson becker", hint: "Brazilian, portar cu reflexe impecabile, joacă la Liverpool. A câștigat Champions League în 2019 și Premier League în 2020." },
  { name: "ederson", hint: "Brazilian, portar cu un picior extraordinar, joacă la Manchester City. A câștigat multiple titluri în Premier League cu Guardiola." },
  { name: "bernardo silva", hint: "Portughez, mijlocaș ofensiv tehnic și harnic, joacă la Manchester City. A câștigat multiple trofee în Anglia și a participat la Euro 2016 câștigat de Portugalia." },
  { name: "joao cancelo", hint: "Portughez, fundaș lateral versatil care poate juca pe ambele flancuri, a jucat la Manchester City și Bayern München." },
  { name: "ruben dias", hint: "Portughez, fundaș central, ales jucătorul sezonului în Premier League în 2020-21 cu Manchester City. Considerat unul din cei mai buni fundași ai generației." },
  { name: "bukayo saka", hint: "Englez, extremă de mare talent, joacă la Arsenal. A jucat finala Euro 2020 cu Anglia și este privit ca viitorul fotbalului englez." },
  { name: "jude bellingham", hint: "Englez, mijlocaș complet, a jucat la Birmingham, Borussia Dortmund și Real Madrid. Unul dintre cei mai valoroși jucători tineri din lume." },
  { name: "pedri", hint: "Spaniol de la Gran Canaria, mijlocaș creativ, joacă la Barcelona. A câștigat Euro 2024 cu Spania și este văzut ca succesorul lui Iniesta și Xavi." },
  { name: "gavi", hint: "Spaniol, mijlocaș energic cu tehnică rafinată, joacă la FC Barcelona. A câștigat Balonul de Aur pentru jucători sub 21 de ani și Euro 2024." },
  { name: "vinicius junior", hint: "Brazilian, extremă stângă rapidă și creativă, joacă la Real Madrid. A câștigat Champions League în 2022 și 2024 și a câștigat Balonul de Aur în 2024." },
  { name: "rodrygo", hint: "Brazilian, atacant versatil, joacă la Real Madrid. A marcat goluri decisive în Champions League, inclusiv o dublă de senzație împotriva lui Manchester City." },
  { name: "eder militao", hint: "Brazilian, fundaș central solid, joacă la Real Madrid. A câștigat Champions League și este titular la naționala Braziliei." },
  { name: "raphinha", hint: "Brazilian, extremă dreaptă creativă, a jucat la Leeds și joacă în prezent la FC Barcelona. A ajuns în finala Copa America 2024 cu Brazilia." },
  { name: "lamine yamal", hint: "Spaniol de origine echato-guineano-marocană, extremă dreaptă prodigy, joacă la FC Barcelona. A câștigat Euro 2024 la doar 17 ani." },
  { name: "nico williams", hint: "Spaniol de origine ghanezo, extremă stângă explozivă, joacă la Athletic Bilbao. A câștigat Euro 2024 cu Spania alături de Lamine Yamal." },
  { name: "florian wirtz", hint: "German, mijlocaș ofensiv cu talent remarcabil, joacă la Bayer Leverkusen. A câștigat Bundesliga neînvins în sezonul 2023-24." },
  { name: "jamal musiala", hint: "German cu origine nigeriană, mijlocaș ofensiv tehnic, joacă la Bayern München. Este privit ca succesorul lui Ozil și unul dintre cei mai valoroși jucători tineri europeni." },
  { name: "kingsley coman", hint: "Francez, extremă cu viteză, joacă la Bayern München. A marcat golul decisiv în finala Champions League 2020." },
  { name: "ferran torres", hint: "Spaniol, atacant polivalent, a jucat la Valencia, Manchester City și FC Barcelona. Câștigător al Euro 2024 cu Spania." },
  { name: "ansu fati", hint: "Spaniol cu origine guineano-bissauiană, extremă de mare talent, joacă la FC Barcelona. Cel mai tânăr marcator din istoria Barcelonei și a echipei naționale spaniole." },
  { name: "marco reus", hint: "German, mijlocaș ofensiv elegant și fidel, și-a petrecut cea mai mare parte a carierei la Borussia Dortmund. Cunoscut pentru loialitate față de club." },
  { name: "marco verratti", hint: "Italian, mijlocaș central cu control excepțional al mingii, a jucat mulți ani la PSG. Câștigător al Euro 2020 cu Italia." },
  { name: "lorenzo insigne", hint: "Italian, extremă mică și tehnică, joacă la Toronto FC. A câștigat Euro 2020 cu Italia și a fost căpitanul lui Napoli." },
  { name: "ciro immobile", hint: "Italian, atacant prolific, a câștigat titlul de golgheter al Serie A de mai multe ori cu Lazio. A câștigat Euro 2020 cu Italia." },
  { name: "giorgio chiellini", hint: "Italian, fundaș central legendar, a jucat toată cariera la Juventus. Cunoscut pentru dueluri decisive și loialitate." },
  { name: "leonardo bonucci", hint: "Italian, fundaș central cu construire elegantă a jocului, a jucat la Juventus și Milan. A câștigat Euro 2020 cu Italia." },
  { name: "federico chiesa", hint: "Italian, extremă rapidă și directă, a jucat la Fiorentina și Juventus. A câștigat Euro 2020 cu Italia marcând în semifinale." },
  { name: "lautaro martinez", hint: "Argentinian, atacant ofensiv și combativ, joacă la Inter Milano. A câștigat Cupa Mondială în 2022 cu Argentina și Serie A cu Inter." },
  { name: "julian alvarez", hint: "Argentinian, atacant complet, joacă la Atletico Madrid. A câștigat Cupa Mondială în 2022 cu Argentina marcând 4 goluri în turneu." },
  { name: "wout weghorst", hint: "Olandez, atacant înalt, a jucat la Wolfsburg, Burnley și Manchester United. Cunoscut pentru golul marcat în prelungirile sfertului de finală din Cupa Mondială 2022." },
  { name: "frenkie de jong", hint: "Olandez, mijlocaș central elegant cu tranziții superioare, a jucat la Ajax și FC Barcelona. Mijlocaș de bază al naționalei olandeze." },
  { name: "matthijs de ligt", hint: "Olandez, fundaș central robust, a jucat la Ajax, Juventus și Bayern München. A condus Ajax la semifinalele Champions League 2018-19 la doar 19 ani." },
  { name: "dusan vlahovic", hint: "Sârb, atacant puternic cu șut de tun, joacă la Juventus. Unul dintre cei mai valoroși atacanți tineri din Serie A." },
  { name: "ivan rakitic", hint: "Croat, mijlocaș central complet, a câștigat Champions League cu Barcelona în 2015 și a ajuns în finala Cupei Mondiale 2018 cu Croația." },
  { name: "mario mandzukic", hint: "Croat, atacant muncitor și de sacrificiu, a câștigat Bundesliga cu Bayern München și Seria A cu Juventus. A marcat în finala Cupei Mondiale 2018." },
  { name: "dejan lovren", hint: "Croat, fundaș central, a jucat la Liverpool și Zenit. A ajuns în finala Cupei Mondiale 2018 cu Croația." },
  { name: "edin dzeko", hint: "Boshniac, atacant puternic tehnic, a jucat la Wolfsburg, Manchester City, Roma, Juventus și Inter. Golgheterul all-time al Bosniei și Herțegovinei." },
  { name: "michy batshuayi", hint: "Belgian, atacant rapid, a jucat la Chelsea, Borussia Dortmund și Valencia. Cunoscut pentru goluri importante în meciuri de decizie." },
  { name: "oliver giroud", hint: "Francez, atacant de sacrificiu și eficient în fața porții, a câștigat Cupa Mondială în 2018. A jucat la Arsenal, Chelsea, Milan și LA Galaxy." },
  { name: "blaise matuidi", hint: "Francez, mijlocaș defensiv energic, a câștigat Cupa Mondială în 2018. A jucat la PSG și Juventus alături de Ronaldo." },
  { name: "raphael varane", hint: "Francez, fundaș central impecabil, a câștigat Champions League de 4 ori cu Real Madrid și Cupa Mondială în 2018. A jucat și la Manchester United." },
  { name: "n'golo kante", hint: "Francez, mijlocaș defensiv fenomenal, a câștigat Premier League de 2 ori în doi ani la două echipe diferite (Leicester, Chelsea) și Cupa Mondială în 2018." },
  { name: "riyad mahrez", hint: "Algerian, extremă dreaptă tehnică, a câștigat Premier League cu Leicester City în 2016 și cu Manchester City. A câștigat Cupa Africii pe Națiuni cu Algeria în 2019." },
  { name: "pierre-emerick aubameyang", hint: "Gabonez, atacant rapid și eficient, a jucat la Dortmund, Arsenal, Barcelona și Chelsea. Este golgheterul all-time al Gabonului." },
  { name: "achraf hakimi", hint: "Marocan, fundaș dreapta ofensiv, a jucat la Real Madrid, Dortmund, Inter și PSG. A dus Marocul în semifinalele Cupei Mondiale 2022." },
  { name: "hakim ziyech", hint: "Marocan, mijlocaș ofensiv tehnic, a jucat la Ajax și Chelsea. A dus Marocul în semifinalele Cupei Mondiale 2022." },
  { name: "yassine bounou", hint: "Marocan, portar cu reflexe excepționale, joacă la Al Hilal. A dus Marocul în semifinalele Cupei Mondiale 2022, apărând penalty-uri decisive." },
  { name: "heung-min son", hint: "Sud-coreean, extremă stângă rapidă și productivă, joacă la Tottenham Hotspur. A câștigat titlul de golgheter în Premier League în sezonul 2021-22." },
  { name: "hiroshi nakata", hint: "Japonez, mijlocaș elegant și versatil, a jucat în Serie A la Perugia, Roma și Parma. Cel mai faimos fotbalist japonez din generația anilor '90-2000." },
  { name: "sonny anderson", hint: "Brazilian naturalizat francez, atacant prolific, a jucat la Monaco, Barcelona și Lyon. A câștigat Ligue 1 de multiple ori cu Lyon." },
  { name: "romario", hint: "Brazilian, atacant mic și eficient, a câștigat Cupa Mondială în 1994. A jucat la Barcelona alături de Stoichkov și este renumit pentru golurile la limita ofsaidului." },
  { name: "hristo stoichkov", hint: "Bulgar, atacant agresiv și talentat, câștigătorul Balonului de Aur în 1994. A jucat la CSKA Sofia și FC Barcelona alături de Romário." },
  { name: "gheorghe popescu", hint: "Român, fundaș central și mijlocaș, a jucat la PSV Eindhoven, Barcelona, Galatasaray și Tottenham. A câștigat Champions League cu Galatasaray în 2000." },
  { name: "florin raducioiu", hint: "Român, atacant ofensiv, a jucat la Verona, AC Milan, Espanol și Brescia. A marcat la Cupa Mondială din 1994 în celebrul meci cu Argentina." },
  { name: "roberto baggio", hint: "Italian, fotbalist legendar supranumit 'Il Divin Codino', a câștigat Balonul de Aur în 1993. Cunoscut pentru gafă din finala Cupei Mondiale 1994." },
  { name: "gabriel batistuta", hint: "Argentinian, atacant prolific supranumit 'Batigol', a jucat la Fiorentina mulți ani devenind idol absolut. A câștigat Copa America cu Argentina." },
  { name: "hernan crespo", hint: "Argentinian, atacant tehnic și prolific, a jucat la Parma, Inter, AC Milan și Chelsea. Cunoscut pentru golul de 3-0 în finala Champions League 2005." }
];

/* ── 2. STATE ──────────────────────────────────────────────────── */
let gameRound    = [];   // 5 shuffled players
let currentIdx   = 0;
let roundScore   = 0;   // points this round
let totalScore   = 0;
let hintCount    = 0;
let guessUsed    = false;
let hintHistory  = [];
const MAX_HINTS  = 3;

const FLAG_BY_NATIONALITY = {
  argentinian: '🇦🇷',
  brazilian: '🇧🇷',
  french: '🇫🇷',
  francez: '🇫🇷',
  portughez: '🇵🇹',
  portuguese: '🇵🇹',
  romanian: '🇷🇴',
  român: '🇷🇴',
  englez: '🇬🇧',
  english: '🇬🇧',
  german: '🇩🇪',
  italian: '🇮🇹',
  spanish: '🇪🇸',
  spaniol: '🇪🇸',
  belgian: '🇧🇪',
  norwegian: '🇳🇴',
  norvegian: '🇳🇴',
  croat: '🇭🇷',
  egyptian: '🇪🇬',
  egiptean: '🇪🇬',
  swedish: '🇸🇪',
  suedez: '🇸🇪',
  olandez: '🇳🇱',
  dutch: '🇳🇱',
  algerian: '🇩🇿',
  senegalez: '🇸🇳',
  nigerian: '🇳🇬',
  turkish: '🇹🇷',
  turc: '🇹🇷',
  bosniac: '🇧🇦',
  serbian: '🇷🇸',
  sârb: '🇷🇸',
  bulgar: '🇧🇬',
  japanese: '🇯🇵',
  japonez: '🇯🇵',
  korean: '🇰🇷',
  sudcoreean: '🇰🇷',
  'sud-coreean': '🇰🇷',
  moroccan: '🇲🇦',
  marocan: '🇲🇦',
  gabonese: '🇬🇦',
  gabonez: '🇬🇦',
  sloven: '🇸🇮',
  czech: '🇨🇿',
  ceh: '🇨🇿',
  welsh: '🇬🇧',
  galez: '🇬🇧',
  columbian: '🇨🇴',
  ghanez: '🇬🇭',
  ghanezo: '🇬🇭',
  uruguayan: '🇺🇾',
  american: '🇺🇸'
};

/* ── 4. DOM REFS ──────────────────────────────────────────────── */
const playerImg      = document.getElementById('player-img');
let flagDisplay       = document.getElementById('flag-display');
const blurOverlay    = document.getElementById('blur-overlay');
const imageWrap      = document.getElementById('image-wrap');
const hintBox        = document.getElementById('hint-box');
const hintText       = document.getElementById('hint-text');
const guessInput     = document.getElementById('guess-input');
const btnGuess       = document.getElementById('btn-guess');
const btnHint        = document.getElementById('btn-hint');
const btnSkip        = document.getElementById('btn-skip');
const hintPenaltyEl  = document.getElementById('hint-penalty');
const btnRestart     = document.getElementById('btn-restart');
const btnStart       = document.getElementById('btn-start');
const feedbackEl     = document.getElementById('feedback');
const introBox       = document.getElementById('game-intro');
const gameCard       = document.getElementById('game-card');
const resultsCard    = document.getElementById('results-card');
const liveScore      = document.getElementById('live-score');
const currentRound   = document.getElementById('current-round');
const roundBadge     = document.getElementById('round-badge');
const progressFill   = document.getElementById('progress-fill');
const finalScoreDisp = document.getElementById('final-score-display');
const lbBody         = document.getElementById('lb-body');
const btnClearScores = document.getElementById('btn-clear-scores');

/* ── 5. FISHER-YATES SHUFFLE ──────────────────────────────────── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ── 6. WEB AUDIO API ─────────────────────────────────────────── */
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playSuccess() {
  try {
    const ctx  = getAudioCtx();
    const now  = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5-E5-G5-C6 arpeggio
    freqs.forEach((f, i) => {
      const osc   = ctx.createOscillator();
      const gain  = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.1);
      gain.gain.setValueAtTime(0, now + i * 0.1);
      gain.gain.linearRampToValueAtTime(0.18, now + i * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.3);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.35);
    });
  } catch (e) { /* audio not critical */ }
}

function playError() {
  try {
    const ctx  = getAudioCtx();
    const now  = ctx.currentTime;
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.3);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now);
    osc.stop(now + 0.4);
  } catch (e) { /* audio not critical */ }
}

/* ── 7. BLUR HELPERS ──────────────────────────────────────────── */
function setBlur(px) {
  playerImg.style.filter = `blur(${px}px)`;
}

function resetBlur() { setBlur(18); }

function getFlagEmoji(player) {
  const hintText = player.hint || '';
  const firstPart = hintText.split(',')[0].trim().toLowerCase();
  const normalized = firstPart.replace(/[^a-zăâîșț]/g, ' ').replace(/\s+/g, ' ').trim();

  for (const key of Object.keys(FLAG_BY_NATIONALITY)) {
    if (normalized.includes(key)) return FLAG_BY_NATIONALITY[key];
  }

  return '🌍';
}

function showMysteryState() {
  const player = gameRound[currentIdx];
  playerImg.classList.remove('is-revealed');
  playerImg.innerHTML = `
    <div id="flag-display" class="flag-display">${getFlagEmoji(player)}</div>
    <span class="player-placeholder-icon">⚽</span>
    <span class="player-placeholder-text">Jucătorul este ascuns</span>
  `;
  flagDisplay = document.getElementById('flag-display');
  resetBlur();
}

function revealAnswer(name) {
  playerImg.classList.add('is-revealed');
  playerImg.innerHTML = `
    <div id="flag-display" class="flag-display">🏁</div>
    <span class="player-placeholder-icon">🏅</span>
    <span class="player-placeholder-text">${formatName(name)}</span>
  `;
  flagDisplay = document.getElementById('flag-display');
  setBlur(0);
}

/* ── 8. PROGRESS BAR ──────────────────────────────────────────── */
function updateProgress() {
  const pct = ((currentIdx) / gameRound.length) * 100;
  progressFill.style.width = pct + '%';
}

/* ── 10. LOAD ROUND ─────────────────────────────────────────────── */
function loadRound() {
  hintCount = 0;
  guessUsed = false;
  hintHistory = [];
  roundScore = 10; // max per round
  if (hintPenaltyEl) {
  hintPenaltyEl.style.display = '';      
  hintPenaltyEl.textContent = '0 pct'; 
}

  const player = gameRound[currentIdx];

  showMysteryState();

  // UI
  hintBox.classList.add('hidden');
  hintText.innerHTML = '';
  feedbackEl.classList.add('hidden');
  feedbackEl.className = 'feedback hidden';
  guessInput.value     = '';
  guessInput.disabled  = false;
  btnGuess.disabled    = false;
  btnHint.disabled     = false;
  btnSkip.disabled     = false;
  imageWrap.classList.remove('success-pulse');

  const displayRound = currentIdx + 1;
  currentRound.textContent = displayRound;
  roundBadge.textContent   = `${displayRound} / 5`;
  updateProgress();

  guessInput.focus();
}

/* ── 11. SHOW FEEDBACK ──────────────────────────────────────────── */
function showFeedback(msg, type) {
  feedbackEl.textContent = msg;
  feedbackEl.className   = `feedback ${type}`;
}

/* ── 12. NORMALIZE INPUT ─────────────────────────────────────────── */
function normalize(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isCorrectGuess(guess, answer) {
  const normalizedGuess = normalize(guess);
  const normalizedAnswer = normalize(answer);

  if (!normalizedGuess || !normalizedAnswer) return false;
  if (normalizedGuess === normalizedAnswer) return true;

  const answerTokens = normalizedAnswer.split(' ');
  if (answerTokens.length < 2) return false;

  return answerTokens.some(token => normalizedGuess === token) || normalizedGuess === answerTokens[answerTokens.length - 1];
}

/* ── 13. CHECK GUESS ─────────────────────────────────────────────── */
function checkGuess() {
  if (guessUsed) return;

  const guess  = normalize(guessInput.value);
  const answer = normalize(gameRound[currentIdx].name);

  if (!guess) return;

  if (isCorrectGuess(guessInput.value, gameRound[currentIdx].name)) {
    // Correct
    guessUsed = true;
    totalScore += roundScore;
    liveScore.textContent = totalScore;

    revealAnswer(answer);
    imageWrap.classList.add('success-pulse');
    playSuccess();
    showFeedback(`✅ Corect! +${roundScore} puncte — ${formatName(answer)}`, 'correct');

    guessInput.disabled = true;
    btnGuess.disabled   = true;
    btnHint.disabled    = true;
    btnSkip.disabled    = true;

    setTimeout(nextRound, 1800);
  } else {
    // Wrong
    playError();
    showFeedback('❌ Răspuns greșit. Mai încearcă!', 'wrong');
    guessInput.classList.add('shake');
    setTimeout(() => guessInput.classList.remove('shake'), 450);
  }
}

/* ── 14. HINT ─────────────────────────────────────────────────────── */
function getHintFragments(player) {
  const text = (player.hint || '').replace(/\s+/g, ' ').trim();
  const byComma = text.split(',').map(part => part.trim()).filter(Boolean);

  if (byComma.length >= 3) {
    return [byComma[0], byComma[1], byComma.slice(2).join(', ')];
  }

  const sentences = text.split(/(?<=[.!?])\s+/).map(part => part.trim()).filter(Boolean);
  if (sentences.length >= 3) {
    return [sentences[0], sentences[1], sentences[2]];
  }

  const words = text.split(' ').filter(Boolean);
  const chunkSize = Math.max(1, Math.ceil(words.length / 3));
  return [
    words.slice(0, chunkSize).join(' '),
    words.slice(chunkSize, chunkSize * 2).join(' '),
    words.slice(chunkSize * 2).join(' ')
  ];
}

function getHintText(player, level) {
  const fragments = getHintFragments(player);
  const fragment = fragments[level - 1] || `Detaliu suplimentar despre ${player.name || 'jucător'}.`;
  return `Indiciu ${level}: ${fragment}`;
}

function requestHint() {
  if (hintCount >= MAX_HINTS) return;

  hintCount++;
  const penalty = hintCount === 1 ? 0 : 3;
  roundScore = Math.max(0, roundScore - penalty);

  setBlur(8);
  hintHistory.push(getHintText(gameRound[currentIdx], hintCount));
  hintText.innerHTML = hintHistory.map(line => `<div>${line}</div>`).join('');
  hintBox.classList.remove('hidden');

  if (hintPenaltyEl) {
    if (hintCount >= MAX_HINTS) {
      hintPenaltyEl.style.display = 'none';   // nu mai sunt indicii
    } else {
      hintPenaltyEl.textContent = '−3 pct';   // costul indiciului următor
    }
  }

  if (hintCount >= MAX_HINTS) {
    btnHint.disabled = true;
  }

  showFeedback(`💡 Indiciu ${hintCount}/${MAX_HINTS} afișat. Ai pierdut ${penalty} puncte.`, 'info');
}

/* ── 15. SKIP ─────────────────────────────────────────────────────── */
function skipRound() {
  const answer = gameRound[currentIdx].name;
  revealAnswer(answer);
  showFeedback(`⏭ Ai renunțat. Răspunsul era: ${formatName(answer)}`, 'info');
  guessInput.disabled = true;
  btnGuess.disabled   = true;
  btnHint.disabled    = true;
  btnSkip.disabled    = true;
  setTimeout(nextRound, 1900);
}

/* ── 16. NEXT ROUND ──────────────────────────────────────────────── */
function nextRound() {
  currentIdx++;
  updateProgress();

  if (currentIdx >= gameRound.length) {
    endGame();
  } else {
    loadRound();
  }
}

/* ── 17. END GAME ─────────────────────────────────────────────────── */
function endGame() {
  progressFill.style.width = '100%';
  gameCard.classList.add('hidden');
  resultsCard.classList.remove('hidden');
  finalScoreDisp.textContent = totalScore;

  saveScore(totalScore);
  renderLeaderboard();
}

/* ── 18. FORMAT NAME ──────────────────────────────────────────────── */
function formatName(name) {
  return name.replace(/\b\w/g, c => c.toUpperCase());
}

/* ── 19. START GAME ──────────────────────────────────────────────── */
function startGame() {
  currentIdx = 0;
  totalScore = 0;
  liveScore.textContent = '0';

  if (introBox) {
    introBox.classList.add('hidden');
  }

  // Shuffle and pick 5
  gameRound = shuffle(ALL_PLAYERS).slice(0, 5);

  gameCard.classList.remove('hidden');
  resultsCard.classList.add('hidden');
  loadRound();
}

/* ── 20. LOCALSTORAGE LEADERBOARD ─────────────────────────────────── */
const LS_KEY = 'pixelmatch_scores';

function getScores() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || [];
  } catch { return []; }
}

function saveScore(score) {
  const scores = getScores();
  scores.push({ score, date: new Date().toLocaleDateString('ro-RO') });
  scores.sort((a, b) => b.score - a.score);
  const top5 = scores.slice(0, 5);
  localStorage.setItem(LS_KEY, JSON.stringify(top5));
}

function renderLeaderboard() {
  const scores = getScores();
  if (!scores.length) {
    lbBody.innerHTML = '<tr class="lb-empty-row"><td colspan="3">Niciun scor salvat încă.</td></tr>';
    return;
  }

  const medals = ['🥇', '🥈', '🥉', '4', '5'];
  lbBody.innerHTML = scores.map((s, i) => `
    <tr>
      <td>${medals[i]}</td>
      <td>${s.score}</td>
      <td>${s.date}</td>
    </tr>
  `).join('');
}

function clearScores() {
  if (confirm('Ești sigur că vrei să ștergi toate scorurile?')) {
    localStorage.removeItem(LS_KEY);
    renderLeaderboard();
  }
}

/* ── 21. EVENT LISTENERS ──────────────────────────────────────────── */
btnGuess.addEventListener('click', checkGuess);
guessInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') checkGuess();
});
btnHint.addEventListener('click', requestHint);
btnSkip.addEventListener('click', skipRound);
btnRestart.addEventListener('click', startGame);
btnStart.addEventListener('click', startGame);
btnClearScores.addEventListener('click', clearScores);

/* ── 22. INIT ─────────────────────────────────────────────────────── */
renderLeaderboard();
if (introBox) {
  introBox.classList.remove('hidden');
}
if (gameCard) {
  gameCard.classList.add('hidden');
}
if (resultsCard) {
  resultsCard.classList.add('hidden');
}