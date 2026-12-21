export const tithingSections = [
  { id: "biblical-tithing", label: "Biblical Tithing" },
  { id: "beyond-ten", label: "Beyond 10%" },
  { id: "testimonies", label: "Testimonies" },
  { id: "songs", label: "Songs on Giving" },
  { id: "scriptures", label: "Scriptures" },
  { id: "questions", label: "Q&A" },
  { id: "prayers", label: "Prayers" },
  { id: "conversation", label: "One-to-One" },
] as const;

export const biblicalTithing = {
  monetary: {
    title: "Monetary Tithing",
    summary:
      "The first tenth of our income returned to God as an act of worship, trust, and obedience.",
    points: [
      "Give from the firstfruits — set the tithe aside before other spending (Proverbs 3:9).",
      "Calculate 10% of your increase, whether salary, business profit, or gifts received.",
      "Bring it to your local church — the storehouse where you are fed and shepherded (Malachi 3:10).",
      "Give consistently: weekly, bi-weekly, or monthly as you are paid (1 Corinthians 16:2).",
    ],
  },
  things: {
    title: "Tithing of Things",
    summary:
      "Scripture shows tithes of crops, flocks, and produce — reminding us that everything we own belongs to God.",
    points: [
      "Farm produce, livestock, and harvest — the original tithe in Israel (Leviticus 27:30-32).",
      "Goods and materials a church or ministry can use: food, clothing, equipment, supplies.",
      "Skills and services offered freely — carpentry, accounting, teaching, design.",
      "Assets such as land, property, or shares given for kingdom work.",
    ],
  },
};

export const beyondTen = [
  {
    title: "Whole-Life Stewardship",
    verse: "1 Corinthians 10:26",
    text: "The tithe is a starting point, not a ceiling. God owns 100% — our time, talents, relationships, body, and money. Stewardship asks how all of it can honor Him.",
    practices: [
      "Time — give hours to serving, mentoring, and prayer",
      "Talents — use your gifts in church and community",
      "Treasure — manage the remaining 90% wisely",
      "Testimony — let your life point others to Christ",
    ],
  },
  {
    title: "Generous & Cheerful Giving",
    verse: "2 Corinthians 9:7",
    text: "Offerings above the tithe flow from a grateful heart, not pressure. God loves a cheerful giver, and generosity grows as we see His faithfulness.",
    practices: [
      "Freewill offerings for missions and building projects",
      "Alms and giving to the poor (Proverbs 19:17)",
      "Supporting widows, orphans, and the vulnerable",
      "Spontaneous giving as the Spirit leads",
    ],
  },
];

export const testimonyGroups = {
  personal: [
    {
      name: "Daniel O.",
      location: "Nairobi, Kenya",
      story:
        "I started tithing when I earned very little and I was afraid I wouldn't make it to month-end. Two years later, I've never lacked, and I've cleared a loan I thought would take a decade.",
    },
    {
      name: "Maria S.",
      location: "São Paulo, Brazil",
      story:
        "Tithing taught me to budget. Once God got the first tenth, every other shilling had a name. My finances became peaceful instead of chaotic.",
    },
  ],
  family: [
    {
      name: "The Mensah Family",
      location: "Accra, Ghana",
      story:
        "We began tithing together and let our children give from their pocket money. It changed the conversations at our table — now we pray over every gift as a family.",
    },
    {
      name: "The Laurent Family",
      location: "Lyon, France",
      story:
        "After a job loss we kept tithing from what remained. Friends from church helped us unexpectedly for months. We learned generosity is a circle, not a one-way road.",
    },
  ],
  church: [
    {
      name: "Grace Fellowship",
      location: "Mombasa, Kenya",
      story:
        "Our congregation committed to tithing for a year. We cleared the building debt, started a feeding programme, and now support three missionaries.",
    },
    {
      name: "Women of Hope Group",
      location: "Dar es Salaam, Tanzania",
      story:
        "Our small group pooled offerings beyond the tithe to sponsor school fees. Fifteen girls are now in secondary school because of cheerful giving.",
    },
  ],
};

export const givingSongs = {
  hymns: [
    { title: "Take My Life and Let It Be", author: "Frances R. Havergal", year: "1874", line: "Take my silver and my gold, not a mite would I withhold" },
    { title: "We Give Thee But Thine Own", author: "William W. How", year: "1858", line: "Whate'er the gift may be, all that we have is Thine alone" },
    { title: "Count Your Blessings", author: "Johnson Oatman Jr.", year: "1897", line: "Count your many blessings, name them one by one" },
    { title: "All to Jesus I Surrender", author: "Judson W. Van DeVenter", year: "1896", line: "All to Him I freely give" },
  ],
  worship: [
    { title: "Give Thanks", author: "Henry Smith", year: "1978", line: "Give thanks with a grateful heart" },
    { title: "The Heart of Worship", author: "Matt Redman", year: "1997", line: "I'll bring You more than a song" },
    { title: "Goodness of God", author: "Bethel Music", year: "2018", line: "All my life You have been faithful" },
    { title: "Firm Foundation (He Won't)", author: "Cody Carnes", year: "2021", line: "I've still got joy in chaos, I've got peace that makes no sense" },
  ],
};

export const scriptures = [
  { ref: "Malachi 3:10", text: "Bring the whole tithe into the storehouse, that there may be food in my house. Test me in this, says the LORD Almighty, and see if I will not throw open the floodgates of heaven.", theme: "Tithe" },
  { ref: "Genesis 14:20", text: "Then Abram gave him a tenth of everything.", theme: "Tithe" },
  { ref: "Leviticus 27:30", text: "A tithe of everything from the land, whether grain from the soil or fruit from the trees, belongs to the LORD; it is holy to the LORD.", theme: "Tithe" },
  { ref: "Proverbs 3:9-10", text: "Honor the LORD with your wealth, with the firstfruits of all your crops; then your barns will be filled to overflowing.", theme: "Firstfruits" },
  { ref: "Matthew 23:23", text: "You give a tenth of your spices... But you have neglected the more important matters of the law — justice, mercy and faithfulness. You should have practiced the latter, without neglecting the former.", theme: "Beyond" },
  { ref: "2 Corinthians 9:7", text: "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.", theme: "Beyond" },
  { ref: "Luke 6:38", text: "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap.", theme: "Beyond" },
  { ref: "Acts 20:35", text: "It is more blessed to give than to receive.", theme: "Beyond" },
];

export const faqs = [
  { q: "Is tithing still required for Christians today?", a: "Tithing appears before the Law (Abraham, Genesis 14) and Jesus affirmed it (Matthew 23:23). Many believers see the tithe as a timeless principle of honoring God first, while the New Testament emphasizes giving generously and cheerfully from the heart." },
  { q: "Should I tithe on my gross or net income?", a: "Scripture speaks of the 'firstfruits' and the 'increase' without specifying gross or net. Many give on gross as a matter of putting God first. Pray, decide in your heart, and be consistent (2 Corinthians 9:7)." },
  { q: "Where should my tithe go?", a: "Malachi 3:10 speaks of the storehouse — commonly understood as the local church where you are fed spiritually. Offerings beyond the tithe can support missions, the poor, and other ministries." },
  { q: "What is the difference between a tithe and an offering?", a: "The tithe is the first 10% returned to God. Offerings are freewill gifts given above the tithe, prompted by gratitude, need, or the leading of the Holy Spirit." },
  { q: "Can I tithe if I am in debt?", a: "Yes. Tithing is about trust and priority, not surplus. Combine faithful giving with a disciplined budget and a debt-repayment plan, and seek counsel if you are struggling." },
  { q: "Does God promise to make me rich if I tithe?", a: "God promises to provide and bless (Malachi 3:10, Philippians 4:19), but blessing is not always financial. Giving is an act of worship, not a transaction to earn wealth." },
];

export const prayers = [
  {
    title: "Prayer Before Giving the Tithe",
    text: "Heavenly Father, everything I have comes from You. I bring the first tenth of my increase as an act of worship and trust. Receive it, bless it, and use it to build Your kingdom. Guard my heart from fear and greed. In Jesus' name, Amen.",
  },
  {
    title: "Prayer for a Cheerful, Generous Heart",
    text: "Lord, make me a cheerful giver. Open my eyes to the needs around me and loosen my grip on what I hold. Let my generosity reflect Your generosity toward me in Christ. Amen.",
  },
  {
    title: "Intercession for Those Struggling to Give",
    text: "Father, we lift up everyone who wants to give but feels trapped by debt, job loss, or fear. Provide for their needs, give them wisdom with their resources, and let them see Your faithfulness. Amen.",
  },
  {
    title: "Blessing Over Offerings Received",
    text: "Lord, bless every gift brought to Your house today. Multiply it like the loaves and fishes. Let it feed the hungry, send the gospel, and strengthen Your church. Remember each giver with grace. Amen.",
  },
];
