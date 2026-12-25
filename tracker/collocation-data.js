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
    {name:"Gap years",question:"Would you recommend working for a year before going to university? Why or why not?",entries:[
      {"term":"practical experience","meaning":"knowledge or skills gained by doing something yourself","example":"A year as a teaching assistant gave me {} in managing a classroom.","pages":[155]},
      {"term":"enhance employment prospects","meaning":"improve someone’s chances of finding work","example":"An internship can {} by giving students a reference from an employer.","pages":[161]},
      {"term":"pursue further education","meaning":"continue studying after leaving school or finishing a course","example":"Once I started earning a regular salary, I found it harder to give up work and {}.","pages":[162]},
    ]},
    {name:"Assessment",question:"Should a single exam determine a student’s final grade?",entries:[
      {"term":"continuous assessment","meaning":"grading a student’s work throughout a course","example":"I prefer {} because one bad day has less effect on my final grade.","pages":[162]},
      {"term":"class participation","meaning":"taking an active part in lessons and discussions","example":"Our tutor counted questions posted online towards our mark for {}.","pages":[69]},
      {"term":"academic performance","meaning":"how well someone does in their studies","example":"My {} improved once I stopped working late shifts during term time.","pages":[198]},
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
    {name:"Workplace skills",question:"What qualities would you look for in a new colleague?",entries:[
      {"term":"attention to detail","meaning":"the habit of noticing small but important things","example":"Proofreading a menu takes real {} because a single digit can change a price.","pages":[78]},
      {"term":"work independently","meaning":"get things done without much help or supervision","example":"Once someone shows me how the booking system works, I can {}.","pages":[82]},
      {"term":"easy to get along with","meaning":"pleasant to spend time or work with","example":"I found my new manager {} because she could laugh at her own mistakes.","pages":[180]},
    ]},
    {name:"Career development",question:"How could a first job help you reach your career goals?",entries:[
      {"term":"a stepping stone to","meaning":"an experience that helps you move towards a goal","example":"I see my part-time job at the radio station as {} a career in journalism.","pages":[73]},
      {"term":"put my skills into practice","meaning":"use what I’ve learned in a real situation","example":"After a month of photography classes, I got to {} at my cousin’s wedding.","pages":[75]},
      {"term":"taking on new responsibilities","meaning":"agreeing to be in charge of more tasks","example":"I started {} at the café, like training new staff and ordering supplies.","pages":[77]},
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
    {name:"Family resemblances",question:"Who in your family do you take after most?",entries:[
      {"term":"a striking resemblance","meaning":"a similarity in appearance that’s easy to notice","example":"My niece bears {} to my sister at the same age.","pages":[26]},
      {"term":"similar in character","meaning":"alike in the way you think and behave","example":"My dad and I are so {} that we even react the same way to bad news.","pages":[25]},
      {"term":"outlook on life","meaning":"the way someone sees and feels about life","example":"I think I got my optimistic {} from my grandmother.","pages":[84,112,185]},
    ]},
    {name:"Role models",question:"Who do you look up to, and what have you learnt from them?",entries:[
      {"term":"think very highly of","meaning":"have a lot of respect for someone","example":"I {} my first coach because she gave every player a chance.","pages":[29,113]},
      {"term":"open to new ideas","meaning":"willing to consider different ways of doing things","example":"My supervisor is always {}, even when they come from first-year students.","pages":[68,170]},
      {"term":"set a good example","meaning":"behave in a way others can learn from","example":"I try to {} for my younger brother by admitting when I’m wrong.","pages":[165]},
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
    {name:"Eating out & takeaways",question:"When you don’t feel like cooking, how do you decide where to eat?",entries:[
      {"term":"order a takeaway","meaning":"buy a prepared meal to eat elsewhere","example":"If I get home after nine, I usually {} from the café downstairs.","pages":[20]},
      {"term":"homely atmosphere","meaning":"a warm, comfortable feeling like being at home","example":"The mismatched chairs and family photos give the restaurant a {}.","pages":[57]},
      {"term":"at reasonable prices","meaning":"for a fair amount of money","example":"I know a place near campus that serves fresh fish {}.","pages":[57]},
    ]},
    {name:"Daily habits",question:"Which part of your daily routine would you like to change?",entries:[
      {"term":"skip breakfast","meaning":"go without a morning meal","example":"I sometimes {} to catch the early train, and by ten I’m starving.","pages":[20]},
      {"term":"break the habit of","meaning":"stop doing something you do regularly","example":"Leaving my phone in the kitchen helped me {} checking messages in bed.","pages":[20]},
      {"term":"regular exercise","meaning":"physical activity you do often and consistently","example":"Walking home from work is the easiest way for me to get {}.","pages":[183,186,196]},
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
    {name:"Choosing a home",question:"What would you look for in a new home?",entries:[
      {"term":"a quiet residential area","meaning":"a peaceful neighbourhood made up mostly of homes","example":"I’d like to live in {} where I could sleep with the windows open.","pages":[34]},
      {"term":"have easy access to","meaning":"be able to reach or use something without difficulty","example":"I’d happily settle for a smaller flat if it meant I’d {} the metro.","pages":[33]},
      {"term":"maintenance costs","meaning":"the money it takes to keep something in good condition","example":"I loved the old house, but the {} put me off buying it.","pages":[33]},
    ]},
    {name:"Life in the suburbs",question:"What would you enjoy or miss if you moved away from the city centre?",entries:[
      {"term":"on the outskirts of","meaning":"near the outer edge of a town or city","example":"I grew up {} Tehran, just a short walk from the hills.","pages":[33]},
      {"term":"a strong sense of community","meaning":"a feeling that people belong together and care about one another","example":"There’s {} on our street, and we all take turns watering the trees.","pages":[48]},
      {"term":"move at a snail’s pace","meaning":"move extremely slowly","example":"On the way into town, the buses {} for the last few kilometres.","pages":[126]},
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
    {name:"Planning a trip",question:"How would you plan a first visit to a popular city?",entries:[
      {"term":"peak tourist season","meaning":"the time of year when a place gets the most visitors","example":"I usually book a room well in advance if I’m travelling during {}.","pages":[48]},
      {"term":"a package holiday","meaning":"a trip where you pay one price for travel and accommodation","example":"We booked {} because the flights alone would have cost almost as much.","pages":[39]},
      {"term":"see the sights","meaning":"visit the places a town or region is famous for","example":"I’d spend the first day with a local guide so I could {} without getting lost.","pages":[48]},
    ]},
    {name:"Trips outdoors",question:"Where would you go for a weekend away from the city?",entries:[
      {"term":"natural beauty","meaning":"the appeal of scenery such as mountains, forests or lakes","example":"I only went there to visit a friend, but the {} of the valley took me by surprise.","pages":[48,122]},
      {"term":"get close to nature","meaning":"spend time outdoors among plants and wildlife","example":"For me, camping is the easiest way to {} on a tight budget.","pages":[175]},
      {"term":"peace and quiet","meaning":"a break from noise and interruptions","example":"I go to the lake early in the morning for a bit of {} before the crowds arrive.","pages":[156,175]},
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
    {name:"Books & films",question:"Would you rather read a novel or watch the film version?",entries:[
      {"term":"an avid reader","meaning":"someone who reads a lot for pleasure","example":"I became {} when I discovered the detective stories in our school library.","pages":[40]},
      {"term":"following the plot","meaning":"keeping track of what happens in a story","example":"I had trouble {} because the film kept jumping between three different decades.","pages":[45]},
      {"term":"plays the role of","meaning":"acts as a particular character","example":"In my favourite comedy, she {} a chef who can’t stand the smell of garlic.","pages":[127]},
    ]},
    {name:"Music & mood",question:"How does your mood affect the music you choose?",entries:[
      {"term":"pick up a tune","meaning":"learn a melody by listening to it","example":"I can usually {} after hearing it twice, but I forget the words.","pages":[41]},
      {"term":"soothing melodies","meaning":"tunes that make you feel calm","example":"I like to listen to {} on the train home, especially when it’s crowded.","pages":[44]},
      {"term":"puts me in a good mood","meaning":"makes me feel happier","example":"Hearing a song from my school days always {}.","pages":[40]},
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
    {name:"Online learning",question:"What makes a website useful for learning a language?",entries:[
      {"term":"a valuable educational tool","meaning":"something that helps people learn effectively","example":"I find the replay button {} because I can listen to one tricky sentence ten times.","pages":[179]},
      {"term":"downloadable materials","meaning":"resources you can save on your device for later use","example":"I prefer courses with {} so I can study on the train without Wi-Fi.","pages":[115]},
      {"term":"connection speed","meaning":"how fast data travels over your internet connection","example":"When my {} drops, I switch off my camera so I can still hear the teacher.","pages":[111]},
    ]},
    {name:"Automation",question:"What should a small business consider before replacing manual work with machines?",entries:[
      {"term":"perform a wide range of tasks","meaning":"do many different kinds of work","example":"A single robot can {}, from sorting fruit to packing boxes.","pages":[150]},
      {"term":"take the place of","meaning":"do the job someone or something else used to do","example":"Self-service tills can {} cashiers, but somebody still has to help when a barcode won’t scan.","pages":[150]},
      {"term":"rely on computers","meaning":"depend on computers to get things done","example":"Some shops {} so much that they can’t take cash when the system goes down.","pages":[155]},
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
    {name:"Changing seasons",question:"When is the best time of year to visit your hometown?",entries:[
      {"term":"in full bloom","meaning":"with all or most flowers open","example":"I love walking to campus in spring when the cherry trees are {}.","pages":[49]},
      {"term":"heat waves","meaning":"periods of unusually hot weather lasting several days or more","example":"During summer {}, I do all my shopping before nine in the morning.","pages":[171]},
      {"term":"goes below zero","meaning":"drops below freezing on the Celsius scale","example":"The temperature rarely {} here, even in January.","pages":[49]},
    ]},
    {name:"Waste & recycling",question:"How could your town make it easier to deal with household waste?",entries:[
      {"term":"illegal dumping","meaning":"leaving rubbish somewhere the law forbids","example":"I think free collections for old furniture would help reduce {}.","pages":[165,192]},
      {"term":"safe disposal of","meaning":"getting rid of something without harming people or the environment","example":"Our local supermarket has a special bin for the {} used batteries.","pages":[192]},
      {"term":"raise public awareness","meaning":"help more people learn about an issue","example":"Short videos could {} of what happens to plastic after we throw it away.","pages":[187]},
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
    {name:"Ageing & care",question:"What support might people need as they grow older?",entries:[
      {"term":"an increase in life expectancy","meaning":"a rise in the average number of years people are expected to live","example":"With {}, people may need their retirement savings to last longer.","pages":[188]},
      {"term":"live independently","meaning":"manage daily life without depending heavily on others","example":"A few changes to the bathroom helped my grandmother {} in her own flat.","pages":[171]},
      {"term":"provide financial security","meaning":"give someone a reliable way to cover their expenses","example":"A pension can {} for people who no longer earn a salary.","pages":[146]},
    ]},
    {name:"Moving abroad",question:"What might persuade someone to move to another country or stay at home?",entries:[
      {"term":"higher living standards","meaning":"better everyday conditions, such as more comfortable housing","example":"Some families move abroad in the hope of enjoying {}.","pages":[186]},
      {"term":"family ties","meaning":"the bonds between relatives","example":"My {} are so strong that I’d find it hard to move far from home.","pages":[166,186]},
      {"term":"host country","meaning":"the country where someone from abroad comes to live, work or study","example":"I’d want to learn the language of my {} before looking for a job there.","pages":[158,186]},
    ]},
  ]},
];
