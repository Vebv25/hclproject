export type Team = { id:string; name:string; short:string; city:string; ground:string; founded:number; titles:number[]; color:string; note:string; site:string }
export const teams:Team[] = [
 {id:'csk',name:'Chennai Super Kings',short:'CSK',city:'Chennai',ground:'M. A. Chidambaram Stadium',founded:2008,titles:[2010,2011,2018,2021,2023],color:'#e9b83f',note:'A legacy built on composure, continuity and a remarkable home fortress.',site:'https://www.chennaisuperkings.com'},
 {id:'mi',name:'Mumbai Indians',short:'MI',city:'Mumbai',ground:'Wankhede Stadium',founded:2008,titles:[2013,2015,2017,2019,2020],color:'#4a8fc7',note:'A powerhouse defined by big-match temperament and a deep talent pipeline.',site:'https://www.mumbaiindians.com'},
 {id:'rcb',name:'Royal Challengers Bengaluru',short:'RCB',city:'Bengaluru',ground:'M. Chinnaswamy Stadium',founded:2008,titles:[2025],color:'#b9443c',note:'A passionate fanbase and an unforgettable first championship in 2025.',site:'https://www.royalchallengers.com'},
 {id:'kkr',name:'Kolkata Knight Riders',short:'KKR',city:'Kolkata',ground:'Eden Gardens',founded:2008,titles:[2012,2014,2024],color:'#9876b8',note:'A franchise with a flair for reinvention and decisive playoff performances.',site:'https://www.kkr.in'},
 {id:'rr',name:'Rajasthan Royals',short:'RR',city:'Jaipur',ground:'Sawai Mansingh Stadium',founded:2008,titles:[2008],color:'#e18bb2',note:'The inaugural champions, known for backing emerging talent.',site:'https://www.rajasthanroyals.com'},
 {id:'srh',name:'Sunrisers Hyderabad',short:'SRH',city:'Hyderabad',ground:'Rajiv Gandhi International Cricket Stadium',founded:2013,titles:[2016],color:'#e47732',note:'An aggressive identity and a history of explosive batting seasons.',site:'https://www.sunrisershyderabad.in'},
 {id:'dc',name:'Delhi Capitals',short:'DC',city:'Delhi',ground:'Arun Jaitley Stadium',founded:2008,titles:[],color:'#6b8fb8',note:'A capital-city franchise with a growing record of young match-winners.',site:'https://www.delhicapitals.in'},
 {id:'pbks',name:'Punjab Kings',short:'PBKS',city:'New Chandigarh',ground:'Maharaja Yadavindra Singh International Cricket Stadium',founded:2008,titles:[],color:'#c94b52',note:'An unpredictable side with a bold, attacking cricket identity.',site:'https://www.punjabkingsipl.in'},
 {id:'gt',name:'Gujarat Titans',short:'GT',city:'Ahmedabad',ground:'Narendra Modi Stadium',founded:2022,titles:[2022],color:'#6c91a7',note:'Fast impact: champions in their debut season and finalists in 2023.',site:'https://www.gujarattitansipl.com'},
 {id:'lsg',name:'Lucknow Super Giants',short:'LSG',city:'Lucknow',ground:'BRSABV Ekana Cricket Stadium',founded:2022,titles:[],color:'#66a8a0',note:'A young franchise still shaping its place in the league.',site:'https://www.lucknowsupergiants.in'}
]
export const champions = [
 [2008,'Rajasthan Royals','Chennai Super Kings'],[2009,'Deccan Chargers','Royal Challengers Bengaluru'],[2010,'Chennai Super Kings','Mumbai Indians'],[2011,'Chennai Super Kings','Royal Challengers Bengaluru'],[2012,'Kolkata Knight Riders','Chennai Super Kings'],[2013,'Mumbai Indians','Chennai Super Kings'],[2014,'Kolkata Knight Riders','Kings XI Punjab'],[2015,'Mumbai Indians','Chennai Super Kings'],[2016,'Sunrisers Hyderabad','Royal Challengers Bengaluru'],[2017,'Mumbai Indians','Rising Pune Supergiant'],[2018,'Chennai Super Kings','Sunrisers Hyderabad'],[2019,'Mumbai Indians','Chennai Super Kings'],[2020,'Mumbai Indians','Delhi Capitals'],[2021,'Chennai Super Kings','Kolkata Knight Riders'],[2022,'Gujarat Titans','Rajasthan Royals'],[2023,'Chennai Super Kings','Gujarat Titans'],[2024,'Kolkata Knight Riders','Sunrisers Hyderabad'],[2025,'Royal Challengers Bengaluru','Punjab Kings']
] as const
export type Player = {name:string; role:string; nation:string; teams:string[]; era:string; note:string}
export const players:Player[] = [
 {name:'Virat Kohli',role:'Batter',nation:'India',teams:['RCB'],era:'2008–present',note:'The league’s defining long-term run scorer.'},
 {name:'MS Dhoni',role:'Wicketkeeper',nation:'India',teams:['CSK','RPS'],era:'2008–present',note:'Captain, finisher and one of the IPL’s most enduring figures.'},
 {name:'Rohit Sharma',role:'Batter',nation:'India',teams:['MI','Deccan Chargers'],era:'2008–present',note:'Five-time champion as Mumbai Indians captain.'},
 {name:'AB de Villiers',role:'Batter',nation:'South Africa',teams:['RCB','Delhi Daredevils'],era:'2008–2021',note:'A boundary-hitting innovator with extraordinary range.'},
 {name:'Chris Gayle',role:'Batter',nation:'West Indies',teams:['KKR','RCB','PBKS'],era:'2009–2021',note:'The first batter to score an IPL double century.'},
 {name:'Suresh Raina',role:'Batter',nation:'India',teams:['CSK','Gujarat Lions'],era:'2008–2021',note:'A central figure in Chennai’s early success.'},
 {name:'Jasprit Bumrah',role:'Bowler',nation:'India',teams:['MI'],era:'2013–present',note:'An elite death-overs specialist.'},
 {name:'Lasith Malinga',role:'Bowler',nation:'Sri Lanka',teams:['MI'],era:'2009–2019',note:'A defining fast-bowling figure in Mumbai’s title era.'},
 {name:'David Warner',role:'Batter',nation:'Australia',teams:['DC','SRH'],era:'2009–2024',note:'Three-time Orange Cap winner.'},
 {name:'Andre Russell',role:'All-rounder',nation:'West Indies',teams:['KKR','DC'],era:'2012–present',note:'A destructive finisher and high-impact all-rounder.'},
 {name:'Sunil Narine',role:'All-rounder',nation:'West Indies',teams:['KKR'],era:'2012–present',note:'A mystery spinner who evolved into a powerful opener.'},
 {name:'Kieron Pollard',role:'All-rounder',nation:'West Indies',teams:['MI'],era:'2010–2022',note:'A key presence in Mumbai’s championship years.'},
 {name:'Shane Watson',role:'All-rounder',nation:'Australia',teams:['RR','RCB','CSK'],era:'2008–2020',note:'An influential all-rounder and two-time Player of the Tournament.'},
 {name:'Gautam Gambhir',role:'Batter',nation:'India',teams:['KKR','DC'],era:'2008–2018',note:'Led Kolkata to two IPL titles.'},
 {name:'Yuzvendra Chahal',role:'Bowler',nation:'India',teams:['MI','RCB','RR','PBKS'],era:'2013–present',note:'Among the league’s leading wicket-takers.'},
 {name:'Rashid Khan',role:'Bowler',nation:'Afghanistan',teams:['SRH','GT'],era:'2017–present',note:'A globally influential T20 leg-spinner.'}
]
export const venues = [
 {name:'M. A. Chidambaram Stadium',city:'Chennai',home:'CSK',capacity:'—',note:'A historic cricket ground in the heart of Chennai.'},
 {name:'Wankhede Stadium',city:'Mumbai',home:'MI',capacity:'33,108',note:'A coastal venue known for its electric match atmosphere.'},
 {name:'M. Chinnaswamy Stadium',city:'Bengaluru',home:'RCB',capacity:'32,000',note:'A compact city-centre ground.'},
 {name:'Eden Gardens',city:'Kolkata',home:'KKR',capacity:'68,000',note:'One of cricket’s most storied stadiums.'},
 {name:'Narendra Modi Stadium',city:'Ahmedabad',home:'GT',capacity:'132,000',note:'The world’s largest cricket stadium by seating capacity.'},
 {name:'Arun Jaitley Stadium',city:'Delhi',home:'DC',capacity:'41,820',note:'Delhi’s historic international cricket venue.'},
 {name:'Sawai Mansingh Stadium',city:'Jaipur',home:'RR',capacity:'30,000',note:'The Royals’ traditional home venue.'},
 {name:'Rajiv Gandhi International Cricket Stadium',city:'Hyderabad',home:'SRH',capacity:'39,000',note:'A major cricket venue in Uppal.'}
]
export const rivalries = [
 ['MI','CSK','The El Clásico of the IPL','Two championship dynasties, repeatedly meeting on the biggest stages.'],
 ['RCB','CSK','Southern derby','A high-emotion contest shaped by regional pride and iconic players.'],
 ['MI','RCB','The star power contest','Two major fanbases and generations of headline performers.'],
 ['KKR','RCB','A fixture full of firepower','Explosive batting and memorable individual performances.'],
 ['RR','PBKS','The high-voltage contest','Two original franchises with a history of close contests.']
]
export const seasons = Array.from({length:18},(_,i)=>2008+i)
