import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-geheugen-en-instellingen",
  titel: ["Geheugen en instellingen", "Memory and settings"],
  doel: ["Ontdek wat een chatbot over je onthoudt, hoe je vaste wensen instelt en welke instellingen je privacy beschermen.", "Discover what a chatbot remembers about you, how you set fixed wishes and which settings protect your privacy."],
  leer: ["Sommige chatbots onthouden dingen over je tussen gesprekken. Met vaste instructies hoef je je wensen niet steeds te herhalen. In de instellingen bepaal je wat bewaard wordt en of je gesprekken voor training gebruikt worden.", "Some chatbots remember things about you between conversations. With fixed instructions you do not have to keep repeating your wishes. In the settings you decide what is kept and whether your conversations are used for training."],
  kaarten: [
    {
      kop: ["Een chatbot met een geheugen", "A chatbot with a memory"],
      tekst: ["Een taalmodel zelf onthoudt niets na een gesprek. Maar veel chatbot-apps hebben er een geheugen omheen gebouwd. Vertel je dat je vegetarisch eet of in Utrecht woont, dan kan de app dat bewaren en bij een volgend gesprek weer meegeven. Dat is handig, want je hoeft het niet steeds te herhalen. Het is een klein briefje dat de app erbij legt, niet iets wat het model zelf geleerd heeft.", "A language model itself remembers nothing after a conversation. But many chatbot apps have built a memory around it. If you say you eat vegetarian or live in Utrecht, the app can store that and pass it on again in a next conversation. That is handy, because you do not need to repeat it every time. It is a small note the app adds, not something the model itself has learned."],
      bouwer: ["Het geheugen is een lijstje notities dat de app bijhoudt en stilletjes met je vraag meestuurt. Daarom werkt het ook als de maker het model erachter vervangt: het lijstje blijft bij de app en gaat gewoon met het nieuwe model mee.", "The memory is a list of notes that the app keeps and quietly sends along with your question. That is why it still works when the maker replaces the model behind it: the list stays with the app and simply goes along to the new model."],
      maker: ["Sommige apps kunnen ook in je eerdere gesprekken zoeken en daar stukken uit meenemen. Dat maakt antwoorden persoonlijker, maar een oude, verkeerde aanname kan zo ook blijven terugkomen.", "Some apps can also search your earlier conversations and bring pieces from them along. That makes answers more personal, but an old, wrong assumption can also keep coming back that way."]
    },
    {
      kop: ["Kijk wat hij onthoudt", "See what it remembers"],
      tekst: ["In de instellingen kun je meestal zien wat de chatbot over je onthouden heeft. Kijk daar af en toe. Staat er iets wat niet klopt of wat je liever niet bewaard hebt, zoals iets over je gezondheid, haal het dan weg. Je kunt het geheugen ook helemaal uitzetten, of een gesprek starten zonder geheugen. Verhuisd of van baan gewisseld? Dan klopt het briefje misschien ook niet meer.", "In the settings you can usually see what the chatbot has remembered about you. Look there now and then. If there is something that is wrong or that you would rather not have stored, like something about your health, remove it. You can also switch the memory off completely, or start a conversation without memory. Moved house or changed jobs? Then the note may no longer be right either."],
      bouwer: ["Een tijdelijk of incognito gesprek wordt niet onthouden en meestal niet bewaard in je geschiedenis. Kijk er wel de kleine lettertjes op na: vaak bewaart het bedrijf zo’n gesprek nog een paar weken om misbruik te kunnen onderzoeken.", "A temporary or incognito conversation is not remembered and usually not kept in your history. Do check the small print: the company often still keeps such a conversation for a few weeks so it can investigate misuse."],
      maker: ["Weggehaald uit het geheugen betekent niet altijd meteen weg bij het bedrijf. Veel aanbieders bewaren gesprekken nog een tijd voor veiligheid en controle. In de privacyvoorwaarden staat hoelang.", "Removed from the memory does not always mean gone from the company right away. Many providers keep conversations for a while for safety and checks. The privacy terms say for how long."]
    },
    {
      kop: ["Vaste wensen instellen", "Setting fixed wishes"],
      tekst: ["In veel chatbots kun je vaste instructies invullen die bij elk gesprek meegaan. Bijvoorbeeld: ‘Antwoord kort en in gewone taal. Ik ben geen programmeur. Noem bronnen bij feiten.’ Dan doet de chatbot dat voortaan zonder dat je het elke keer vraagt. Je kunt ook vertellen waar je mee bezig bent, zoals een studie of een hobby. Houd het bij een paar regels die er echt toe doen.", "In many chatbots you can fill in fixed instructions that go with every conversation. For example: ‘Answer briefly and in plain language. I am not a programmer. Name sources for facts.’ Then the chatbot does that from now on without you asking every time. You can also tell what you are busy with, like a study or a hobby. Keep it to a few lines that really matter."],
      bouwer: ["Houd vaste instructies kort en algemeen. Wat alleen voor één vraag geldt, zet je in die vraag. Ze gaan bij elke vraag mee en nemen dus steeds een stukje van het contextvenster in. Spreken twee regels elkaar tegen, dan kiest het model er zelf één.", "Keep fixed instructions short and general. What applies to only one question, you put in that question. They go along with every question, so they always take up a bit of the context window. If two rules contradict each other, the model picks one itself."],
      maker: ["Vaste instructies werken als een kleine systeeminstructie die jij zelf schrijft. Ze worden vooraan in elk gesprek gezet. Een instructie als ‘spreek me nooit tegen’ kan averechts werken: dan krijg je minder eerlijke antwoorden.", "Fixed instructions work like a small system instruction you write yourself. They are put at the front of every conversation. An instruction like ‘never contradict me’ can backfire: then you get less honest answers."]
    },
    {
      kop: ["Training aan of uit", "Training on or off"],
      tekst: ["Bij veel chatbots staat in de instellingen of je gesprekken gebruikt mogen worden om het model te verbeteren. Staat dat aan, dan kunnen stukken van je gesprekken door mensen worden gelezen of in een volgend model terechtkomen. Wil je dat niet, zet het dan uit. Vooral als je over persoonlijke dingen praat. Het antwoord dat je krijgt wordt er niet slechter van.", "With many chatbots the settings say whether your conversations may be used to improve the model. If that is on, pieces of your conversations can be read by people or end up in a next model. If you do not want that, switch it off. Especially if you talk about personal things. The answers you get do not become any worse."],
      bouwer: ["Uitzetten werkt meestal alleen voor nieuwe gesprekken, niet voor wat al gebruikt is. Wat een model al geleerd heeft, kun je er niet meer los uithalen. Bij een zakelijk account staat dit gebruik vaak standaard uit.", "Switching off usually only works for new conversations, not for what has already been used. What a model has already learned cannot be taken out separately any more. With a business account this use is often off by default."],
      maker: ["In de Europese Unie heb je het recht om bezwaar te maken tegen het gebruik van je gegevens voor training, en om te vragen welke gegevens een bedrijf van je heeft. Aanbieders moeten dat mogelijk maken onder de privacywet (AVG).", "In the European Union you have the right to object to the use of your data for training, and to ask which data a company has about you. Providers must make that possible under the privacy law (GDPR)."]
    },
    {
      kop: ["Je eigen gewoontes", "Your own habits"],
      tekst: ["Instellingen helpen, maar je eigen gewoontes beschermen het meest. Zet geen wachtwoorden, pasnummers of medische dossiers in een chatbot. Gebruik bij gevoelige onderwerpen een tijdelijk gesprek. Ruim af en toe je geschiedenis op. En bedenk bij elk bericht: zou ik dit ook in een mail aan een onbekend bedrijf zetten? Is het antwoord nee, laat het dan weg.", "Settings help, but your own habits protect the most. Do not put passwords, card numbers or medical files into a chatbot. With sensitive subjects use a temporary conversation. Clear your history now and then. And with every message think: would I also put this in an email to an unknown company? If the answer is no, leave it out."],
      bouwer: ["Een gedeelde computer of een gedeeld account laat je gesprekken zien aan wie er ook gebruik van maakt. Zet op je account een sterk wachtwoord en inloggen in twee stappen. In een jaar aan gesprekken staat meer over je dan je denkt.", "A shared computer or a shared account shows your conversations to whoever else uses it. Put a strong password and two-step login on your account. A year of conversations says more about you than you think."],
      maker: ["Beveilig je chatbot-account zoals je mail: een sterk wachtwoord en een tweede stap bij het inloggen. In je geschiedenis staat vaak meer over je dan in je mailbox.", "Secure your chatbot account like your email: a strong password and a second step when logging in. Your history often says more about you than your mailbox."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-geheugen",
    kop: ["Onthouden of niet?", "Remember or not?"],
    tekst: ["Zeven dingen die je aan een chatbot vertelt. Is het handig als hij het onthoudt, of liever niet?", "Seven things you tell a chatbot. Is it handy if it remembers, or rather not?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waar zit het geheugen van een chatbot?", "Where is a chatbot’s memory?"],
      opts: [
        ["In de app, die notities meestuurt", "In the app, which sends notes along"],
        ["In het model, dat alles onthoudt", "In the model, which remembers everything"],
        ["In je telefoon zelf, nergens anders", "In your phone itself, nowhere else"],
        ["Een chatbot heeft nooit een geheugen", "A chatbot never has a memory"]
      ],
      a: 0,
      why: ["Het model onthoudt niets; de app bewaart notities en geeft ze bij een nieuw gesprek mee.", "The model remembers nothing; the app keeps notes and passes them on in a new conversation."]
    },
    {
      q: ["Waarom kan ‘spreek me nooit tegen’ als vaste wens averechts werken?", "Why can ‘never contradict me’ as a fixed wish backfire?"],
      opts: [
        ["Dan krijg je minder eerlijke antwoorden", "Then you get less honest answers"],
        ["Dan wordt de chatbot trager", "Then the chatbot becomes slower"],
        ["Dan vergeet hij al je andere wensen", "Then it forgets all your other wishes"],
        ["Dat is verboden in de app", "That is forbidden in the app"]
      ],
      a: 0,
      why: ["Een chatbot die je nooit tegenspreekt, zegt ook niet wanneer je je vergist.", "A chatbot that never contradicts you also does not say when you are wrong."]
    },
    {
      q: ["Wat helpt je privacy bij een chatbot?", "What helps your privacy with a chatbot?"],
      opts: [
        ["Training uitzetten in de instellingen", "Switching training off in the settings"],
        ["Een tijdelijk gesprek bij gevoelige dingen", "A temporary conversation for sensitive things"],
        ["Je wachtwoorden erin zetten om te bewaren", "Putting your passwords in to store them"],
        ["Eén account delen met de hele straat", "Sharing one account with the whole street"]
      ],
      a: [0, 1],
      why: ["Training uit en tijdelijke gesprekken helpen. Wachtwoorden erin en accounts delen niet.", "Training off and temporary conversations help. Passwords in and sharing accounts do not."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De app onthoudt notities over je en stuurt ze stilletjes mee.", "The app remembers notes about you and quietly sends them along."],
    ["Met vaste instructies hoef je je wensen niet te herhalen.", "With fixed instructions you do not need to repeat your wishes."],
    ["Kijk in de instellingen wat bewaard wordt en zet training uit als je dat wilt.", "Check in the settings what is kept and switch training off if you want."]
  ]
});
