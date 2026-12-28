interface SeasonResult {
  value: string;
  label: string;
}

export interface NomineeStats {
  headline: string;
  results: readonly [SeasonResult, SeasonResult];
  seasonArc: string;
  portrait: string;
  displayName?: string;
}

// Fan-facing copy drawn from the nominee pack and the review-show research.
export const AWARDS_2026_STATS: Record<string, NomineeStats> = {
  "Lakshya Sen": {
    headline: "All England finalist",
    results: [
      { value: "2 titles", label: "HYLO and Kumamoto" },
      { value: "Semifinal", label: "World Tour Finals" },
    ],
    seasonArc: "A Super 1000 final in March, then back-to-back titles after the Asian Games.",
    portrait: "lakshya-sen.webp",
  },
  "P. V. Sindhu": {
    headline: "Japan Open champion",
    results: [
      { value: "21–17, 21–17", label: "Final vs Akane Yamaguchi" },
      { value: "Champion", label: "HYLO Open" },
    ],
    seasonArc: "Her biggest win of the year came in a Super 750 final against Yamaguchi in Japan.",
    portrait: "p-v-sindhu.webp",
  },
  "Ayush Shetty": {
    headline: "Asian Championships silver",
    results: [
      { value: "61 years", label: "India’s wait for a men’s singles finalist" },
      { value: "Beat Shi Yuqi", label: "World Championships" },
    ],
    seasonArc: "After making the Asian final, he beat the defending world champion at Worlds.",
    portrait: "ayush-shetty.webp",
  },
  "Treesa Jolly": {
    headline: "Worlds doubles bronze",
    results: [
      { value: "Quarterfinal", label: "Asian Games doubles" },
      { value: "Beat Jia / Zhang", label: "Worlds quarterfinal" },
    ],
    seasonArc: "After an April injury, she varied her pace and came forward more to open up the attack.",
    portrait: "treesa-jolly.webp",
  },
  "Gayatri Gopichand": {
    headline: "Worlds doubles bronze",
    results: [
      { value: "Quarterfinal", label: "Asian Games doubles" },
      { value: "Beat Jia / Zhang", label: "Worlds quarterfinal" },
    ],
    seasonArc: "Created chances at the net and adapted her rotation to take on more rear-court work.",
    portrait: "gayatri-gopichand.webp",
  },
  "Manisha Bhanwala": {
    headline: "Senior world champion · 59kg",
    results: [
      { value: "0–6", label: "Trailed in the final" },
      { value: "8–6", label: "Beat Abigail Nette" },
    ],
    seasonArc: "The comeback in Astana made her India’s first senior women’s wrestling world champion.",
    portrait: "manisha-bhanwala.webp",
  },
  "Kajal Dhochak": {
    headline: "Senior world silver · 76kg",
    results: [
      { value: "Gold", label: "U20 World Championships" },
      { value: "Silver", label: "Senior World Championships" },
    ],
    seasonArc: "Went from the top of the U20 field to a senior world final at the same weight.",
    portrait: "kajal-dhochak.webp",
  },
  "Neelam Sirohi": {
    headline: "Senior world silver · 50kg",
    results: [
      { value: "50kg", label: "Olympic freestyle class" },
      { value: "Yui Susaki", label: "World final opponent" },
    ],
    seasonArc: "Her run to the final in Astana put India on the world podium in the Olympic 50kg class.",
    portrait: "neelam-sirohi.webp",
  },
  "Sujeet Kalkal": {
    headline: "Asian Games gold · 65kg",
    results: [
      { value: "Gold", label: "Asian Championships" },
      { value: "2 titles", label: "UWW Ranking Series" },
    ],
    seasonArc: "Beat Olympic champion Kotaro Kiyooka in Nagoya, then turned 2–9 into a 10–9 win in the final.",
    portrait: "sujeet-kalkal.webp",
  },
  "Aman Sehrawat": {
    headline: "Asian Games gold · 57kg",
    results: [
      { value: "Aitanov", label: "Beaten on the way to gold" },
      { value: "Han Chongsong", label: "Beaten in the final" },
    ],
    seasonArc: "The 57kg freestyle title in Nagoya was his defining result of the season.",
    portrait: "aman-sehrawat.webp",
  },
  "Ankush Panghal": {
    headline: "Two Games titles · 80kg",
    results: [
      { value: "Gold", label: "Commonwealth Games" },
      { value: "Gold", label: "Asian Games" },
    ],
    seasonArc: "Took his Glasgow form into a different field in Nagoya and won the same weight class.",
    portrait: "ankush-panghal.webp",
  },
  "Priya Ghanghas": {
    headline: "Three major podiums · 60kg",
    results: [
      { value: "2 golds", label: "Asian Elite and Commonwealth" },
      { value: "Bronze", label: "Asian Games" },
    ],
    seasonArc: "Turned an Asian Elite title into a three-medal year in the same weight class.",
    portrait: "priya-ghanghas.webp",
  },
  "Preeti Pawar": {
    headline: "Two championship titles · 54kg",
    results: [
      { value: "Gold", label: "Asian Elite Championships" },
      { value: "Gold", label: "Commonwealth Games" },
    ],
    seasonArc: "Followed her continental title with a dominant Commonwealth final in Glasgow.",
    portrait: "preeti-pawar.webp",
  },
  "Arundhati Choudhary": {
    headline: "Two championship titles · 70kg",
    results: [
      { value: "Gold", label: "Asian Elite Championships" },
      { value: "Gold", label: "Commonwealth Games" },
    ],
    seasonArc: "Won continental and Commonwealth titles against two different championship fields.",
    portrait: "arundhati-choudhary.webp",
  },
  "Lovlina Borgohain": {
    headline: "Asian Games gold · 75kg",
    results: [
      { value: "Silver", label: "Commonwealth Games" },
      { value: "Gold", label: "Asian Games" },
    ],
    seasonArc: "Made two Games finals and went one better in Nagoya after silver in Glasgow.",
    portrait: "lovlina-borgohain.webp",
  },
  "Parveen Hooda": {
    headline: "Asian Games gold · 65kg",
    results: [
      { value: "Li Shu", label: "Beaten on the way to gold" },
      { value: "Chen Nien-Chin", label: "Beaten in the final" },
    ],
    seasonArc: "Took the title on a split decision over Chen, a Paris Olympic bronze medallist.",
    portrait: "parveen-hooda.webp",
  },
  "Esha Singh": {
    headline: "ISSF women’s pistol Athlete of the Year",
    results: [
      { value: "43 hits", label: "World record set in Munich" },
      { value: "2 World Cup wins", label: "Munich and Hangzhou" },
    ],
    seasonArc: "Added Asian Games silver in the 25m pistol before ISSF named her its season award winner.",
    portrait: "esha-singh.webp",
  },
  "Suruchi Phogat": {
    headline: "Munich World Cup champion",
    results: [
      { value: "Gold", label: "Munich World Cup" },
      { value: "Bronze", label: "World Cup Final, Rome" },
    ],
    seasonArc: "Backed up her Munich win with a second senior podium in the 10m air pistol.",
    portrait: "suruchi-phogat.webp",
  },
  "Neeru Dhanda": {
    headline: "Two individual trap titles",
    results: [
      { value: "Gold", label: "Lonato World Cup" },
      { value: "2 golds", label: "Asian Games, individual and mixed" },
    ],
    seasonArc: "Won individually on the tour and at the Games, where she also teamed up with Kynan Chenai.",
    portrait: "neeru-dhanda.webp",
  },
  "Niraj Kumar": {
    headline: "World bronze · 50m rifle 3P",
    results: [
      { value: "591", label: "Led qualification in Doha" },
      { value: "LA28 quota", label: "Earned for India" },
    ],
    seasonArc: "Turned first place in qualifying into a medal and an Olympic quota in the same event.",
    portrait: "niraj-kumar.webp",
  },
  "Vivaan Kapoor": {
    headline: "World Championships trap silver",
    results: [
      { value: "Silver", label: "Doha World Championships" },
      { value: "Men’s trap", label: "Individual Olympic event" },
    ],
    seasonArc: "His runner-up finish in Doha put India on the senior world podium in men’s trap.",
    portrait: "vivaan-kapoor.webp",
  },
  "Jaypal Malviya": {
    headline: "World silver · 10m air pistol",
    results: [
      { value: "Silver", label: "Doha World Championships" },
      { value: "LA28 quota", label: "Earned for India" },
    ],
    seasonArc: "Made the senior world final in Doha and secured India a quota in the same event.",
    portrait: "jaypal-malviya.webp",
  },
  "Dhiraj Bommadevara": {
    headline: "Recurve World Cup Final champion",
    results: [
      { value: "Gold", label: "Antalya individual stage" },
      { value: "2 silvers", label: "Asian Games team events" },
    ],
    seasonArc: "Won as an individual at Antalya and Saltillo, and added mixed-team gold in Antalya.",
    portrait: "dhiraj-bommadevara.webp",
  },
  "Kumkum Mohod": {
    headline: "Asian Games recurve champion",
    results: [
      { value: "2 golds", label: "Individual and women’s team" },
      { value: "LA28 quota", label: "From her individual title" },
    ],
    seasonArc: "At 17, completed her Asian Games debut with a third medal, silver in the mixed team.",
    portrait: "kumkum-mohod.webp",
  },
  "Sahil Jadhav": {
    headline: "Asian Games compound double gold",
    results: [
      { value: "Gold", label: "Men’s compound team" },
      { value: "Gold", label: "Mixed compound team" },
    ],
    seasonArc: "His mixed win with Chikitha Taniparthi secured a compound quota for India at LA28.",
    portrait: "sahil-jadhav.webp",
  },
  "Chikitha Taniparthi": {
    headline: "Asian Games compound double gold",
    results: [
      { value: "Gold", label: "Women’s compound team" },
      { value: "Gold", label: "Mixed compound team" },
    ],
    seasonArc: "Paired her women’s team title with the mixed win that earned India an LA28 quota.",
    portrait: "chikitha-taniparthi.webp",
  },
  "Ankita Bhakat": {
    headline: "Asian Games recurve team gold",
    results: [
      { value: "Gold", label: "Shanghai World Cup team" },
      { value: "Gold", label: "Asian Games women’s team" },
    ],
    seasonArc: "Helped India win its first Asian Games women’s recurve team gold, alongside Kumkum and Kirti.",
    portrait: "ankita-bhakat.webp",
  },
  "Mirabai Chanu": {
    headline: "Commonwealth champion · 48kg",
    results: [
      { value: "Gold", label: "Commonwealth Games · 48kg" },
      { value: "198kg", label: "Asian Games silver · 49kg" },
    ],
    seasonArc: "After winning in Glasgow, she moved up to 49kg and earned her first Asian Games medal.",
    portrait: "mirabai-chanu.webp",
  },
  "Gyaneshwari Yadav": {
    headline: "203kg at Doha Qualifier I",
    results: [
      { value: "Silver", label: "Commonwealth Games" },
      { value: "195 → 198 → 203kg", label: "Asian Games → Worlds → Doha" },
    ],
    seasonArc: "Raised her 53kg total at three international meets after the Commonwealth podium.",
    portrait: "gyaneshwari-yadav.webp",
  },
  "Valluri Ajaya Babu": {
    headline: "Commonwealth silver · 79kg",
    results: [
      { value: "149kg", label: "Games-record snatch" },
      { value: "330kg", label: "Glasgow total" },
    ],
    seasonArc: "Set a Games snatch record before lifting 181kg in the clean and jerk to finish on the podium.",
    portrait: "valluri-ajaya-babu.webp",
  },
  "Bedabrat Bharali": {
    headline: "338kg at Doha Qualifier I",
    results: [
      { value: "150 + 188kg", label: "Snatch and clean and jerk" },
      { value: "5th", label: "Senior Olympic qualifier · 75kg" },
    ],
    seasonArc: "At 19, broke into the top five at a senior Olympic qualifier.",
    portrait: "bedabrat-bharali.webp",
  },
  "Lovepreet Singh": {
    headline: "Commonwealth silver · +110kg",
    results: [
      { value: "176kg", label: "Games-record snatch" },
      { value: "388kg", label: "Glasgow total" },
    ],
    seasonArc: "Improved on his previous Games bronze and finished just 1kg short of gold.",
    portrait: "lovepreet-singh.webp",
  },
  "Gulveer Singh": {
    headline: "Five Games track medals",
    results: [
      { value: "2 + 3 medals", label: "Commonwealth and Asian Games" },
      { value: "59:42", label: "3rd at the New York City Half" },
    ],
    seasonArc: "Reached Games podiums from 1,500m to 10,000m and took that range onto the roads.",
    portrait: "gulveer-singh.webp",
  },
  "Vithya Ramraj": {
    headline: "54.75 national record · 400m hurdles",
    results: [
      { value: "Bronze", label: "Asian Games 400m hurdles" },
      { value: "Gold + silver", label: "Women’s and mixed 4×400m" },
    ],
    seasonArc: "Broke the national hurdles record in Nagoya and also medalled in both relays.",
    portrait: "vithya-ramraj.webp",
  },
  "Parul Chaudhary": {
    headline: "Two national records",
    results: [
      { value: "9:08.67", label: "3,000m steeplechase" },
      { value: "15:04.26", label: "5,000m" },
    ],
    seasonArc: "Won Asian Games bronze in both events. The steeplechase record came in her medal race.",
    portrait: "parul-chaudhary.webp",
  },
  "Vishal T. K.": {
    headline: "44.98 national record · 400m",
    results: [
      { value: "Silver", label: "Asian Games mixed 4×400m" },
      { value: "Bronze", label: "Asian Games men’s 4×400m" },
    ],
    seasonArc: "Broke 45 seconds individually and contributed to both Asian Games relay podiums.",
    portrait: "vishal-t-k.webp",
  },
  "Sawan Barwal": {
    headline: "Asian Games marathon silver",
    results: [
      { value: "2:11:37", label: "Marathon national record" },
      { value: "44 years", label: "India’s wait for a Games marathon medal" },
    ],
    seasonArc: "Set the national record in the race that ended India’s Asian Games marathon medal wait.",
    portrait: "sawan-barwal.webp",
  },
  "Tejaswin Shankar": {
    headline: "8,057 national record · decathlon",
    results: [
      { value: "7,976 pts", label: "Commonwealth Games bronze" },
      { value: "National record", label: "Short-track heptathlon" },
    ],
    seasonArc: "Broke 8,000 points outdoors and reached the Glasgow podium across ten events.",
    portrait: "tejaswin-shankar.webp",
  },
  "Sarvesh Kushare": {
    headline: "2.31m national record · high jump",
    results: [
      { value: "Silver", label: "Commonwealth Games" },
      { value: "Silver", label: "Asian Games" },
    ],
    seasonArc: "Set the national record in Bhubaneswar and made the podium at both Games.",
    portrait: "sarvesh-kushare.webp",
  },
  "Murali Sreeshankar": {
    headline: "Two Games long jump silvers",
    results: [
      { value: "8.09m", label: "Commonwealth Games silver" },
      { value: "8.07m", label: "Asian Games silver" },
    ],
    seasonArc: "Went beyond eight metres on both Games podiums and jumped 8.38m at home.",
    portrait: "murali-sreeshankar.webp",
  },
  "Ancy Sojan": {
    headline: "6.88m national record · long jump",
    results: [
      { value: "6.88m", label: "National record, Bhubaneswar" },
      { value: "6.53m", label: "Asian Games silver" },
    ],
    seasonArc: "Raised the national long jump record in Bhubaneswar, then made her mark at the Games.",
    portrait: "ancy-sojan.webp",
  },
  "Yashvir Singh": {
    headline: "Asian Games javelin silver",
    results: [
      { value: "85.72m", label: "Silver in Nagoya · personal best" },
      { value: "85.41m", label: "Bronze in Glasgow" },
    ],
    seasonArc: "Cleared 85 metres at both Games and improved his mark from Glasgow to Nagoya.",
    portrait: "yashvir-singh.webp",
  },
  "Pooja Singh": {
    headline: "1.93m national record · high jump",
    results: [
      { value: "Gold", label: "Asian U20 Championships" },
      { value: "Bronze", label: "Senior Asian Games" },
    ],
    seasonArc: "Set the senior and U20 national records with one jump, then reached the senior Games podium.",
    portrait: "pooja-singh.webp",
  },
  "Anahat Singh": {
    headline: "World Junior squash champion",
    results: [
      { value: "Gold", label: "World Junior Championships" },
      { value: "Silver", label: "Asian Games singles" },
    ],
    seasonArc: "Became India’s first world junior squash champion and reached a senior Asian Games final.",
    portrait: "anahat-singh.webp",
  },
  "Rishabh Das": {
    headline: "Asian Games 100m backstroke finalist",
    results: [
      { value: "54.77", label: "6th in the Asian Games final" },
      { value: "55.44", label: "Senior national title" },
    ],
    seasonArc: "Swam faster at the Asian Games than in his senior national title win, both in a 50m pool.",
    portrait: "rishabh-das.webp",
  },
  "Basant Kumar Meghwal (high jump)": {
    displayName: "Basant Kumar Meghwal",
    headline: "World U20 high jump silver",
    results: [
      { value: "2.21m", label: "World U20 final, Eugene" },
      { value: "Gold", label: "Asian U20 Championships" },
    ],
    seasonArc: "Followed the continental title with a world junior medal, finishing second on countback.",
    portrait: "basant-kumar-meghwal.webp",
  },
};

export const AWARDS_2026_CATEGORY_ARCS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  junior: {
    "Kumkum Mohod": "Won two golds against senior opposition at 17 and earned India an Olympic quota.",
    "Kajal Dhochak": "Won the U20 world title, then stood on the senior world podium in the same 76kg class.",
    "Pooja Singh": "Was still eligible for U20 competition when she set the outright national record and won a senior Games medal.",
  },
  overall: {
    "Esha Singh": "Won on two World Cup stops, set a world record and added Asian Games silver in the 25m pistol.",
    "Dhiraj Bommadevara": "Pairing a stage win with the individual season title made him India’s standout recurve archer on the World Cup circuit.",
    "Kumkum Mohod": "Her individual gold turned an Asian Games debut into two titles and an Olympic place for India.",
  },
};
