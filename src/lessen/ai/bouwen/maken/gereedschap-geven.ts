import { les } from '../../../les.ts';

export default les({
  slug: "ai-bouw-gereedschap-geven",
  titel: ["Je hulp iets laten doen", "Letting your helper do things"],
  doel: ["Ontdek hoe een AI-hulp met gereedschap iets kan doen, zoals een afspraak inplannen, en hoe je dat veilig houdt.", "Discover how an AI helper can do things with tools, like scheduling an appointment, and how you keep that safe."],
  leer: ["Met gereedschap kan een hulp meer dan praten: hij vult een formulier in, zet iets in de agenda of stuurt een bericht. Geef hem alleen wat nodig is en laat een mens bevestigen bij alles wat niet terug te draaien is.", "With tools a helper can do more than talk: it fills in a form, puts something in the diary or sends a message. Give it only what is needed and have a person confirm anything that cannot be undone."],
  kaarten: [
    {
      kop: ["Van praten naar doen", "From talking to doing"],
      tekst: ["Tot nu toe beantwoordde je hulp alleen vragen. Met gereedschap kan hij ook iets doen. Een ouder vraagt of haar zoon een proeftraining mag doen, en de hulp schrijft hem meteen in. Of een trainer vraagt of zaal 2 vrij is, en de hulp kijkt in de echte zaalagenda. Zo bespaart een hulp niet alleen typwerk, maar ook regelwerk. Wel wordt een fout zo ook groter.", "So far your helper only answered questions. With tools it can also do something. A parent asks whether her son may do a trial session, and the helper signs him up straight away. Or a coach asks whether hall 2 is free, and the helper looks in the real hall diary. That way a helper saves not only typing but also organising. It does make a mistake bigger too."],
      bouwer: ["Een gereedschap is een vaste handeling die de hulp mag gebruiken, zoals ‘zoek in de agenda’ of ‘maak een inschrijving’. Het model voert zelf niets uit. Het schrijft op welke handeling het wil doen, en een gewoon programma eromheen doet het echt.", "A tool is a fixed action the helper may use, like ‘search the diary’ or ‘make a registration’. The model itself does not carry anything out. It writes down which action it wants, and an ordinary program around it really does it."],
      maker: ["Zo’n verzoek heet een gereedschapsaanroep (tool call). Het is tekst in een vaste vorm, meestal JSON: de naam van het gereedschap met de velden groep en dag. Het programma eromheen roept de echte API aan en zet het resultaat als nieuw bericht in het contextvenster. Pas daarna schrijft het model zijn antwoord. Eén vraag kost dus minstens twee rondes langs het model.", "Such a request is called a tool call. It is text in a fixed form, usually JSON: the name of the tool with the fields group and day. The program around it calls the real API and puts the result in the context window as a new message. Only then does the model write its answer. So one question costs at least two rounds past the model."]
    },
    {
      kop: ["Hoe de hulp kiest", "How the helper chooses"],
      tekst: ["De hulp krijgt een lijst met gereedschap, met bij elk een korte uitleg: wat het doet en welke gegevens het nodig heeft. Bij een vraag kiest het model zelf of het een gereedschap nodig heeft. Voor een inschrijving vraagt het eerst de naam en de groep, en pas daarna gebruikt het het gereedschap. Vaak zijn dat dingen als de agenda bekijken, een bericht versturen of een formulier invullen.", "The helper gets a list of tools, each with a short explanation: what it does and what data it needs. With a question the model chooses itself whether it needs a tool. For a registration it first asks for the name and the group, and only then uses the tool. Often these are things like looking at the calendar, sending a message or filling in a form."],
      bouwer: ["Een duidelijke uitleg per gereedschap is net zo belangrijk als goede instructies. Een vage uitleg geeft verkeerde keuzes.", "A clear explanation per tool is just as important as good instructions. A vague explanation gives wrong choices."],
      maker: ["De invoer leg je vast in een schema: per veld het type, of het verplicht is en welke waarden mogen. Veel aanbieders dwingen dat schema af terwijl het model schrijft. Daardoor klopt de vorm altijd, maar de inhoud niet: 31 februari is netjes tekst en toch fout. Dat soort controles doet het programma zelf, vlak voordat het iets uitvoert.", "You define the input in a schema: for each field the type, whether it is required and which values are allowed. Many providers enforce that schema while the model writes. So the form is always right, but the content is not: 31 February is neat text and still wrong. The program does that kind of check itself, just before it carries anything out."]
    },
    {
      kop: ["Alleen wat nodig is", "Only what is needed"],
      tekst: ["Geef de hulp alleen het gereedschap dat hij voor zijn klus nodig heeft. Een clubhulp mag in de zaalagenda kijken en een proeftraining inplannen, maar niet leden verwijderen of de contributie aanpassen. Wat de hulp niet kan, kan ook niet per ongeluk misgaan. Begin met alleen kijken, en voeg pas later doen toe. Zo krijgt een invaller ook niet meteen alle sleutels.", "Give the helper only the tools it needs for its job. A club helper may look in the hall diary and schedule a trial session, but not remove members or change the fee. What the helper cannot do cannot go wrong by accident either. Start with only looking, and only add doing later. A stand-in does not get all the keys at once either."],
      bouwer: ["Kijken in een agenda is minder riskant dan erin schrijven. Schrijven is weer minder riskant dan iets weggooien. Vraag bij schrijven of weggooien altijd eerst om een bevestiging van een mens, met erbij wat er precies gaat veranderen.", "Looking in a diary is less risky than writing in it. Writing is in turn less risky than deleting something. For writing or deleting, always ask a person to confirm first, showing exactly what is going to change."],
      maker: ["Dit heet het principe van de minste rechten. De hulp krijgt een eigen account met een sleutel die alleen de agenda mag lezen en een proeftraining mag maken. De server controleert dat bij elk verzoek, niet het model. De zin ‘verwijder nooit leden’ in de instructies is een verzoek dat iemand kan wegpraten; een recht dat er niet is, kan niemand gebruiken.", "This is called the principle of least privilege. The helper gets its own account with a key that may only read the calendar and create a trial session. The server checks that on every request, not the model. The sentence ‘never delete members’ in the instructions is a request someone can talk their way around; a right that does not exist cannot be used by anyone."]
    },
    {
      kop: ["Eerst vragen, dan doen", "Ask first, then do"],
      tekst: ["Bij alles wat niet makkelijk terug te draaien is, laat de hulp eerst zien wat hij gaat doen en vraagt hij om bevestiging. ‘Ik schrijf Daan in voor de proeftraining op dinsdag 18.00 uur. Klopt dat?’ Pas na ‘ja’ gebeurt het. Zo vangt de gebruiker een vergissing op voordat er iets misgaat. Zet in zo’n vraag altijd de naam, de dag en de tijd, want juist daar zitten de vergissingen.", "With anything that is not easy to undo, the helper first shows what it will do and asks for confirmation. ‘I am signing Daan up for the trial session on Tuesday at 18:00. Is that right?’ Only after ‘yes’ does it happen. That way the user catches a mistake before something goes wrong. Always put the name, the day and the time in such a question, because that is just where the mistakes are."],
      bouwer: ["Een bericht naar alle leden of een betaling hoort altijd langs een mens, ook als de hulp het goed lijkt te doen.", "A message to all members or a payment should always go past a person, even if the helper seems to do it well."],
      maker: ["Technisch splits je zo’n handeling in twee aanroepen: voorbereiden en uitvoeren. De eerste geeft een overzicht terug met een code die een paar minuten geldig is. De tweede werkt alleen met die code, en die wordt gestuurd door de knop Ja, niet door het model. Zo kan een slimme zin in het gesprek de bevestiging nooit overslaan.", "Technically you split such an action into two calls: prepare and carry out. The first returns an overview with a code that is valid for a few minutes. The second only works with that code, and it is sent by the Yes button, not by the model. So a clever sentence in the conversation can never skip the confirmation."]
    },
    {
      kop: ["Bijhouden wat er gebeurt", "Keeping track of what happens"],
      tekst: ["Laat de hulp alles wat hij doet opschrijven in een logboek: wie vroeg wat, welk gereedschap werd gebruikt en wat het resultaat was. Gaat er iets mis, dan kun je zien waar. En je ziet ook wat goed gaat, bijvoorbeeld hoeveel inschrijvingen de hulp per week regelt zonder dat de secretaris iets hoeft te doen. Bewaar het niet langer dan nodig, want er staan namen in.", "Have the helper write everything it does in a log: who asked what, which tool was used and what the result was. If something goes wrong, you can see where. And you also see what goes well, for example how many registrations the helper arranges per week without the secretary having to do anything. Do not keep it longer than necessary, because it contains names."],
      bouwer: ["Kijk de eerste weken regelmatig in het logboek. Zo ontdek je fouten voordat leden erover gaan klagen. Let vooral op handelingen die twee keer achter elkaar gebeuren. Dat wijst er vaak op dat de hulp geen duidelijk antwoord terugkreeg.", "Look in the log regularly during the first weeks. That way you discover mistakes before members start complaining. Watch especially for actions that happen twice in a row. That often means the assistant did not get a clear answer back."],
      maker: ["Geef elk verzoek een uniek nummer. Komt hetzelfde nummer na een storing nog een keer binnen, dan geeft de server het oude resultaat terug in plaats van een tweede inschrijving. Zo’n handeling heet idempotent. In het logboek staan per aanroep dat nummer, de tijd, de velden, de uitkomst en de duur. Namen vervang je er door een code, zodat meelezen minder verraadt.", "Give every request a unique number. If the same number comes in again after a fault, the server returns the old result instead of a second registration. Such an action is called idempotent. For each call the log holds that number, the time, the fields, the result and the duration. You replace names with a code there, so that reading along gives away less."]
    }
  ],
  proef: {
    w: "ai-bouw-p-gereedschap",
    kop: ["Bevestigen of meteen doen?", "Confirm or do straight away?"],
    tekst: ["Zeven dingen die een clubhulp met gereedschap kan doen. Mag hij het meteen doen, of vraagt hij eerst om bevestiging?", "Seven things a club helper can do with tools. May it do it straight away, or does it ask for confirmation first?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Wie voert een gereedschap echt uit?", "Who actually carries out a tool?"],
      opts: [
        ["Een gewoon programma", "A normal program"],
        ["Het taalmodel zelf", "The language model itself"],
        ["De gebruiker met de hand", "The user by hand"],
        ["Niemand, het gebeurt vanzelf", "Nobody, it happens by itself"]
      ],
      a: 0,
      why: ["Het model schrijft een verzoek; een programma voert het uit en geeft het resultaat terug.", "The model writes a request; a program carries it out and returns the result."]
    },
    {
      q: ["Waarom geef je een hulp alleen het gereedschap dat hij nodig heeft?", "Why do you give a helper only the tools it needs?"],
      opts: [
        ["Wat hij niet kan, gaat niet mis", "What it cannot do cannot go wrong"],
        ["Meer gereedschap is duurder", "More tools are more expensive"],
        ["Een model kan maar één gereedschap", "A model can only use one tool"],
        ["Dan antwoordt hij korter", "Then it answers more briefly"]
      ],
      a: 0,
      why: ["Minder rechten betekent minder kans op schade bij een vergissing.", "Fewer rights means less chance of damage with a mistake."]
    },
    {
      q: ["Waarbij vraagt de hulp eerst om bevestiging?", "With what does the helper first ask for confirmation?"],
      opts: [
        ["Een bericht naar alle leden sturen", "Sending a message to all members"],
        ["Iemand inschrijven voor een training", "Signing someone up for a training"],
        ["Kijken of zaal 2 vrij is", "Checking whether hall 2 is free"],
        ["De trainingstijd van dinsdag opzoeken", "Looking up Tuesday’s training time"]
      ],
      a: [0, 1],
      why: ["Iets versturen of inschrijven verandert iets. Kijken en opzoeken niet.", "Sending or signing up changes something. Looking and looking up do not."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Met gereedschap kan een hulp iets doen; een programma voert het uit.", "With tools a helper can do things; a program carries it out."],
    ["Geef alleen het gereedschap dat nodig is, met een eigen account.", "Give only the tools that are needed, with its own account."],
    ["Laat bevestigen wat niet terug kan en houd een logboek bij.", "Have what cannot be undone confirmed and keep a log."]
  ]
});
