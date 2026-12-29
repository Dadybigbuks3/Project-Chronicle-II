// Clock times and travel minutes are play estimates. Documentary references live in sources.
const EPOCH=Date.UTC(1923,10,11,21), DAY=86400, EDITION='landsberg.1';
const opening='The last sound in your universe was cut short. Here, a pair of boots goes on walking.\n\nA narrow strip of light shows beneath the cell door. The shadow of a heel crosses it and recedes. There is just room between the iron bed and the wall for a man to stand. A tin cup sits on the boards, its rim rubbed bright on one side.\n\nAdolf Hitler sits on the edge of the mattress, one arm drawn close to his body. His eyes go from the bolt on the door to your face. He has seen you appear.';
const origin='An unknown being changed a law of physics and your universe collapsed. It spared you alone. Your clothes pass for respectable dress here. You do not age. You understand and speak every language. You can bring matter into existence and place sources with a fixed output. In your coat, three scrolls can each give life to one being of your design. No purpose has been disclosed.';
const places={
 cell:['Landsberg prison','The cell','The bedstead almost touches the wall. A high window catches a square of night. The only door has no handle on this side.','Tin cup · 250 mL','Corridor'],
 hall:['Landsberg prison','North corridor','A felt runner swallows footfalls down the middle. There is a brass sight cover on each door.','Round sheet',''],
 office:['Landsberg prison','Records desk','Two steel trays flank a ledger ruled in red pencil. A man has laid a piece of blotting paper across the last entry.','Register of admissions'],
 infirmary:['Landsberg prison','Infirmary','A white enamel bowl catches the drip from a tap. A roll of clean linen is held shut with a pin.','Dressings'],
 yard:['Landsberg prison','Exercise yard','Cold damp comes off brickwork. Parallel paths are worn into the gravel near the wall.','Gravel path'],
 gate:['Landsberg prison','Gatehouse','There are two sets of keys. Only the inside ring has a strip of red cloth through it. A bell pull trembles against the outer wall.','Visitors’ counter'],
 market:['Landsberg am Lech','Market square','Water ticks from the edge of a striped awning. Behind it a merchant is rubbing chalk out of the last column of his price board.','Market board'],
 inn:['Landsberg am Lech','The Stag','The smell of apples drying above a tiled stove reaches the street. A row of numbered hooks hangs behind the proprietor.','Rooms book'],
 workshop:['Landsberg am Lech','Watchmaker’s shop','A walnut counter, green felt, a clock in pieces on a pad of white paper. A blue ledger rests beneath a pair of brass dividers.','Green clock'],
 print:['Landsberg am Lech','Binding room','The top sheet curls against the warm metal of a press. Rejected labels have been pasted inside the cupboard doors.','Proof sheets'],
 post:['Landsberg am Lech','Post office','A wooden grille splits the room in two. The clerk has arranged string in loops by length.','Dispatch register'],
 river:['Landsberg am Lech','Lech bridge','Water folds over the weir in long parallel sheets. The planks beneath the rail are worn pale by carts.','River steps'],
 station:['Landsberg am Lech','Station','An iron trolley rattles on the flags. The corners of a departure board have been mended with wire.','Platform'],
 kaufering:['Kaufering','Junction','A signal arm drops beyond the goods shed. Two porters walk along the train reading destination slips.','Goods shed'],
 munich:['Munich','Station district','Newsboys count the returns in a doorway. Trams pass in both directions. A hot chestnut shell cracks beneath a wheel.','Newsstand'],
 press:['Munich','Newspaper offices','A tall window gives onto the alley. The desks are crowded with marked proofs, envelopes and unsent notes.','Editor’s desk'],
 ministry:['Munich','Public vestibule','On a green bench, folded applications lie in the laps of people waiting for a number to be called.','Petitions'],
 augsburg:['Augsburg','Textile quarter','Dust clings to the sills. A cart stacked with cloth stands at the side of a brick mill.','Mill yard'],
 uffing:['Uffing','Lakeside road','Reeds make a thin dry sound along the water. A bicycle has left a double track in the road.','Cart track']
};
const roads=[['cell','hall',1],['hall','office',1],['hall','infirmary',2],['hall','yard',2],['office','gate',1],['yard','gate',2],['gate','market',17],['market','inn',2],['market','post',4],['market','workshop',3],['market','print',5],['market','river',6],['river','station',7],['station','kaufering',18],['kaufering','munich',83],['station','augsburg',105],['river','uffing',560],['munich','press',12],['munich','ministry',25],['augsburg','munich',92]];
const cast={
 h:['Adolf Hitler','cell','Austrian-born Nazi agitator, just detained. Injured, demoralized after his failed putsch, defensive about his standing. Speak sparingly, wary of officials. His antisemitic ideology is his own. No foreknowledge or automatic trust.','The prisoner',34],
 e:['Emil Hartl','hall','Relief warder. Precise but sensitive to embarrassment. Promised to cover for his brother. Checks the register, no lectures.','A warder',37],
 l:['Lukas Beck','office','Clerk. Distrusts additions to a finished page. Repeats a surname once as he writes it. Saving to study law.','A clerk',24],
 n:['Rosa Weber','infirmary','Nursing attendant. Deft and unsentimental. Counts supplies for a sister at home.','An attendant',48],
 g:['Max Leitner','gate','Gatekeeper. Friendly about food, obstinate about paperwork. Wants a quiet handover.','A gatekeeper',52],
 v:['Veit Maier','market','Merchant. Revises chalk prices. Will barter if he can test the goods. Needs cloth for his wife.','A merchant',41],
 m:['Greta Kopp','inn','Proprietor. Quotes rooms by the night. Has a nephew looking for work and no patience for empty promises.','The proprietor',56],
 k:['Klara Weiss','workshop','Repairs watches. Careful with reservations. Puts a finger between ledger pages. Deposits in the blue book. Answers in short clauses.','A watchmaker',31],
 b:['Lina Auer','print','Bookbinder. Collects misprints. Weighs a quote against the cost of tomorrow’s cloth.','A bookbinder',29],
 j:['Jakob Stern','print','Jewish typesetter. Wants a share in the business. Discreetly pursuing a cousin’s papers in Munich. Knows exactly which names are misspelled.','A typesetter',35],
 f:['Frieda Bauer','post','Postal clerk. Sings alto on Sundays. Gives the last collection time without guessing when a letter will arrive.','A postal clerk',43],
 t:['Otto Wild','station','Porter. Looking for a lost hatbox. Has a weakness for illustrated magazines.','A porter',23],
 r:['Ida Fink','press','Freelance reporter. Values an exact quote. Her brother wants her to give up political reporting. Separates a tip from corroboration.','A reporter',27],
 p:['Josef Brinsteiner','infirmary','District physician who examined the prisoner at admission. Clinical, cautious with information. Availability here is fictional.','A physician',66],
 a:['Lorenz Roder','munich','Lawyer connected with the prisoner. Attends to procedure, cautious with strangers. No knowledge of later outcomes.','A lawyer',42],
 d:['Anton Drexler','munich','Founder of the German Workers’ Party. Concerned about his political influence. His views are his own.','A political organizer',39]
};
const institutions=['Landsberg prison','Bavarian administration','Postal service','Railway','Munich press'];
const materials={
 Water:'Clear liquid · seeks the lowest available space',Ice:'Cold solid · melts to water when warmed',Steam:'Hot vapor · condenses on a cool surface',Sand:'Grains · settle into a slope',Clay:'Plastic when wet · holds impressions',Stone:'Rigid · heavy and load bearing',Glass:'Transparent solid · brittle at an edge',Iron:'Dense metal · oxidizes in damp air',Copper:'Conductive metal · tarnishes over time',Gold:'Dense soft metal · recognition and sale require a buyer',Salt:'Crystals · dissolve in water',Air:'Gas · disperses in open space'
};
const sources=[
 ['Detention at Landsberg','https://www.historisches-lexikon-bayerns.de/Lexikon/Artikel_44344'],
 ['Beer Hall Putsch','https://encyclopedia.ushmm.org/content/en/article/beer-hall-putsch-munich-putsch'],
 ['The Münchener Post','https://www.historisches-lexikon-bayerns.de/Lexikon/M%C3%BCnchener_Post'],
 ['Currency reform','https://www.dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/waehrungsreform-1923'],
 ['Expulsions in Bavaria','https://www.historisches-lexikon-bayerns.de/Lexikon/Artikel_44560']
];
// Dates represent the earliest availability of information to the historical model, never universal knowledge.
const history=[
 ['1923-10-01','Bavarian authorities are expelling Eastern European Jews amid antisemitic persecution.',4],
 ['1923-10-13','An order designates Landsberg for protective detention.',0],
 ['1923-10-29','The Münchener Post is under a publication ban.',2],
 ['1923-11-08','An attempted seizure of power begins in Munich.',1],
 ['1923-11-08','The offices of the Münchener Post are attacked.',2],
 ['1923-11-09','Police halt the putsch. The participants scatter.',1],
 ['1923-11-09','Hitler leaves Munich after the collapse of the march.',0],
 ['1923-11-11','Hitler is arrested at Uffing.',0],
 ['1923-11-11','Landsberg takes the prisoner into protective custody.',0],
 ['1923-11-11','The district physician examines the new arrival.',0],
 ['1923-11-11','The current money is denominated in paper marks. Quotes can change during the day.',3],
 ['1923-11-14','Protective custody changes to pretrial detention.',0,'custody'],
 ['1923-11-14','The prisoner begins refusing food.',0,'fast'],
 ['1923-11-15','The Rentenbank begins issuing the Rentenmark.',3,'money'],
 ['1923-11-15','One Rentenmark corresponds to one trillion paper marks.',3,'money'],
 ['1923-11-15','A dollar corresponds to 4.20 Rentenmarks at the reform rate.',3,'money'],
 ['1923-11-24','After interventions by Roder and Drexler, the prisoner resumes eating.',0,'fast'],
 ['1923-11-26','The late-November ban period for the Münchener Post has passed.',2,'press'],
 ['1924-04-01','A sentence of fortress confinement begins at Landsberg.',0,'custody'],
 ['1924-12-20','Hitler leaves Landsberg prison.',0,'custody']
];
// Sample contracts in fictional shops. They are not documentary price quotations.
const goods=[['Bread',20],['Paper',5],['Cloth',85],['Soap',15],['Apple',4],['Thread',6],['Postcard',7],['Coal',45],['Ink',24],['Room night',120]];
const startRule='Matter appears as described in reachable open space. No invented cost or cooldown. Ordinary writing translates. No one learns a secret without evidence. Ask before resolving unclear limits.';
const dateOf=t=>new Date(EPOCH+t*1000), day=t=>dateOf(t).toISOString().slice(0,10);
const clock=t=>dateOf(t).toISOString().slice(11,19);
const when=t=>dateOf(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})+' · '+clock(t);
const copy=o=>JSON.parse(JSON.stringify(o)), check=(v,msg)=>{if(!v)throw Error(msg)};
const text=(s,max=900)=>{check(typeof s==='string'&&s.trim()&&s.length<=max,'Enter text up to '+max+' characters.');return s.trim()};
const num=(n,min=1,max=1000000000)=>{check(Number.isSafeInteger(n)&&n>=min&&n<=max,'Use a whole number from '+min+' to '+max+'.');return n};
const cleanId=x=>typeof x==='string'&&/^[a-zA-Z0-9-]{1,64}$/.test(x)&&!Object.hasOwn(Object.prototype,x);

