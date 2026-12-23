import { les } from '../../les';

export default les({
  slug: "bev-opstarten-dat-je-kunt-vertrouwen",
  titel: ["Opstarten dat je kunt vertrouwen", "Startup you can trust"],
  doel: ["Volg de keten van handtekeningen van de eerste instructie tot het besturingssysteem, en ontdek wat er gebeurt als een sleutel verloopt.", "Follow the chain of signatures from the first instruction to the operating system, and discover what happens when a key expires."],
  leer: ["Bij veilig opstarten controleert elk stuk software de handtekening van het volgende voordat het dat start. De eerste schakel zit vast in de chip en kan niet veranderen. Zo komt er geen kwaadaardige software tussen die zich voor het besturingssysteem verstopt. Het is dezelfde keten van vertrouwen als bij certificaten, maar dan in je computer: met een wortel, sleutels die verlopen en een lijst met ingetrokken software.", "With secure boot every piece of software checks the signature of the next before starting it. The first link is fixed in the chip and cannot change. That way no malicious software gets in between that hides beneath the operating system. It is the same chain of trust as with certificates, but inside your computer: with a root, keys that expire and a list of revoked software."],
  kaarten: [
    {
      kop: ["Waarom het begin telt", "Why the beginning matters"],
      tekst: ["Software die vóór het besturingssysteem start, ziet alles en kan alles veranderen. Een virusscanner start pas later en merkt er niets van. Zulke verstopte software heet een bootkit, en is lastig weg te krijgen, soms zelfs niet met een nieuwe installatie. Wie als eerste binnen is, kan de lampen uitdoen voordat de bewaker komt. Daarom moet het allereerste stukje al te vertrouwen zijn.", "Software that starts before the operating system sees everything and can change everything. A virus scanner only starts later and notices nothing. Such hidden software is called a bootkit, and is hard to remove, sometimes not even with a fresh installation. Whoever is in first can switch off the lights before the guard arrives. That is why the very first piece must already be trustworthy."],
      bouwer: ["De oplossing is controleren vóór het starten in plaats van zoeken achteraf. Elke schakel start alleen software met een geldige handtekening. Veilig opstarten (secure boot) zit in de firmware van bijna elke pc, en heel streng in telefoons.", "The solution is checking before starting instead of searching afterwards. Each link only starts software with a valid signature. Secure boot is in the firmware of almost every PC, and very strict in phones."],
      maker: ["Bekende bootkits zijn LoJax (2018, in de firmware van het moederbord) en BlackLotus (2023), dat een oude, al gerepareerde maar nog ondertekende opstartlader misbruikte om veilig opstarten te omzeilen. Dat laatste laat zien waarom intrekken van oude versies nodig is.", "Well-known bootkits are LoJax (2018, in the motherboard firmware) and BlackLotus (2023), which misused an old, already fixed but still signed boot loader to bypass secure boot. The latter shows why revoking old versions is needed."]
    },
    {
      kop: ["De keten in je computer", "The chain in your computer"],
      tekst: ["In de processor zit een stukje code dat nooit kan veranderen. Dat controleert de firmware. De firmware controleert de opstartlader, en de opstartlader het besturingssysteem. Klopt één handtekening niet, dan stopt het opstarten. Dat eerste stukje is in de fabriek vastgelegd, en daarom kan niemand het ombouwen, ook de maker niet meer. Jij ziet dan een zwart scherm met een waarschuwing.", "Inside the processor there is a piece of code that can never change. It checks the firmware. The firmware checks the boot loader, and the boot loader the operating system. If one signature does not match, startup stops. That first piece was fixed in the factory, and so nobody can change it, not even the maker any more. You then see a black screen with a warning."],
      bouwer: ["Die onveranderlijke code heet de boot ROM of hardware-wortel van vertrouwen (root of trust). De firmware heet UEFI. In de firmware staat een lijst met vertrouwde sleutels (db), een lijst met verboden software (dbx) en sleutels die die lijsten mogen bijwerken (KEK en PK).", "That unchangeable code is called the boot ROM or hardware root of trust. The firmware is called UEFI. The firmware holds a list of trusted keys (db), a list of forbidden software (dbx) and keys allowed to update those lists (KEK and PK)."],
      maker: ["Het verschil met gemeten opstarten: veilig opstarten weigert, gemeten opstarten onthoudt. Samen zijn ze sterk: veilig opstarten houdt onbekende software tegen, en de TPM legt vast wat er werkelijk startte, zodat de schijfsleutel alleen bij de bekende toestand opengaat.", "The difference with measured boot: secure boot refuses, measured boot remembers. Together they are strong: secure boot stops unknown software, and the TPM records what actually started, so the disk key only opens in the known state."]
    },
    {
      kop: ["Wie mag tekenen", "Who may sign"],
      tekst: ["Op de meeste pc’s staat in de firmware de sleutel van Microsoft. Windows is door Microsoft ondertekend. Linux start meestal via een kleine opstartlader die Microsoft heeft ondertekend, en die controleert daarna de rest met de sleutel van de Linux-maker. Je kunt ook zelf een sleutel toevoegen, of de controle uitzetten. Dat laatste is handig om iets te proberen, maar vergeet niet hem weer aan te zetten.", "On most PCs the firmware holds Microsoft’s key. Windows is signed by Microsoft. Linux usually starts via a small boot loader that Microsoft signed, which then checks the rest with the Linux maker’s key. You can also add a key yourself, or switch the check off. The latter is handy for trying something, but do not forget to switch it back on."],
      bouwer: ["Die kleine opstartlader heet shim. Wie zelf software wil starten, kan in de firmware een eigen sleutel zetten (Machine Owner Key, MOK) of veilig opstarten uitzetten. Dat kan alleen wie fysiek bij de computer is, zodat een virus het niet ongemerkt kan.", "That small boot loader is called shim. Whoever wants to start their own software can put their own key in the firmware (Machine Owner Key, MOK) or switch secure boot off. Only someone physically at the computer can do that, so a virus cannot do it unnoticed."],
      maker: ["Telefoons zijn strenger: de wortel zit vast in de chip en alleen de fabrikant kan tekenen. Wie op een Android-telefoon de opstartlader ontgrendelt, wist daarbij alle gegevens, en de telefoon meldt bij elke start dat hij ontgrendeld is. Zo kan een dief er niet ongezien eigen software op zetten.", "Phones are stricter: the root is fixed in the chip and only the manufacturer can sign. Whoever unlocks the boot loader on an Android phone wipes all data in doing so, and the phone reports at every start that it is unlocked. That way a thief cannot put their own software on it unseen."]
    },
    {
      kop: ["Sleutels die verlopen", "Keys that expire"],
      tekst: ["Ook de sleutels voor het opstarten zijn niet eeuwig. De sleutels die Microsoft in 2011 in bijna alle pc’s liet zetten, verliepen in 2026. Daarom kregen pc’s via updates nieuwe sleutels uit 2023 in hun firmware, zodat ze ook nieuwe opstartsoftware blijven vertrouwen. Een computer die al jaren in de kast ligt, heeft dat gemist en moet eerst bijgewerkt worden.", "Startup keys are not eternal either. The keys Microsoft had put into almost all PCs in 2011 expired in 2026. That is why PCs received new keys from 2023 in their firmware through updates, so they keep trusting new startup software. A computer that has been in a cupboard for years missed this and has to be updated first."],
      bouwer: ["Zonder de nieuwe sleutels start een pc gewoon door, maar krijgt hij geen nieuwe beveiligingsupdates voor het opstartdeel meer, ook niet voor de lijst met verboden software. Het is dezelfde les als bij certificaten: wie een wortel inbouwt, moet ook regelen hoe hij hem later vervangt.", "Without the new keys a PC simply keeps starting, but it gets no new security updates for the startup part any more, not even for the list of forbidden software. It is the same lesson as with certificates: whoever builds in a root must also arrange how to replace it later."],
      maker: ["De lijst dbx kan maar beperkt groeien: de firmware heeft weinig opslag. Daarom trekt Microsoft na een lek als BlackLotus liever een hele ondertekensleutel in dan duizenden losse vingerafdrukken. Dat kan oude herstelmedia onbruikbaar maken, wat het uitrollen langzaam en voorzichtig maakt.", "The dbx list can only grow so far: the firmware has little storage. That is why after a leak like BlackLotus Microsoft would rather revoke a whole signing key than thousands of separate fingerprints. That can make old recovery media unusable, which makes the rollout slow and careful."]
    },
    {
      kop: ["Een voorbeeld: de opstartketen", "An example: the startup chain"],
      tekst: ["Je zet je laptop aan. De boot ROM controleert de firmware, de firmware de opstartlader van Windows, en die de kern van Windows. Ondertussen geeft elke schakel een meting aan de TPM. Alles klopt, de TPM geeft de schijfsleutel en je ziet het inlogscherm. Dat alles past in de paar seconden dat jij naar het logo kijkt. Gaat er iets mis, dan is de laatste schakel die nog klopte het beste begin om te zoeken.", "You switch on your laptop. The boot ROM checks the firmware, the firmware the Windows boot loader, and that the Windows kernel. Meanwhile each link gives a measurement to the TPM. Everything matches, the TPM gives the disk key and you see the login screen. All of that fits in the few seconds you spend looking at the logo. If something goes wrong, the last link that was still right is the best place to start looking."],
      bouwer: ["Steekt iemand een USB-stick met een onbekend systeem in, dan weigert de firmware die te starten: geen geldige handtekening. Zet hij veilig opstarten uit in de firmware, dan verandert PCR 7 en blijft de schijf dicht.", "If someone inserts a USB stick with an unknown system, the firmware refuses to start it: no valid signature. If they switch off secure boot in the firmware, PCR 7 changes and the disk stays shut."],
      maker: ["De kern van het besturingssysteem start daarna stuurprogramma’s en een antivirusdienst die vroeg meestart (early launch anti-malware). Ook die zijn ondertekend. Vanaf daar neemt het besturingssysteem het over met handtekeningen op apps en updates, zoals in de les over certificaten buiten de browser.", "The operating system kernel then starts drivers and an anti-virus service that starts early (early launch anti-malware). Those are signed too. From there the operating system takes over with signatures on apps and updates, as in the lesson about certificates outside the browser."]
    },
    {
      kop: ["Een zwarte lijst voor oude opstarters", "A blacklist for old boot loaders"],
      tekst: ["Soms blijkt een ondertekende opstartlader een fout te hebben, waarmee een aanvaller toch zijn eigen code kan starten. De handtekening is echt, dus de computer start hem gewoon. Daarom staat er in de firmware ook een zwarte lijst: deze opstartladers niet meer, ook al zijn ze ondertekend. Die lijst wordt via updates bijgewerkt. Sla zulke updates dus niet over.", "Sometimes a signed boot loader turns out to have a flaw that lets an attacker start their own code anyway. The signature is real, so the computer simply starts it. That is why the firmware also holds a blacklist: no longer these boot loaders, even though they are signed. That list is updated through updates. So do not skip such updates."],
      heel: ['bouwer'], bouwer: ["Het bijwerken van die lijst is spannend. Zet je een opstartlader op de lijst die nog op een oude stick of herstelschijf staat, dan start die niet meer. Daarom gaat zo’n update vaak in stappen, over maanden. Ondertussen kan een aanvaller de oude, kwetsbare opstartlader nog gebruiken. Zo bleef één bekend lek uit 2023 lang bruikbaar.", "Updating that list is tricky. If you put a boot loader on the list that is still on an old stick or recovery disk, that one will no longer start. So such an update often goes in steps, over months. Meanwhile an attacker can still use the old, vulnerable boot loader. That is how one well-known flaw from 2023 stayed usable for a long time."],
      maker: ["De UEFI-variabele dbx bevat hashes en certificaten die Secure Boot weigert. BlackLotus (2023) misbruikte CVE-2022-21894 in een ondertekende Windows Boot Manager; volledige mitigatie vroeg het intrekken van het PCA 2011-certificaat en het opnieuw ondertekenen van bootmedia met het Windows UEFI CA 2023. SBAT voegt generatienummers toe zodat niet elke hash apart in dbx hoeft.", "The UEFI variable dbx holds hashes and certificates that Secure Boot refuses. BlackLotus (2023) abused CVE-2022-21894 in a signed Windows Boot Manager; full mitigation required revoking the PCA 2011 certificate and re-signing boot media with the Windows UEFI CA 2023. SBAT adds generation numbers so not every hash has to go into dbx separately."]
    },
    {
      kop: ["Wie controleert de firmware?", "Who checks the firmware?"],
      tekst: ["De firmware controleert de opstartlader. Maar wie controleert de firmware zelf? Op veel computers zet de fabrikant een sleutel vast in de processor, die na het maken nooit meer kan veranderen. De processor kijkt bij elke start of de firmware met die sleutel is ondertekend. Zo kan zelfs iemand die de firmwarechip overschrijft niets starten.", "The firmware checks the boot loader. But who checks the firmware itself? On many computers the maker fixes a key into the processor, which can never change after manufacture. At every start the processor checks whether the firmware is signed with that key. So even someone who overwrites the firmware chip cannot start anything."],
      bouwer: ["Het nadeel is dat zo’n sleutel ook nooit meer kan worden vervangen. In 2023 lekten bij een inbraak bij een computerfabrikant de geheime sleutels van die controle. Wie ze heeft, kan firmware ondertekenen die door de processor wordt geaccepteerd. De computers met die sleutel blijven daardoor altijd kwetsbaar, want de sleutel zit in de processor gebrand.", "The downside is that such a key can never be replaced either. In 2023 a break-in at a computer maker leaked the secret keys for that check. Whoever has them can sign firmware that the processor accepts. The computers with that key therefore stay vulnerable for ever, because the key is burned into the processor."],
      maker: ["Intel Boot Guard verifieert de Initial Boot Block met een OEM-sleutelhash in field-programmable fuses; AMD heeft Platform Secure Boot. Bij de MSI-inbraak (2023) lekten private Boot Guard-sleutels voor tientallen modellen. Fuses zijn eenmalig, dus intrekken kan niet. Aanvullend detecteert measured boot met TPM-attestatie een afwijkende firmwaremeting.", "Intel Boot Guard verifies the Initial Boot Block with an OEM key hash in field-programmable fuses; AMD has Platform Secure Boot. In the MSI breach (2023) private Boot Guard keys leaked for dozens of models. Fuses are one-time, so revoking is impossible. In addition, measured boot with TPM attestation detects a deviating firmware measurement."]
    }
  ],
  proef: {
    w: "opstartketen",
    kop: ["Proefje: de keten van het opstarten", "Try it: the startup chain"],
    tekst: ["Zet de stappen van het aanzetten tot het inlogscherm in de goede volgorde.", "Put the steps from switching on to the login screen in the right order."],
    opdracht: ["Zet de opstartketen in de goede volgorde.", "Put the startup chain in the right order."]
  },
  vragen: [
    {
      q: ["Waarom is software die vóór het besturingssysteem start zo gevaarlijk?", "Why is software that starts before the operating system so dangerous?"],
      opts: [
        ["Een virusscanner start later en ziet hem niet", "A virus scanner starts later and does not see it"],
        ["Hij maakt de computer veel trager bij het starten", "It makes the computer much slower when starting up"],
        ["Hij gebruikt alle ruimte op de schijf", "It uses all the space on the disk"],
        ["Hij werkt alleen op oude computers", "It only works on old computers"]
      ],
      a: 0,
      why: ["Wie eerst start, kan alles wat daarna komt beïnvloeden.", "Whoever starts first can influence everything after."]
    },
    {
      q: ["Zet de keten van veilig opstarten op volgorde.", "Put the secure boot chain in order."],
      opts: [
        ["Boot ROM in de processor", "Boot ROM in the processor"],
        ["Firmware (UEFI)", "Firmware (UEFI)"],
        ["Opstartlader", "Boot loader"],
        ["Kern van het besturingssysteem", "Operating system kernel"]
      ],
      why: ["Elke schakel controleert de volgende.", "Each link checks the next."],
      kind: "order"
    },
    {
      q: ["Wat is het verschil tussen veilig opstarten en gemeten opstarten?", "What is the difference between secure boot and measured boot?"],
      opts: [
        ["Het ene weigert onbekende software, het andere onthoudt wat er startte", "One refuses unknown software, the other remembers what started"],
        ["Ze doen precies hetzelfde, alleen werkt het ene sneller dan het andere", "They do exactly the same, only one works faster than the other"],
        ["Gemeten opstarten werkt alleen op telefoons", "Measured boot only works on phones"],
        ["Veilig opstarten versleutelt de schijf", "Secure boot encrypts the disk"]
      ],
      a: 0,
      why: ["Samen houden ze tegen en leggen ze vast.", "Together they block and record."]
    }
  ],
  kern: [
    ["Software die vóór het besturingssysteem start, kan alles zien en veranderen.", "Software that starts before the operating system can see and change everything."],
    ["Bij veilig opstarten controleert elke schakel de handtekening van de volgende.", "With secure boot each link checks the signature of the next."],
    ["De firmware heeft een lijst met toegestane en verboden handtekeningen, en ook die sleutels verlopen.", "The firmware has a list of allowed and banned signatures, and those keys expire too."]
  ]
});
