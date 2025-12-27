// Daily Practice - Vanilla JavaScript logic
// ----------------------------------------
// This script:
// 1. Picks one question for the current day.
// 2. Lets the student type an answer and check it.
// 3. Shows friendly feedback and an explanation.
// 4. Tracks a daily streak using localStorage.

// Array of sample questions. You can edit these or add more.
// Each question has: prompt (string), answer (string), explanation (string).
const questions = [
  {
    prompt:
      "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I? (One word.)",
    answer: "echo",
    explanation:
      "An echo is a sound that seems to reply back. It has no mouth or ears, and you often hear it when sound bounces in places like canyons or tunnels.",
  },
  {
    prompt:
      "The more of me you take, the more you leave behind. What am I? (One word, plural.)",
    answer: "footsteps",
    explanation:
      "When you walk, you are taking steps, but those same steps are what you leave as you move forward.",
  },
  {
    prompt:
      "What has keys but can't open locks, and is used to play music? (One word.)",
    answer: "piano",
    explanation:
      "A piano has many keys you press to make notes, but they don't open any locks.",
  },
  {
    prompt:
      "I'm full of holes but I still hold water. What am I? (One word.)",
    answer: "sponge",
    explanation:
      "A sponge looks full of holes, but those holes let it soak up and hold water.",
  },
  {
    prompt:
      "What goes up but never comes back down? (One word.)",
    answer: "age",
    explanation:
      "As time passes, your age only increases; it never goes backward.",
  },
  {
    prompt:
      "What has to be broken before you can use it? (One word.)",
    answer: "egg",
    explanation:
      "You usually crack or break an egg before you can cook and eat what's inside.",
  },
  {
    prompt:
      "I’m tall when I’m young, and I’m short when I’m old. What am I? (One word.)",
    answer: "candle",
    explanation:
      "A candle starts tall, but as it burns, it gets shorter and shorter.",
  },
  {
    prompt:
      "What month of the year has 28 days? (One word.)",
    answer: "all",
    explanation:
      "Every month has at least 28 days, not just February.",
  },
  {
    prompt:
      "What is full of holes but still holds air, and you play with it outside? (One word.)",
    answer: "net",
    explanation:
      "A net has many holes but can still catch balls or fish because of its shape.",
  },
  {
    prompt:
      "What kind of room has no doors or windows and can be eaten? (One word.)",
    answer: "mushroom",
    explanation:
      "A mushroom ends with the word 'room' but is actually a type of food you can eat.",
  },
  {
    prompt:
      "I have branches but no fruit, trunk, or leaves. What am I? (Two words, no spaces.)",
    answer: "bank",
    explanation:
      "A bank has 'branches' as locations, but it’s not a tree and has no leaves or fruit.",
  },
  {
    prompt:
      "What can travel around the world while staying in a corner? (One word.)",
    answer: "stamp",
    explanation:
      "A postage stamp sits in the corner of an envelope but can go anywhere in the world.",
  },
  {
    prompt:
      "What gets wetter the more it dries? (One word.)",
    answer: "towel",
    explanation:
      "A towel dries you off, but as it does, it absorbs water and becomes wetter itself.",
  },
  {
    prompt:
      "I shave every day, but my beard stays the same. Who am I? (One word.)",
    answer: "barber",
    explanation:
      "A barber shaves other people every day, not his own beard.",
  },
  {
    prompt:
      "What has one eye but cannot see? (One word.)",
    answer: "needle",
    explanation:
      "A needle has an 'eye' where the thread goes, but it can't actually see.",
  },
  {
    prompt:
      "What belongs to you but other people use it more than you do? (One word.)",
    answer: "name",
    explanation:
      "Other people say your name when they talk to or about you, often more than you say it yourself.",
  },
  {
    prompt:
      "I’m light as a feather, yet the strongest person can’t hold me for long. What am I? (One word.)",
    answer: "breath",
    explanation:
      "Your breath has almost no weight, but you can only hold it for a short time.",
  },
  {
    prompt:
      "What can you catch but not throw? (One word.)",
    answer: "cold",
    explanation:
      "You can 'catch' a cold when you get sick, but you can't really throw it like a ball.",
  },
  {
    prompt:
      "What kind of band never plays music but holds things together? (One word.)",
    answer: "rubberband",
    explanation:
      "A rubber band isn't a music group; it's a stretchy loop used to hold items together.",
  },
  {
    prompt:
      "You see me once in June, twice in November, and not at all in May. What am I? (One letter.)",
    answer: "e",
    explanation:
      "The letter 'e' appears once in 'June', twice in 'November', and not in 'May'.",
  },
  {
    prompt:
      "I have hands but I cannot clap. What am I? (One word.)",
    answer: "clock",
    explanation:
      "A clock has 'hands' that point to numbers, but it can’t clap like a person.",
  },
  {
    prompt:
      "What has a head and a tail but no body? (One word.)",
    answer: "coin",
    explanation:
      "A coin has a 'heads' side and a 'tails' side, but it has no body.",
  },
  {
    prompt:
      "What gets bigger the more you take away from it? (One word.)",
    answer: "hole",
    explanation:
      "When you dig or remove dirt from a hole, the hole itself becomes larger.",
  },
  {
    prompt:
      "What runs but never walks, has a bed but never sleeps, and has a mouth but never eats? (One word.)",
    answer: "river",
    explanation:
      "We say a river 'runs', has a riverbed, and a mouth where it meets another body of water.",
  },
  {
    prompt:
      "What can fill a room but takes up no physical space? (One word.)",
    answer: "light",
    explanation:
      "Light can brighten an entire room, but it doesn’t have solid shape or mass like furniture.",
  },
  {
    prompt:
      "What has many teeth but can’t bite? (One word.)",
    answer: "comb",
    explanation:
      "A comb has many little 'teeth' to straighten hair, but it doesn’t bite.",
  },
  {
    prompt:
      "What kind of tree can you carry in your hand? (One word.)",
    answer: "palm",
    explanation:
      "A palm tree and the palm of your hand share the same name, and your hand can 'carry' the word.",
  },
  {
    prompt:
      "What has a neck but no head, and is often used at the dinner table? (One word.)",
    answer: "bottle",
    explanation:
      "A bottle has a neck and body, but no real head.",
  },
  {
    prompt:
      "What goes through cities and fields but never moves? (One word, plural.)",
    answer: "roads",
    explanation:
      "Roads spread across cities, towns, and fields, but the roads themselves stay in place.",
  },
  {
    prompt:
      "I’m not alive, but I grow; I don’t have lungs, but I need air; I don’t have a mouth, but water kills me. What am I? (One word.)",
    answer: "fire",
    explanation:
      "Fire grows when it has fuel and air, but water can put it out.",
  },
  {
    prompt:
      "What invention lets you look right through a wall? (One word.)",
    answer: "window",
    explanation:
      "A window is part of a wall that is clear, letting you see through it.",
  },
  {
    prompt:
      "What has legs but doesn’t walk, and is often around a table? (One word.)",
    answer: "chair",
    explanation:
      "Chairs have legs to stand on but do not walk.",
  },
  {
    prompt:
      "Where does Friday come before Thursday? (One word.)",
    answer: "dictionary",
    explanation:
      "In a dictionary, words are in alphabetical order, so 'Friday' appears before 'Thursday'.",
  },
  {
    prompt:
      "What building has the most stories? (One word.)",
    answer: "library",
    explanation:
      "A library is full of stories in its books, even if it doesn't have many floors.",
  },
  {
    prompt:
      "What has an eye but cannot see, and is part of a storm? (One word.)",
    answer: "hurricane",
    explanation:
      "A hurricane has an 'eye' at its center, but it isn't a living thing that can see.",
  },
  {
    prompt:
      "What has a bottom at the top? (One word.)",
    answer: "leg",
    explanation:
      "The 'bottom' is another word for your backside, and it sits at the top of your legs.",
  },
  {
    prompt:
      "What has ears but cannot hear, and grows in a field? (One word.)",
    answer: "corn",
    explanation:
      "Corn plants have 'ears' of corn, but they can’t hear sounds.",
  },
  {
    prompt:
      "What has many rings but no fingers? (One word.)",
    answer: "tree",
    explanation:
      "When you cut across a tree trunk, you can see many rings that show its age.",
  },
  {
    prompt:
      "What has words but never speaks? (One word.)",
    answer: "book",
    explanation:
      "A book is full of words, but it doesn't talk on its own.",
  },
  {
    prompt:
      "I can fly without wings. I can cry without eyes. Wherever I go, darkness follows me. What am I? (One word.)",
    answer: "cloud",
    explanation:
      "A cloud moves across the sky, brings rain like 'tears', and can block sunlight to make it darker.",
  },
  {
    prompt:
      "What has a face and two hands, but no arms or legs? (One word.)",
    answer: "clock",
    explanation:
      "A clock has a face and hands that point to numbers, but no limbs.",
  },
  {
    prompt:
      "I am always hungry, I must always be fed. The finger I touch will soon turn red. What am I? (One word.)",
    answer: "fire",
    explanation:
      "Fire needs fuel to keep going, and it can burn skin and turn it red.",
  },
  {
    prompt:
      "What has cities, mountains, and rivers, but no people or animals? (One word.)",
    answer: "map",
    explanation:
      "A map can show cities, mountains, and rivers on paper or a screen, but they aren’t real places.",
  },
  {
    prompt:
      "I’m not a bird, but I can fly in the sky. I’m not a river, but I’m full of water. What am I? (One word.)",
    answer: "cloud",
    explanation:
      "Clouds float in the sky and are made of tiny drops of water, but they are not birds or rivers.",
  },
  {
    prompt:
      "What has four wheels and flies? (One word.)",
    answer: "garbagetruck",
    explanation:
      "This is a joke riddle: a garbage truck has four wheels and carries garbage, which attracts flies.",
  },
  {
    prompt:
      "What can you break, even if you never pick it up or touch it? (One word.)",
    answer: "promise",
    explanation:
      "You can 'break' a promise by not doing what you said, even though it isn’t a physical object.",
  },
  {
    prompt:
      "What kind of coat is always wet when you put it on? (Two words, no spaces.)",
    answer: "paintcoat",
    explanation:
      "A 'coat of paint' is wet when you first put it on a wall or object.",
  },
  {
    prompt:
      "What can you hold in your left hand but not in your right hand? (Two words.)",
    answer: "right hand",
    explanation:
      "You can hold your right hand with your left, but you can’t hold your right hand in itself.",
  },
  {
    prompt:
      "What has many keys but can’t listen to the locks they open, and fits on a keyring? (Two words.)",
    answer: "key chain",
    explanation:
      "A key chain can hold many keys, but it doesn't hear or understand anything.",
  },
  {
    prompt:
      "What can’t talk but will reply when spoken to, by bouncing your voice back? (One word.)",
    answer: "echo",
    explanation:
      "An echo is the sound of your own voice bouncing back from a surface.",
  },
  {
    prompt:
      "I’m always in front of you but can’t be seen. What am I? (One word.)",
    answer: "future",
    explanation:
      "Your future lies ahead of you but you can’t see it.",
  },
  {
    prompt:
      "What goes up and down but never actually moves? (Two words.)",
    answer: "staircase",
    explanation:
      "People go up and down a staircase, but the stairs themselves stay in one place.",
  },
  {
    prompt:
      "The more you take of this, the more you leave behind. What is it? (One word, plural.)",
    answer: "footsteps",
    explanation:
      "Each step you take adds to the trail of steps you leave behind.",
  },
  {
    prompt:
      "I’m always running, but I never get tired or move from my spot. What am I? (One word.)",
    answer: "clock",
    explanation:
      "We say a clock is 'running' as time passes, even though it doesn’t go anywhere.",
  },
  {
    prompt:
      "What has one head, one foot, and four legs? (One word.)",
    answer: "bed",
    explanation:
      "A bed has a headboard (head), a footboard (foot), and usually four legs.",
  },
  {
    prompt:
      "What comes down but never goes up? (One word.)",
    answer: "rain",
    explanation:
      "Rain falls from the sky to the ground and doesn’t go back up as rain.",
  },
  {
    prompt:
      "What can be cracked, made, told, and played? (One word.)",
    answer: "joke",
    explanation:
      "You can crack a joke, make a joke, tell a joke, or play a joke on someone.",
  },
  {
    prompt:
      "What kind of tree can fit in your hand and is found on your body? (One word.)",
    answer: "palm",
    explanation:
      "The palm of your hand shares its name with the palm tree.",
  },
  {
    prompt:
      "What is always in front of you but can never be reached or touched? (One word.)",
    answer: "horizon",
    explanation:
      "The horizon looks like a line in front of you, but you can’t actually reach it.",
  },
  {
    prompt:
      "What has a ring but no finger, and often makes a sound? (One word.)",
    answer: "phone",
    explanation:
      "A phone 'rings' when someone calls, but it doesn’t have fingers.",
  },
  {
    prompt:
      "What goes around all the time but never actually moves from its place on your wall? (One word.)",
    answer: "clock",
    explanation:
      "A clock's hands go around and around, but the clock stays fixed to the wall.",
  },
  {
    prompt:
      "What has a head like a cat, feet like a cat, a tail like a cat, but isn’t a cat? (One word.)",
    answer: "kitten",
    explanation:
      "A kitten is a young cat, not exactly the same as an adult cat.",
  },
  {
    prompt:
      "What can be long or short, can be grown or bought, and can be painted or left natural? (One word.)",
    answer: "hair",
    explanation:
      "Hair can grow over time, be cut short, and can be dyed or left natural.",
  },
  {
    prompt:
      "What comes once in a minute, twice in a moment, but never in a thousand years? (One letter.)",
    answer: "m",
    explanation:
      "The letter 'm' appears once in 'minute', twice in 'moment', and not in 'a thousand years'.",
  },
  {
    prompt:
      "What can you see in the water that never gets wet? (One word.)",
    answer: "reflection",
    explanation:
      "You can see your reflection on the surface of the water, but the reflection itself isn’t a thing that gets wet.",
  },
  {
    prompt:
      "What has a head and a tail, is brown, and has no legs? (One word.)",
    answer: "penny",
    explanation:
      "A penny is a brown coin with a heads side and a tails side, but no legs.",
  },
  {
    prompt:
      "What can you keep after giving it to someone? (One word.)",
    answer: "word",
    explanation:
      "When you give someone your word (a promise), you still keep it by staying true to it.",
  },
  {
    prompt:
      "What has a spine but no bones, and holds many stories? (One word.)",
    answer: "book",
    explanation:
      "Books have a spine that holds the pages together and are full of stories.",
  },
  {
    prompt:
      "What flies forever, rests never? (One word.)",
    answer: "time",
    explanation:
      "We say time 'flies' because it passes quickly and never stops.",
  },
  {
    prompt:
      "What gets sharper the more you use it, and is inside your head? (One word.)",
    answer: "mind",
    explanation:
      "The more you think and learn, the sharper and stronger your mind becomes.",
  },
  {
    prompt:
      "What can go up a chimney down, but can’t go down a chimney up? (One word.)",
    answer: "umbrella",
    explanation:
      "An umbrella can go up a chimney when it’s closed, but not when it’s open.",
  },
  {
    prompt:
      "What do you throw out when you want to use it, but take in when you don’t want to use it anymore? (One word.)",
    answer: "anchor",
    explanation:
      "You throw an anchor out of a boat to use it, and pull it in when you’re done.",
  },
  {
    prompt:
      "What gets whiter the dirtier it gets? (One word.)",
    answer: "chalkboard",
    explanation:
      "A chalkboard (or blackboard) looks whiter the more chalk dust and writing you put on it.",
  },
  {
    prompt:
      "What can you hear but never see, and only exists when it is made? (One word.)",
    answer: "sound",
    explanation:
      "Sound is something you hear when vibrations reach your ears, but you can't see it.",
  },
  {
    prompt:
      "What kind of cup doesn’t hold water but wins games? (One word.)",
    answer: "trophy",
    explanation:
      "A championship 'cup' or trophy is a prize, not a drinking cup.",
  },
  {
    prompt:
      "What can fill your mind but never weighs anything? (One word.)",
    answer: "knowledge",
    explanation:
      "Knowledge fills your mind with ideas and facts, but it doesn’t add physical weight.",
  },
  {
    prompt:
      "What can you open with no hands and no key? (One word.)",
    answer: "mouth",
    explanation:
      "You open your mouth using muscles, not with a key or your hands.",
  },
  {
    prompt:
      "What has four fingers and a thumb but is not alive? (One word.)",
    answer: "glove",
    explanation:
      "A glove has spaces shaped like fingers and a thumb but is just an object.",
  },
  {
    prompt:
      "I have a tail and a head, but no body. What am I? (One word.)",
    answer: "coin",
    explanation:
      "A coin has a 'heads' side and a 'tails' side, but nothing we would call a body.",
  },
  {
    prompt:
      "What has roots that nobody sees, is taller than trees, and up, up it goes but never grows? (One word.)",
    answer: "mountain",
    explanation:
      "A mountain has a base like roots and towers over trees, but it isn’t alive and doesn’t grow like a plant.",
  },
  {
    prompt:
      "What has a heart that doesn’t beat? (One word.)",
    answer: "artichoke",
    explanation:
      "We call the center of an artichoke its 'heart', but it doesn’t beat like an animal heart.",
  },
  {
    prompt:
      "What has a bed but never sleeps and can overflow? (One word.)",
    answer: "river",
    explanation:
      "A river has a riverbed and can overflow its banks when there is too much water.",
  },
  {
    prompt:
      "What can run but can’t walk, and sometimes sings without a mouth? (One word.)",
    answer: "water",
    explanation:
      "Water can 'run' in a stream and make a singing or bubbling sound as it moves.",
  },
  {
    prompt:
      "What has a lock but no key, and is found on your face? (One word.)",
    answer: "hair",
    explanation:
      "A 'lock of hair' is a small piece of hair, not a lock with a metal key.",
  },
  {
    prompt:
      "What flies without wings and can freeze time in a picture? (One word.)",
    answer: "camera",
    explanation:
      "A camera doesn’t have wings, but it can capture a flying moment and freeze it in a photo.",
  },
  {
    prompt:
      "What is yours, but people use it more than you do, especially when they meet you? (One word.)",
    answer: "name",
    explanation:
      "Other people say your name often when they talk to or about you.",
  },
  {
    prompt:
      "What has a mouth but doesn’t eat, and a bank but doesn’t keep money? (One word.)",
    answer: "river",
    explanation:
      "A river has a mouth where it meets a larger body of water, and riverbanks along its sides.",
  },
  {
    prompt:
      "What has a beginning but no end, and is used every day to measure things? (One word.)",
    answer: "number",
    explanation:
      "Numbers go on forever; there is no largest number, so the sequence never ends.",
  },
  {
    prompt:
      "What has wings and can fly, but is not a bird and is often made of paper? (One word.)",
    answer: "airplane",
    explanation:
      "Paper airplanes and real airplanes have wings and fly but they are not birds.",
  },
  {
    prompt:
      "What has stripes and no skin, and helps you stay in your lane? (One word, plural.)",
    answer: "lines",
    explanation:
      "Painted lines on roads look like stripes and help cars stay in the correct lane.",
  },
  {
    prompt:
      "What has a voice but never speaks on its own, only when someone uses it? (One word.)",
    answer: "instrument",
    explanation:
      "A musical instrument can make a voice-like sound, but only when someone plays it.",
  },
  {
    prompt:
      "What can be cracked, written, told, and made, but is not an egg? (One word.)",
    answer: "joke",
    explanation:
      "The phrase 'crack a joke' uses 'crack' in a playful way, and we also write, tell, and make jokes.",
  },
  {
    prompt:
      "What gets broken if you don’t keep it, and is often made with words? (One word.)",
    answer: "promise",
    explanation:
      "A promise is something you make with words and 'break' when you don’t follow through.",
  },
  {
    prompt:
      "What has no beginning, middle, or end, but is always complete? (One word.)",
    answer: "circle",
    explanation:
      "A circle is a shape where every point is the same distance from the center, and it loops forever.",
  },
  {
    prompt:
      "What rises in the morning and rests at night but is not alive? (One word.)",
    answer: "sun",
    explanation:
      "We say the sun 'rises' and 'sets', even though the Earth is what is moving.",
  },
  {
    prompt:
      "What can be opened, closed, cracked, and played, and is part of your body? (One word.)",
    answer: "eye",
    explanation:
      "You can open and close your eyes, and 'eye' can be used in phrases like 'playing eye tricks'.",
  },
  {
    prompt:
      "What begins with T, ends with T, and has T in it? (One word.)",
    answer: "teapot",
    explanation:
      "The word 'teapot' starts with 'T', ends with 'T', and holds tea inside it.",
  },
  {
    prompt:
      "What word is spelled wrong in every dictionary? (One word.)",
    answer: "wrong",
    explanation:
      "The word 'wrong' is spelled as 'wrong' in every dictionary, which is the joke.",
  },
  {
    prompt:
      "What can be taken before you get it, and is checked by a doctor? (One word.)",
    answer: "temperature",
    explanation:
      "A doctor takes your temperature before giving a diagnosis.",
  },
  {
    prompt:
      "What is always hungry and must be fed, but if you give it water, it will soon be dead? (One word.)",
    answer: "fire",
    explanation:
      "Fire needs fuel to keep burning, and water puts it out.",
  },
  {
    prompt:
      "What does not live but can die if it is not fed by attention, and grows when you talk about it? (One word.)",
    answer: "rumor",
    explanation:
      "A rumor spreads and 'grows' when people repeat it, and can die out if people stop talking about it.",
  },
  {
    prompt:
      "What doesn’t ask questions but is often answered? (One word.)",
    answer: "door",
    explanation:
      "You answer a knock at the door, even though the door never asks a question.",
  },
  {
    prompt:
      "What begins with an E, ends with an E, but usually contains only one letter? (One word.)",
    answer: "envelope",
    explanation:
      "An envelope starts and ends with 'e' and often holds one letter.",
  },
  {
    prompt:
      "What must be kept after it is given, and shows you are honest? (One word.)",
    answer: "promise",
    explanation:
      "You should keep a promise once you give it to someone.",
  },
  {
    prompt:
      "What gets higher the more you take away from it, like a pile of sand? (One word.)",
    answer: "hole",
    explanation:
      "Digging deeper in one spot makes the sides of the hole higher compared to the bottom.",
  },
  {
    prompt:
      "I am measured in hours, but I serve you by dying. I’m quick when I’m thin and slow when I’m fat. The wind is my enemy. What am I? (One word.)",
    answer: "candle",
    explanation:
      "A candle burns down over time, faster when it's thin, and wind can blow it out.",
  },
  {
    prompt:
      "What can bring back the dead, make you cry, make you laugh, and make you young again, but is not magic? (One word.)",
    answer: "memory",
    explanation:
      "Memories can make you feel strong emotions and remember people who are gone.",
  },
  {
    prompt:
      "What has keys that open no locks, space but no room, and you can enter but not go inside? (One word.)",
    answer: "keyboard",
    explanation:
      "A keyboard has keys, a space bar, and an 'enter' key, but it doesn't open real doors.",
  },
  {
    prompt:
      "What has many faces, expressions, and works in your home, but is not a person? (One word.)",
    answer: "clock",
    explanation:
      "A clock face shows different times and expressions when you decorate it, but it's not alive.",
  },
  {
    prompt:
      "What disappears as soon as you say its name? (One word.)",
    answer: "silence",
    explanation:
      "The moment you speak the word 'silence', you break it.",
  },
  {
    prompt:
      "What can fly around the world while staying on a single page? (One word.)",
    answer: "stamp",
    explanation:
      "A stamp on a letter can travel all over the world but stays stuck to the envelope.",
  },
  {
    prompt:
      "What is always coming but never arrives? (One word.)",
    answer: "tomorrow",
    explanation:
      "When tomorrow comes, it becomes today, so 'tomorrow' itself never arrives.",
  },
  {
    prompt:
      "What belongs to yesterday, is used today, and will be remembered tomorrow? (One word.)",
    answer: "history",
    explanation:
      "History comes from the past, affects the present, and is remembered in the future.",
  },
  {
    prompt:
      "What has a head, a tail, is brown, and has no legs, and you might keep it in your pocket? (One word.)",
    answer: "penny",
    explanation:
      "A penny fits the description and can be carried in your pocket.",
  },
  {
    prompt:
      "What gets bigger when you turn it upside down? (One digit.)",
    answer: "6",
    explanation:
      "When you flip the number 6, it becomes 9, which is a bigger number.",
  },
  {
    prompt:
      "What is so fragile that saying its name breaks it? (One word.)",
    answer: "silence",
    explanation:
      "If you speak, you break the silence.",
  },
  {
    prompt:
      "What burns without fire, grows without water, and is made of thoughts? (One word.)",
    answer: "idea",
    explanation:
      "Ideas can 'spark', 'grow', and 'burn brightly' in your mind without being physical things.",
  },
  {
    prompt:
      "What do you need to break before you can use it in the morning, and it is part of breakfast? (One word.)",
    answer: "egg",
    explanation:
      "You usually break an egg before cooking it for breakfast.",
  },
  {
    prompt:
      "What can you catch from your friends but never throw back, and it makes you sneeze? (One word.)",
    answer: "cold",
    explanation:
      "You can catch a cold from someone else, but you can't throw it like a ball.",
  },
  {
    prompt:
      "What is light as a feather, yet no person can hold it for very long? (One word.)",
    answer: "breath",
    explanation:
      "Your breath weighs almost nothing, but you can't hold it forever.",
  },
  {
    prompt:
      "What goes up when the rain comes down, and is used to stay dry? (One word.)",
    answer: "umbrella",
    explanation:
      "People open their umbrellas, making them go up, when it starts to rain.",
  },
  {
    prompt:
      "What is black when you buy it, red when you use it, and gray when you throw it away? (One word.)",
    answer: "charcoal",
    explanation:
      "Charcoal is black, glows red when hot, and turns gray ash when burnt out.",
  },
  {
    prompt:
      "What has two hands, a round face, always runs, but stays in place? (One word.)",
    answer: "clock",
    explanation:
      "A clock's hands move around its face, but the clock itself doesn't go anywhere.",
  },
  {
    prompt:
      "What word becomes shorter when you add two letters to it? (One word.)",
    answer: "short",
    explanation:
      "Adding 'e' and 'r' to 'short' makes 'shorter', which is the joke.",
  },
  {
    prompt:
      "What five-letter word becomes shorter when you add two letters, and describes not being tall? (One word.)",
    answer: "short",
    explanation:
      "'Short' is five letters, and adding 'er' makes 'shorter'.",
  },
  {
    prompt:
      "What can run but can’t walk, often has a bank, and might flood? (One word.)",
    answer: "river",
    explanation:
      "A river runs, has banks, and can flood when it overflows.",
  },
  {
    prompt:
      "What gets more useful the more you use it and share it, but you still keep it? (One word.)",
    answer: "knowledge",
    explanation:
      "The more you share and use knowledge, the more valuable it becomes, and you still keep it.",
  },
  {
    prompt:
      "What has a lot of eyes but cannot see, and is used in games? (One word.)",
    answer: "dice",
    explanation:
      "Dice have dots called 'pips' that look like eyes, but they can't see.",
  },
  {
    prompt:
      "What is always running but has no legs, often found in kitchens and bathrooms? (One word.)",
    answer: "water",
    explanation:
      "We say water is running from a faucet, but it has no legs.",
  },
  {
    prompt:
      "What has teeth but no mouth, can be used to zip things up or hold a belt? (One word.)",
    answer: "zipper",
    explanation:
      "A zipper has metal or plastic 'teeth' that lock together, but no mouth.",
  },
  {
    prompt:
      "What has a ring but no finger, and can help you find lost things? (One word.)",
    answer: "phone",
    explanation:
      "A phone rings and can be used with apps or calls to find things, but it has no fingers.",
  },
  {
    prompt:
      "What can be drawn but never seen, held, or touched, like when telling a story? (One word.)",
    answer: "picture",
    explanation:
      "You can 'draw a picture in someone's mind' with words, even though it isn't a real object.",
  },
  {
    prompt:
      "What is always moving but never leaves its place, and is marked in minutes and hours? (One word.)",
    answer: "clock",
    explanation:
      "The hands of a clock move, but the clock itself stays in the same spot.",
  },
];

// Positive feedback messages inspired by Duolingo.
const positiveMessages = [
  "Nice work!",
  "Great job!",
  "Youre on fire!",
  "Keep your streak alive!",
  "Love that effort!",
];

// Keys for localStorage.
const STREAK_COUNT_KEY = "dailyPracticeStreakCount";
const LAST_DATE_KEY = "dailyPracticeLastDate"; // in format YYYY-MM-DD

// Helper: get today as YYYY-MM-DD string.
function getTodayString() {
  const today = new Date();
  return today.toISOString().slice(0, 10);
}

// Helper: get yesterday as YYYY-MM-DD string.
function getYesterdayString() {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  return yesterday.toISOString().slice(0, 10);
}

// Pick the question for today based on the date.
// This makes it feel like "one question per day" without a backend.
function getTodayQuestion() {
  const today = getTodayString();
  // Use the date to pick an index. Simple and beginner-friendly.
  const index = new Date(today).getDate() % questions.length;
  return questions[index];
}

// Load streak data from localStorage.
function loadStreak() {
  const storedCount = localStorage.getItem(STREAK_COUNT_KEY);
  const storedDate = localStorage.getItem(LAST_DATE_KEY);

  let count = storedCount ? parseInt(storedCount, 10) : 0;
  let lastDate = storedDate || null;

  return { count, lastDate };
}

// Save streak data to localStorage.
function saveStreak(count, lastDate) {
  localStorage.setItem(STREAK_COUNT_KEY, String(count));
  localStorage.setItem(LAST_DATE_KEY, lastDate);
}

// Update streak after a correct answer.
function updateStreakAfterCorrect() {
  const today = getTodayString();
  const yesterday = getYesterdayString();
  const { count, lastDate } = loadStreak();

  let newCount;

  if (!lastDate) {
    // First time ever answering.
    newCount = 1;
  } else if (lastDate === today) {
    // Already answered correctly today. Keep streak the same.
    newCount = count || 1;
  } else if (lastDate === yesterday) {
    // They answered yesterday, now again today -> streak grows.
    newCount = (count || 0) + 1;
  } else {
    // They missed one or more days -> reset streak.
    newCount = 1;
  }

  saveStreak(newCount, today);
  return newCount;
}

// Show the streak value in the UI pill.
function renderStreakPill() {
  const streakCountEl = document.getElementById("streak-count");
  const { count } = loadStreak();
  streakCountEl.textContent = count || 0;
}

// Choose a random positive message.
function getRandomPositiveMessage() {
  const index = Math.floor(Math.random() * positiveMessages.length);
  return positiveMessages[index];
}

// Set feedback message (success or error) under the button.
function showFeedback(message, type) {
  const feedbackEl = document.getElementById("feedback");
  feedbackEl.textContent = message;

  // Remove old styles.
  feedbackEl.classList.remove("feedback--success", "feedback--error");

  if (type === "success") {
    feedbackEl.classList.add("feedback--success");
  } else if (type === "error") {
    feedbackEl.classList.add("feedback--error");
  }
}

function setupDailyPractice() {
  const question = getTodayQuestion();

  const questionTextEl = document.getElementById("question-text");
  const answerInputEl = document.getElementById("answer-input");
  const explanationCardEl = document.getElementById("explanation-card");
  const explanationTextEl = document.getElementById("explanation-text");
  const answerFormEl = document.getElementById("answer-form");

  // Put todays question text in the UI.
  questionTextEl.textContent = question.prompt;

  // Render any existing streak on load.
  renderStreakPill();

  // When the form is submitted, check the answer.
  answerFormEl.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop page reload.

    const userAnswerRaw = answerInputEl.value.trim();

    if (!userAnswerRaw) {
      showFeedback("Try typing an answer first.", "error");
      explanationCardEl.hidden = true;
      return;
    }

    const userAnswer = userAnswerRaw.toLowerCase();
    const correctAnswer = String(question.answer).trim().toLowerCase();

    const isCorrect = userAnswer === correctAnswer;

    // Always show the explanation card after they check.
    explanationTextEl.textContent = question.explanation;
    explanationCardEl.hidden = false;

    if (isCorrect) {
      const newStreak = updateStreakAfterCorrect();
      renderStreakPill();

      const message = `${getRandomPositiveMessage()} (Streak: ${newStreak} day${
        newStreak === 1 ? "" : "s"
      }.)`;
      showFeedback(message, "success");
    } else {
      showFeedback("Not quite yet  read the explanation and try again tomorrow!", "error");
    }
  });
}

// Initialize the app when the page is fully loaded.
window.addEventListener("DOMContentLoaded", setupDailyPractice);
