# Google-aanmelding voor Schakel activeren

Lokale bouwprofielen werken direct. Hun namen zijn zichtbaar voor iedereen die dezelfde browser gebruikt. Het gastprofiel behoudt de oorspronkelijke gegevens.

1. Registreer een webapp in een Firebase-project onder beheer van de site-eigenaar.
2. Schakel in Authentication de aanmeldprovider Google in, kies een supportadres en voeg `renevanes.github.io` toe bij Authorized domains.
3. Maak de standaard Firestore-database in productiemodus. Publiceer de regels uit `firestore.rules`. Voeg in een gedeeld project alleen de regel voor `schakelProfiles` toe aan de bestaande regels en controleer dat andere regels geen ruimere toegang geven.
4. Vul de vier publieke waarden uit de webappconfiguratie in bij `src/firebase-config.json`. Een privésleutel of OAuth-clientgeheim hoort hier nooit thuis.
5. Publiceer de site. Open Meer → Mijn bouwprofiel → Google-login openen → Doorgaan met Google. Rond een les af, bewaar de reservekopie en haal die met hetzelfde account op een tweede toestel op. Controleer met een tweede Google-account dat dit zijn eigen profiel ziet.

Schakel laadt de Google-aanmeldsoftware bij gebruik van Google-login of bij hervatten van een Google-sessie. Het wisselen van profiel neemt geen gastgegevens over. Wie die wil meenemen kan in Mijn voortgang de overzetcode gebruiken. De Google-sessie geldt voor het tabblad. Uitloggen gaat terug naar het lokale profiel. Werken in de les bewaart de voortgang lokaal. Cloudopslag gebeurt op verzoek. Bij gelijktijdige wijzigingen weigert Firestore een verouderde kopie te overschrijven. Lees in dat geval eerst de recente reservekopie opnieuw.
