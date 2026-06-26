/*==================================================
PROJECT XJ
Happy 25th Birthday, Xiu Jin 🤍

messages.js

All story content is stored here.
Nothing should be hardcoded in script.js.
==================================================*/

"use strict";

/*==================================================
TOTAL STORIES
==================================================*/

const TOTAL_STORIES = 10;

/*==================================================
STORIES
==================================================*/

const stories = [

{
    chapter: "Chapter One",

    title: "The Little Boy With The Brightest Smile",

    quote:
        "Long before I knew your name, your smile was already brightening someone's day.",

    image:
        "assets/images/story1.jpg",

    caption:
        "The beginning of your beautiful story.",

    description:
`This is where everything began.

A little boy with bright eyes, an innocent heart, and a smile that could brighten even the ordinary days.
I wasn't there to witness these moments, but somehow looking at this picture makes me smile too.
It's amazing to think that the little boy in this photo would one day grow into the person who would become so special to me.

Happy Birthday to every version of you, especially this one.`
},

{
    chapter: "Chapter One",

    title: "Where Little Dreams Began",

    quote:
        "Every grown-up was once a child with countless dreams.",

    image:
        "assets/images/story2.jpg",

    caption:
        "Tiny dreams. Endless possibilities.",

    description:
`Looking at this picture makes me wonder what little Xiu Jin dreamed about.
Maybe you imagined becoming someone incredible.
Maybe you simply wanted to have fun every single day.
Whatever those dreams were, they slowly shaped the wonderful person you are today.

I wish I could tell that little boy that one day, someone far away would be incredibly thankful he existed.`
},

{
    chapter: "Chapter One",

    title: "A Smile That Never Changed",

    quote:
        "Some smiles never lose their warmth.",

    image:
        "assets/images/story3.jpg",

    caption:
        "Still the same precious smile.",

    description:
`Even though years have passed, one thing never really changed.

Your smile.

There's something comforting about it.

It reminds me that no matter how much life changes us, some of the most beautiful parts of us stay exactly the same.

I'm really grateful I get to see that smile today, even if it's through a screen.`
},

{
    chapter: "Chapter One",

    title: "Growing Up",

    quote:
        "Every year quietly shaped the person you are today.",

    image:
        "assets/images/story4.jpg",

    caption:
        "One step closer to the person I know today.",

    description:
`Growing up isn't always easy.
There are good days, difficult days, lessons, mistakes, victories, and countless moments that slowly build someone's character.

I may not know every chapter of your story, but I'm thankful every experience led you to become the kind, caring, and genuine person I know today.`
},

{
    chapter: "Chapter One",

    title: "Quiet Comfort",

    quote:
        "Sometimes the simplest moments become our favorite memories.",

    image:
        "assets/images/story5.jpg",

    caption:
        "Comfort looks good on you.",

    description:
`This photo feels peaceful.

No special occasion.
No grand adventure.
Just you being yourself.

One thing I've learned is that happiness isn't always found in extraordinary moments.

Sometimes it's simply being able to see your face after a long day.

Those little moments have become some of my favorites.`
},
{
    chapter: "Chapter One",

    title: "The Gentle Soul I Admire",

    quote:
        "You don't have to be extraordinary to leave an extraordinary impression.",

    image:
        "assets/images/story6.jpg",

    caption:
        "One of my favorite versions of you.",

    description:
`There is something incredibly comforting about simply seeing you being yourself.

You don't have to pretend.
You don't have to impress anyone.
Just being you is already enough.

One of the things I admire most is how gentle your heart is.
The more I get to know you, the more grateful I become that our paths somehow crossed.

I'm really thankful that life introduced me to you.`
},

{
    chapter: "Chapter One",

    title: "The Person I Was Lucky Enough To Meet",

    quote:
        "Out of billions of people, somehow our paths crossed.",

    image:
        "assets/images/story7.jpg",

    caption:
        "One meeting changed everything.",

    description:
`There are so many people in this world.

Yet somehow...

I met you.

I still think that's one of the luckiest things that has happened to me. Even though we live far apart, you've become someone I genuinely look forward to talking to every day.

Distance may separate us physically, but you've found a place very close to my heart.`
},

{
    chapter: "Chapter One",

    title: "The Smile That Reaches Me From Afar",

    quote:
        "Some smiles travel thousands of kilometers.",

    image:
        "assets/images/story8.jpg",

    caption:
        "My favorite notification is still you.",

    description:
`Sometimes all it takes is one photo from you to make my entire day better.

It's amazing how someone can bring so much comfort without even being in the same place.

Whenever I see you smile, I find myself smiling too.
I hope one day I'll get to see that smile in person instead of through a screen.

Until then, I'll happily treasure every picture you send me.`
},

{
    chapter: "Chapter One",

    title: "Twenty-Five Years Of Becoming You",

    quote:
        "Every year made you into the wonderful person you are today.",

    image:
        "assets/images/story9.jpg",

    caption:
        "Happy 25th Birthday.",

    description:
`Today isn't just another birthday.

It's the celebration of twenty-five wonderful years that shaped the person I care about so much.

Every experience,
every challenge,
every lesson,
every happy memory...

They all led you here.

And I'm grateful that I get to know this version of you.

Happy 25th Birthday, Xiu Jin.

I'm so proud of the person you've become.`
},

{
    chapter: "Chapter One",

    title: "Our Story Is Only Beginning",

    quote:
        "The best chapters haven't been written yet.",

    image:
        "assets/images/story10.jpg",

    caption:
        "One day, let's recreate our puzzle picture for real.",

    description:
`I wasn't there for the first twenty-five years of your life.

I didn't get to meet the little boy in these photos.

But I'm grateful that I get to know the amazing person you've become today.

Even though we've never met in person, you've already become someone incredibly important to me.

I hope that one day we'll finally stand beside each other,
take real photos together,
make real memories together,
and laugh about how this scrapbook began.

Until then...

I'll continue cheering for you,
believing in you,
and appreciating every moment we get to share.

Happy Birthday, my favorite person.

This is only the beginning of our story. 🤍`
}
];


/*==================================================
25 REASONS
==================================================*/

const reasons = [

    "Because your smile can brighten even my toughest days.",
    "Because you always make me feel heard.",
    "Because you're genuinely kind.",
    "Because talking to you never feels like a chore.",
    "Because you make distance feel a little smaller.",
    "Because you always make me laugh.",
    "Because you're thoughtful in ways you don't even realize.",
    "Because you're someone I can be myself around.",
    "Because your voice is comforting.",
    "Because your happiness matters to me.",
    "Because you're hardworking.",
    "Because you're patient with me.",
    "Because you always encourage me.",
    "Because you have the cutest smile.",
    "Because you're incredibly handsome.",
    "Because you're someone I admire.",
    "Because you make ordinary days feel special.",
    "Because I always look forward to hearing from you.",
    "Because you've become an important part of my life.",
    "Because you're worth waiting for.",
    "Because you inspire me to become better.",
    "Because you make me feel safe.",
    "Because you make my heart happy.",
    "Because meeting you changed my life.",
    "Because you're simply... you. 🤍"

];
/*==================================================
BIRTHDAY LETTER
==================================================*/

const birthdayLetter = `
My Dearest Xiu Jin,

Happy 25th Birthday. 🤍

Before anything else, I just want to say thank you.

Thank you for existing.
Thank you for being born twenty-five years ago.
Thank you for becoming the person you are today.

Sometimes I find myself wondering how life managed to bring two people from different places together.

Out of all the people in this world, somehow I met you.

And I'm really grateful that I did.

I know we haven't met in person yet.

We don't have photos together.

We haven't gone on dates.

We haven't celebrated birthdays side by side.

But despite all of that, you've already become someone incredibly important to me.

You make ordinary days feel brighter.

You make me smile without even trying.

You give me comfort even from thousands of kilometers away.

I hope you know how much I appreciate every conversation we've had, every laugh we've shared, every late-night message, every call, and every little moment that brought us closer.

Looking through your childhood photos while making this scrapbook made me realize something.

I didn't know the little boy in those pictures.

I wasn't there for your first birthday.

Or your tenth.

Or your eighteenth.

But I'm thankful that I get to know the wonderful person those years created.

You're kind.

You're thoughtful.

You're funny.

You're hardworking.

You're caring in ways you probably don't even realize.

Those are only a few of the reasons why you're so special to me.

As you celebrate your twenty-fifth birthday, I hope this new chapter brings you good health, happiness, exciting opportunities, unforgettable memories, and countless reasons to smile.

I hope you continue chasing your dreams without ever doubting yourself.

I hope you always remember how valuable you are.

And I hope one day we'll finally meet.

When that day comes, let's recreate the picture from the puzzle.

Except this time...

it won't be an illustration.

It'll be a real memory.

Until then, I'll continue cheering for you from afar, believing in you, supporting you, and appreciating every moment we get to spend together.

Thank you for letting me become part of your life.

Happy 25th Birthday, Xiu Jin.

I'm so proud of the person you've become.

And I'm excited for all the memories we still have yet to create.

With all my love,

Jane 🤍
`;


/*==================================================
MEMORY JAR
==================================================*/

const jarMessages = [

"Every day with you becomes one of my favorite memories.",

"I still smile whenever I see your name appear on my screen.",

"I hope today reminds you how loved you are.",

"If I could, I'd celebrate your birthday beside you.",

"I'll never get tired of hearing your voice.",

"You're my favorite notification.",

"I'm proud of everything you've accomplished.",

"Distance is only temporary. Our memories will last much longer.",

"One day we'll laugh about how far apart we used to be.",

"You deserve all the happiness this world can offer.",

"I secretly save my favorite photos of you.",

"Thank you for always making me smile.",

"I wonder what our first selfie together will look like.",

"You make ordinary days feel extraordinary.",

"I can't wait until we finally meet.",

"Happy Birthday, my favorite person. 🤍"

];


/*==================================================
SECRET MESSAGES
==================================================*/

const secretMessages = [

"One day, let's recreate our puzzle picture for real. 🤍",

"Distance introduced us. One day, life will let us meet.",

"Thank you for becoming my favorite chapter.",

"The best memories are still waiting for us.",

"I hope this scrapbook becomes the first of many gifts I'll get to give you."

];


/*==================================================
ACHIEVEMENTS
==================================================*/

const achievements = [

{
    id:"story",
    title:"Our Story Begins",
    description:"Completed the scrapbook story."
},

{
    id:"puzzle",
    title:"Memory Restored",
    description:"Finished the birthday puzzle."
},

{
    id:"video",
    title:"Movie Time",
    description:"Finished watching the birthday video."
},

{
    id:"reasons",
    title:"25 Little Reasons",
    description:"Opened every envelope."
},

{
    id:"letter",
    title:"Heart To Heart",
    description:"Read the birthday letter."
},

{
    id:"memory",
    title:"Jar Full Of Memories",
    description:"Read every memory jar note."
},

{
    id:"gallery",
    title:"Picture Perfect",
    description:"Viewed every gallery photo."
},

{
    id:"secret",
    title:"One More Surprise",
    description:"Discovered the secret ending."
}

];
/*==================================================
GALLERY
==================================================*/

const gallery = [

{
    image:"assets/images/gallery1.jpg",
    caption:"One of my favorite smiles."
},

{
    image:"assets/images/gallery2.jpg",
    caption:"You'll always look handsome to me."
},

{
    image:"assets/images/gallery3.jpg",
    caption:"A smile that makes my day brighter."
},

{
    image:"assets/images/gallery4.jpg",
    caption:"Growing into someone wonderful."
},

{
    image:"assets/images/gallery5.jpg",
    caption:"Comfort looks good on you."
},

{
    image:"assets/images/gallery6.jpg",
    caption:"One of my favorite photos."
},

{
    image:"assets/images/gallery7.jpg",
    caption:"The person who became my favorite chapter."
},

{
    image:"assets/images/gallery8.jpg",
    caption:"Even from afar, you make me smile."
},

{
    image:"assets/images/gallery9.jpg",
    caption:"Happy 25th Birthday. 🤍"
},

{
    image:"assets/images/gallery10.jpg",
    caption:"Until we finally meet."
}

];
