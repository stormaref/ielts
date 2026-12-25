'use strict';

// Page references use the PDF order, including the cover.
const collocationTopics = [
  {id:"education",name:"Education",sets:[
    {name:"Study & exams",question:"What helped you understand a difficult subject at school?",entries:[
      {"term":"a solid understanding of","meaning":"a clear grasp of how something works","example":"I needed {} probability to follow the lectures on machine learning.","pages":[64]},
      {"term":"rote learning","meaning":"memorising by repeating something over and over","example":"I learnt my times tables through {}, but fractions only made sense when we cut up a pizza.","pages":[65]},
      {"term":"ace the exam","meaning":"do extremely well in the exam (informal)","example":"I was sure I’d {} until I saw the first question.","pages":[118]},
    ]},
    {name:"Teaching & learning",question:"What could you learn during a gap year that would be harder to learn in a classroom?",entries:[
      {"term":"tailor the curriculum","meaning":"adapt what is taught to suit particular students","example":"Teachers can {} to the needs of students who have fallen behind.","pages":[176]},
      {"term":"develop social skills","meaning":"learn to get along with other people","example":"Drama clubs help shy children {} by giving them a reason to talk to each other.","pages":[169]},
      {"term":"broaden my horizons","meaning":"discover new ideas and ways of life","example":"I’d love to spend a gap year teaching abroad to {}.","pages":[67,113]},
    ]},
  ]},
  {id:"work",name:"Work & careers",sets:[
    {name:"Finding a job",question:"How did you decide what kind of work you wanted to do?",entries:[
      {"term":"pursue a career in","meaning":"aim to build a working life in a particular field","example":"Tutoring my younger cousins made me want to {} teaching.","pages":[79]},
      {"term":"invited for an interview","meaning":"asked to meet an employer to discuss a job","example":"I applied to ten companies and only got {} at one of them.","pages":[125]},
      {"term":"hold down a job","meaning":"manage to keep a job, especially when it’s difficult","example":"I found it hard to {} while studying full-time.","pages":[73]},
    ]},
    {name:"Working conditions",question:"Would you take a job with a higher salary if it meant working longer hours?",entries:[
      {"term":"work overtime","meaning":"work beyond your usual hours","example":"I sometimes have to {} when a client changes the design at the last minute.","pages":[75,76]},
      {"term":"job security","meaning":"confidence that you’ll be able to keep your job","example":"I’d accept a slightly lower salary if it meant more {}.","pages":[78,178,180]},
      {"term":"achieve a common goal","meaning":"reach a target that everyone in a group shares","example":"It’s easier to {} when everyone knows what they’re responsible for.","pages":[77,195]},
    ]},
  ]},
  {id:"people",name:"Relationships",sets:[
    {name:"Family & parenting",question:"What can parents do to help children feel confident?",entries:[
      {"term":"close-knit family","meaning":"a family whose members are close and support each other","example":"We’re a {} and even my cousins call me every week.","pages":[25]},
      {"term":"start a family","meaning":"have your first child","example":"Some couples wait until they have steady jobs before they {}.","pages":[22]},
      {"term":"provide a supportive environment","meaning":"make people feel safe and encouraged","example":"Parents can {} by letting their children make mistakes without fear of criticism.","pages":[189]},
    ]},
    {name:"Friendship",question:"What has helped you stay close to an old friend?",entries:[
      {"term":"share the same interests","meaning":"enjoy the same things","example":"My oldest friend and I still {} and go hiking most Fridays.","pages":[23,112]},
      {"term":"great sense of humour","meaning":"a knack for seeing the funny side of things","example":"My flatmate has a {} and can make me laugh even on a bad day.","pages":[29]},
      {"term":"maintain a friendship","meaning":"stay friends over time","example":"I find it easier to {} across time zones if we swap voice messages.","pages":[31,170]},
    ]},
  ]},
  {id:"health",name:"Food & health",sets:[
    {name:"Food & nutrition",question:"Has the way you eat changed since you started university?",entries:[
      {"term":"cooking from a recipe","meaning":"making a dish by following written instructions","example":"When I’m {}, I measure everything except the garlic.","pages":[121]},
      {"term":"cut down on salt","meaning":"use or eat less salt","example":"I’m trying to {}, so I use more lemon juice in my salads.","pages":[158]},
      {"term":"a balanced diet","meaning":"a healthy mix of foods in the right amounts","example":"I find it easier to eat {} when I plan my meals for the week.","pages":[146,188]},
    ]},
    {name:"Health & stress",question:"How do you look after yourself during a busy week?",entries:[
      {"term":"go for medical check-ups","meaning":"visit a doctor for routine health checks","example":"I used to {} at the clinic on campus because it was free.","pages":[55]},
      {"term":"heavy workload","meaning":"a lot of work to get through","example":"When I have a {}, I often lie awake thinking about deadlines.","pages":[196]},
      {"term":"relieve stress","meaning":"ease feelings of tension or worry","example":"Playing the piano helps me {} after a long day at work.","pages":[40,86,194]},
    ]},
  ]},
  {id:"cities",name:"Homes & cities",sets:[
    {name:"Homes & neighbours",question:"What makes a neighbourhood a good place to live?",entries:[
      {"term":"serves a dual purpose","meaning":"has two different uses","example":"My spare room {} as a home office and a guest bedroom.","pages":[117]},
      {"term":"look out for each other","meaning":"help and protect one another","example":"We {} in my building, especially when one of our older neighbours is ill.","pages":[36,154]},
      {"term":"affordable housing","meaning":"homes people can rent or buy without stretching their budget","example":"We need more {} near the university so students can live close to campus.","pages":[176,177]},
    ]},
    {name:"City life & transport",question:"How could your city make the journey to work easier?",entries:[
      {"term":"in the heart of the city","meaning":"right in the city centre","example":"My favourite park is {}, but you can barely hear the traffic there.","pages":[35]},
      {"term":"get held up in traffic","meaning":"be delayed by other vehicles on the road","example":"I take the metro on exam days so I don’t {}.","pages":[49]},
      {"term":"improve public transport","meaning":"make services like buses and trains work better for passengers","example":"One way to {} would be to run buses more often after dark.","pages":[191,198]},
    ]},
  ]},
  {id:"travel",name:"Travel & culture",sets:[
    {name:"Holidays & tourism",question:"What makes a holiday memorable for you?",entries:[
      {"term":"panoramic views","meaning":"wide views over a large area","example":"We climbed the tower for the {} of the city.","pages":[38]},
      {"term":"best explored on foot","meaning":"easiest or most enjoyable to discover by walking","example":"I think the old town is {} because the lanes are so narrow.","pages":[122]},
      {"term":"a significant source of revenue","meaning":"an important way of earning money","example":"Tourism is {} for many small towns along the coast.","pages":[197]},
    ]},
    {name:"Culture & traditions",question:"What might surprise a visitor to your country?",entries:[
      {"term":"it is customary to","meaning":"people usually do this as part of a tradition","example":"In my family, {} visit our grandparents first at Nowruz.","pages":[128]},
      {"term":"unwritten rules","meaning":"expectations people follow even though nobody spells them out","example":"It took me a while to learn the {} about tipping.","pages":[157]},
      {"term":"overcome culture shock","meaning":"get past the initial discomfort of living in a new culture","example":"Sharing meals with my host family helped me {}.","pages":[158]},
    ]},
  ]},
  {id:"leisure",name:"Free time",sets:[
    {name:"Sport & fitness",question:"How do you fit exercise into your daily routine?",entries:[
      {"term":"keeps me in shape","meaning":"helps me stay physically fit","example":"Cycling to campus {} even when I’m too busy for the gym.","pages":[56]},
      {"term":"release tension","meaning":"let go of stress","example":"After a long day at my desk, swimming a few lengths helps me {}.","pages":[120]},
      {"term":"good sportsmanship","meaning":"fair and respectful behaviour in a game","example":"For me, {} means admitting you touched the ball last, even if the referee missed it.","pages":[196]},
    ]},
    {name:"Arts & hobbies",question:"How do you like to spend a free evening?",entries:[
      {"term":"taste in music","meaning":"the kinds of music someone likes","example":"My sister and I have the same {}, so we share a playlist.","pages":[45]},
      {"term":"box office hit","meaning":"a film that sells a lot of cinema tickets","example":"I was surprised that a film with no famous actors became a {}.","pages":[127]},
      {"term":"lose track of time","meaning":"stop noticing how much time has passed","example":"I often {} when I’m sketching and only stop when it gets too dark to see.","pages":[40]},
    ]},
  ]},
  {id:"technology",name:"Technology & media",sets:[
    {name:"Digital life",question:"How has the internet changed the way you study or work?",entries:[
      {"term":"easy to navigate","meaning":"simple to find your way around","example":"I found the website {} because each course had its own tab.","pages":[115]},
      {"term":"reduce the workload","meaning":"cut the amount of work someone has to do","example":"An online booking system could {} for the reception staff.","pages":[150]},
      {"term":"loss of privacy","meaning":"having less control over what others know about you","example":"I like sharing photos online, but I worry about the {}.","pages":[178]},
    ]},
    {name:"Media & advertising",question:"How much influence do adverts have on what people buy?",entries:[
      {"term":"follow the news","meaning":"keep up with current events","example":"I {} by listening to a short podcast on my way to work.","pages":[44]},
      {"term":"catchy slogans","meaning":"short, memorable phrases used in adverts or campaigns","example":"I still remember some {} from TV adverts I saw as a child.","pages":[146]},
      {"term":"shape people’s opinions","meaning":"influence what people think about something","example":"A headline can {} even if they never read the article.","pages":[184]},
    ]},
  ]},
  {id:"environment",name:"Environment",sets:[
    {name:"Climate & pollution",question:"How has the environment in your hometown changed since you were a child?",entries:[
      {"term":"a mild climate","meaning":"weather that rarely gets very hot or very cold","example":"We have such {} that I can grow herbs on my balcony all year round.","pages":[49]},
      {"term":"high level of pollution","meaning":"a large amount of harmful material in the air, water or soil","example":"I stopped swimming in the river because of the {} near the old factory.","pages":[126]},
      {"term":"burning fossil fuels","meaning":"using coal, oil or gas to produce energy","example":"We could generate more electricity from wind and rely less on {}.","pages":[144,148]},
    ]},
    {name:"Conservation",question:"What could your community do to protect nature?",entries:[
      {"term":"safeguard the environment","meaning":"protect the natural world from harm","example":"One way to {} is to make factories treat their wastewater before it reaches a river.","pages":[165]},
      {"term":"using up natural resources","meaning":"consuming supplies from nature until little or none is left","example":"I worry that we’re {} faster than they can be replaced.","pages":[197]},
      {"term":"endangered species","meaning":"types of animals or plants at risk of dying out","example":"I think the best way to protect {} is to look after the places where they live.","pages":[202]},
    ]},
  ]},
  {id:"society",name:"Society",sets:[
    {name:"Poverty & inequality",question:"What can governments do to give children from poorer families a better start?",entries:[
      {"term":"low-income families","meaning":"families with little money coming in","example":"Even a small fee for a school trip can be a lot for {}.","pages":[162,177]},
      {"term":"raise money for","meaning":"collect donations to support someone or something","example":"Last winter, we held a concert to {} a local food bank.","pages":[62]},
      {"term":"close the gap between","meaning":"make a difference between two groups smaller","example":"Free tutoring could help {} pupils who can afford private lessons and those who can’t.","pages":[156,199]},
    ]},
    {name:"Crime & safety",question:"How could a community help young people stay out of trouble?",entries:[
      {"term":"peer pressure","meaning":"the feeling that you have to fit in with others your age","example":"I think {} helps explain why some teenagers shoplift when they’re with friends.","pages":[182,193]},
      {"term":"take preventive measures","meaning":"act early to stop a problem from happening","example":"Schools can {} like having more staff on duty where fights tend to break out.","pages":[200]},
      {"term":"community service","meaning":"unpaid work that helps local people, sometimes ordered by a court","example":"A teenager who sprays graffiti could clean it off as part of their {}.","pages":[41,156,182]},
    ]},
  ]},
];
