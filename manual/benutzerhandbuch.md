---
title: Faden
subtitle: Benutzerhandbuch für Windows
date: Version 0.9.16, Dezember 2026
lang: de-DE
---

# Was Faden macht

Faden hieß bis Version 0.9.11 Track Catalogue; nur der Name ist neu.

Faden stellt Musik-Sets für Sitzungen in holotropem Atmen zusammen. Es ist zum
Vorbereiten einer Sitzung zu Hause gedacht, nicht zum Live-Auflegen mit Decks.

Du beschreibst das Set, das du möchtest: wie lang es ist, wie seine Intensität steigt und fällt
und welche Songs es verwenden darf. Die App wählt Songs aus deiner Musik, bringt sie in eine
Reihenfolge und blendet jeden in den nächsten über. Dann änderst du, was dir nicht gefällt, und
hörst es dir so oft an, wie du willst. Am Ende macht sie daraus eine durchgehende Audiodatei und
eine Trackliste, fertig zum Abspielen in der Sitzung.

Ein Set entsteht in sechs Schritten:

1. **Musik hinzufügen** zum Katalog. Die App hört sich jeden Song an und ermittelt Tempo,
   Rhythmus, Intensität und Lautheit.
2. **Korrigieren**, was die App falsch eingeschätzt hat, und dein eigenes Urteil ergänzen: wie
   intensiv ein Song ist, wohin in einem Set er gehört.
3. **Das Set formen**: seine Dauer und seine Intensitätskurve, etwa den klassischen Bogen einer
   Atemsitzung.
4. **Generieren.** Die App wählt Songs aus und ordnet sie so, dass sie der Kurve folgen, und
   plant jeden Übergang.
5. **Anpassen und anhören.** Songs austauschen, verschieben, fixieren oder entfernen, Übergänge
   ändern und das Set oder einen Teil davon abspielen.
6. **Exportieren**: eine Audiodatei mit ihrer Trackliste.

Alles funktioniert mit Musikdateien auf deinem Computer oder deinen Laufwerken (MP3, FLAC, WAV, M4A und AIFF).
Musik von Streamingdiensten lässt sich nicht verwenden, weil sie kopiergeschützt ist.

# Installieren und starten

## Installieren

Du bekommst es unter <https://github.com/hdsjulian/TrackCatalogue-downloads>. Es gibt zwei Wege,
Faden auf einen PC zu bringen. Beide brauchen Windows 10 oder 11 auf einem gewöhnlichen
PC (x64).

- **Das Installationsprogramm**, `Faden-Setup-0.9.12.exe`. Es legt Faden ins
  Startmenü, öffnet Set-Dateien (`.tcset`) damit und lässt sich unter **Einstellungen › Apps**
  wieder entfernen. Es installiert nur für dich und braucht keinen Administrator.
- **Der Ordner**, `Faden-Windows-0.9.12.zip`. Entpacke ihn irgendwohin, zum Beispiel in
  Dokumente, und starte `Faden.exe`. Es wird nichts installiert.

Die App ist nicht signiert. Beim ersten Start meldet Windows deshalb vielleicht, es habe **deinen
PC geschützt**. Klick auf **Weitere Informationen** und dann auf **Trotzdem ausführen**. Das
passiert nur einmal.

## Sprache

Faden spricht Deutsch, wenn die Anzeigesprache von Windows Deutsch ist, sonst
Englisch. Dieses Handbuch verwendet die deutschen Namen.

## Wo deine Arbeit liegt

- **Deine Kataloge und alles, was die App über deine Songs weiß** (Analyse, deine Bewertungen,
  Korrekturen und Tags), liegen in `%APPDATA%\TrackCatalogue`. Diesen Ordner solltest du
  sichern. Um ihn zu öffnen, tipp `%APPDATA%\TrackCatalogue` in die Adressleiste des Explorers.
- **Sets** sind Dateien (`.tcset`), die du speicherst, wo du willst.
- **Deine Musik** wird von der App nie verändert, verschoben oder gelöscht.

Faden läuft immer nur einmal. Öffnest du ein Set im Explorer, während die App läuft,
öffnet es sich in der App, die schon offen ist.

# Der Katalog

Beim Start öffnet sich das Katalogfenster. Es listet deine Songs mit dem auf, was die Analyse
gefunden hat. Daneben stehen die Details des ausgewählten Songs.

![Das Katalogfenster](images/de/catalogue.png)

## Musik hinzufügen

- **Ordner hinzufügen…** fügt alle MP3-, FLAC-, WAV-, M4A- und AIFF-Dateien eines Ordners und all seiner
  Unterordner hinzu.
- **Songs hinzufügen…** fügt die Dateien hinzu, die du auswählst.
- Du kannst Dateien und Ordner auch aus dem Explorer auf das Fenster **ziehen**.

Songs, die schon im Katalog sind, kommen nicht doppelt hinein. Die App analysiert jeden neuen
Song im Hintergrund; die Spalte **Status** zeigt **Wartet** oder **Wird analysiert…**, und die
Zeile ganz unten zählt, wie viele noch fehlen. Du kannst währenddessen weiterarbeiten.

**Nach neuen Songs suchen** sieht in den Ordnern, die du hinzugefügt hast, nach neuen Dateien
und fügt sie hinzu. Sind Songs nicht mehr dort, wo sie hinzugefügt wurden, fragt die App, bevor
sie sie aus dem Katalog entfernt.

**Entfernen** (oder die Taste Entf) nimmt die ausgewählten Songs aus dem Katalog. Die Dateien
bleiben, wo sie sind.

### Songs ohne Tags

Manche Dateien haben keine Tags: keinen Künstler, Titel oder kein Album in sich. Dann liest die
App die Namen aus der Datei und ihren Ordnern: `Künstler - Album\03 Titel.wav`,
`Künstler\Album\03 Titel.flac` und Bandcamps `Künstler - Album - 03 Titel.mp3` ergeben Künstler,
Album und Titel.

Für jeden Ordner solcher Songs zeigt ein Fenster **Songs ohne Tags**, was gelesen wurde.
Korrigiere, was nicht stimmt, und drück **Bestätigen**; die Dateien selbst bleiben unverändert.
**Überspringen** lässt die Songs, wie sie gelesen wurden, und **Alle überspringen** tut das für
jeden Ordner, der noch wartet. Strg+Z nimmt eine Bestätigung zurück.

Ein Song ohne Album-Tag zeigt den Namen seines Ordners als Album, in Grau: `Künstler - Album` ergibt
„Album“, jeder andere Ordner seinen ganzen Namen. Musik, Downloads und Ähnliches ergeben keins.
**Bestätigen** in „Songs ohne Tags“ oder eine Änderung des Albums machen es zu deinem, in normaler
Schrift.

## Die Spalten

| Spalte | Was sie zeigt |
|------|----------------------|
| Titel, Künstler | Aus den Tags der Datei, sofern du sie nicht bearbeitet hast. |
| Album | Aus den Tags der Datei, sofern du es nicht bearbeitet hast. Ohne Album-Tag der Name des Ordners, in Grau. |
| Dauer | Die Länge des Songs. |
| BPM | Sein Tempo in Schlägen pro Minute. „–“ heißt: kein gleichmäßiger Beat. |
| Rhythmus | **Gleichmäßig** (das Tempo bleibt stabil), **Variabel** (es gibt einen Puls, aber er schwankt) oder **Frei** (kein verlässlicher Puls, etwa bei Drones oder Gesang). |
| Intensität | Von 1 (am ruhigsten) bis 10 (am intensivsten). Ein Bereich wie „2–4“ ist eine Bewertung von dir. |
| Richtung | Wohin der Song auf der Kurve des Sets gehört: **Aufwärts**, **Gleichbleibend**, **Abwärts** oder **Beliebig**. |
| Gesang | Ob der Song Gesang oder Sprache hat: **Kein**, **Etwas** oder **Durchgehend**. Leer, bis du es festlegst. |
| Worte | Ob man seine Worte versteht: **Verständlich**, **Nicht verständlich** oder **Keine**. **Unbekannt**, solange seine Sprache nicht bekannt ist. Zeig mit der Maus darauf, um die Sprache zu sehen. |
| Charakter | Ein paar Worte dazu, wie er klingt, etwa „treibender Beat, perkussiv, hell“. |
| Tags | Deine eigenen Worte, etwa „Trommeln, Gesang, Herz“. |
| Sets | In wie vielen gespeicherten Sets der Song vorkommt. |
| Lautheit | Wie laut er ist, in LUFS. Sets gleichen alle Songs auf dieselbe Lautheit an. |
| Format | MP3, FLAC, WAV, AIFF, AAC oder ALAC (Apple Lossless, in M4A-Dateien), mit seiner Qualität. |
| Status | Was die Analyse gerade macht, oder warum sie fehlgeschlagen ist. |

Werte, die die App selbst ermittelt hat, sind grau. Werte, die du festgelegt hast, stehen in
normaler Schrift, und **deine gelten immer**.

Klick auf den Kopf einer Spalte, um danach zu sortieren. Zieh Zeilen, um sie in eine eigene
Reihenfolge zu bringen.

## Anhören

Doppelklicke auf einen Song, um ihn zu hören, oder wähl ihn aus und drück **Abspielen**.
**Stopp** hält ihn an. Die Zeile unten im Fenster zeigt, was gerade spielt und wo.

### Nur Gesang oder nur Musik

Unter **Abspielen** in den Song-Details: **Hören:** **Beide**, **Gesang** oder **Musik**.
**Gesang** spielt nur Gesang und Sprache, **Musik** alles andere; **Beide** ist der Song, wie er
ist. So hörst du, ob ein Song Gesang hat und ob man die Worte versteht.

- Beim ersten Mal dauert das Umschalten für jeden Song ein paar Sekunden („Wird getrennt…“), dann
  spielt der Song an derselben Stelle weiter.
- Es gilt für jeden Song, den du abspielst, bis du zurückschaltest. Bei jedem Start ist es Beide.
- Beim ersten Mal fragt die App, ob sie ein Modell laden darf (80 MB). Alles geschieht auf deinem
  PC; nichts wird gesendet. In den **Einstellungen** lässt es sich entfernen.
- Es ist nur zum Anhören: Sets, ihre Vorschau und der Export bleiben, wie sie sind.
- Die Trennung ist nicht perfekt: In der Musik hört man den Gesang manchmal noch leise.

## Mehrere Kataloge

Du kannst mehrere Kataloge führen, etwa einen für alle Musik auf diesem PC, einen für ein
bestimmtes Laufwerk und einen für eine Auswahl, an der du gerade arbeitest. Es ist immer einer
offen; gewechselt wird mit der Liste **Katalog** oben im Fenster. Mit dem Knopf **▾** daneben
legst du einen **Neuer Katalog…** an oder benennst den offenen um oder löschst ihn.

Ein Song kann in mehreren Katalogen sein. Was die App über einen Song weiß (seine Analyse, deine
Bewertungen, Korrekturen und Tags), gehört zum Song selbst und ist darum in jedem Katalog
gleich. Es übersteht sogar, wenn du die Tags der Datei in einem anderen Programm änderst. Löschst
du einen Katalog, wird nur seine Liste der Songs gelöscht, nie die Musik und nie, was die App
darüber weiß.

Ein Set gehört zu dem Katalog, in dem es entstanden ist, und verwendet nur dessen Songs.

Um Songs zwischen Katalogen aufzuteilen, klick ausgewählte Songs mit der rechten Maustaste an:
**In Katalog kopieren** legt sie auch in einen anderen Katalog, **In Katalog verschieben** legt sie
dorthin und nimmt sie aus diesem heraus. Sie kommen mit allem, was du festgelegt hast. Verwenden
Sets dieses Katalogs einige davon, nennt die App die Sets und fragt, ob alle, nur die anderen oder
keine verschoben werden. Rückgängig verschiebt sie zurück. Danach fragt sie, ob der andere Katalog
geöffnet werden soll. Mit **Nicht mehr fragen** verschiebst du künftig ohne diese Frage; in den
Einstellungen schaltest du sie wieder ein.

**Datei › Ordner ohne Songs eines anderen Katalogs hinzufügen…** fügt einen Ordner ohne die Songs
hinzu, die ein anderer Katalog hat: Wähl den Katalog (oder Irgendein anderer Katalog), dann den
Ordner. Die App liest jede neue Datei vorher, so erkennt sie einen Song auch, wenn der andere
Katalog ihn an anderer Stelle hat. „Nach neuen Songs suchen“ fügt die ausgelassenen Dateien nicht
hinzu; „Ordner hinzufügen…“ tut es, wenn du sie doch willst.

## Laufwerke

Songs können auf externen Laufwerken liegen. Ist ein Laufwerk nicht angeschlossen, zeigen seine
Songs **Laufwerk nicht angeschlossen** und lassen sich erst wieder abspielen, wenn du es
ansteckst; das merkt die App von selbst. Ein Set, das Songs auf einem nicht angeschlossenen
Laufwerk braucht, wird weder abgespielt noch exportiert, und die App sagt dir, welches Laufwerk
du anschließen sollst.

Verschiebst oder umbenennst du eine Musikdatei auf demselben Laufwerk, findet die App sie
wieder.

# Die Songs richtig einordnen

Die Analyse der App ist ein guter Anfang, aber sie kann nicht wissen, was du über einen Song
weißt. Die Korrekturen lohnen sich: Ein Set ist nur so gut wie das, was die App über seine Songs
weiß.

## Automatische Werte und deine eigenen

Jeder Wert (Rhythmus, BPM, Intensität, Richtung und die Marken) hat einen automatischen Wert aus
der Analyse und, wenn du einen festlegst, deinen eigenen. Dein Wert gilt immer, übersteht eine
neue Analyse und lässt sich mit **Auf automatisch zurücksetzen** zurücknehmen.

## Die Details eines Songs

Wähl einen Song aus, um neben der Liste seine Details zu sehen. **Details** oben im Fenster
blendet sie ein und aus.

![Die Details eines Songs](images/de/song-details.png)

Oben ist die Intensität des Songs über seine Dauer, von Nachtblau (ruhig) bis Feuergelb
(intensiv). Ein Klick setzt die Abspiellinie dorthin, ein Doppelklick spielt von dort, und
an der Linie ziehen bewegt dich durch den Song; **Abspielen**, **−15 s** und **+15 s** steuern die
Wiedergabe. Spielt ein Set gerade diesen Song, zeigt die Linie, wo das Set in ihm ist. Darunter:

**Einordnung**

- **Rhythmus**: Automatisch, oder Gleichmäßig, Variabel oder Frei.
- **BPM**: Tipp ein Tempo ein, oder drück mehrmals im Takt der Musik auf **Tippen**. **½** und
  **×2** korrigieren ein Tempo, das die Analyse mit halber oder doppelter Geschwindigkeit
  gehört hat. **Erkannt** geht zum Tempo zurück, das die Analyse gefunden hat. Dein BPM-Wert
  gilt überall, wo ein Tempo zählt.
- **Um einen halben Beat verschoben**: Kreuz das an, wenn die Beats der App zwischen den
  echten liegen (zum Beispiel auf Offbeat-Hi-Hats).
- **Passt auch bei niedrigerem Maximum**: siehe „Höchste BPM“ unter *Ein Set erstellen*.
- **Intensität**: Tipp eine Zahl von 1 bis 10 ein, oder einen Bereich wie `2-4`, wenn ein Song
  überall darin passt. **Bestätigen** übernimmt den automatischen Wert als deine eigene
  Bewertung („der stimmt“).
- **Richtung**: Songs mit **Aufwärts** kommen nur auf den Weg hinauf zu einem Höhepunkt, Songs
  mit **Abwärts** nur auf den Weg hinunter, Songs mit **Gleichbleibend** auf flache Strecken;
  **Beliebig** hat keine Regel.

**Marken**

- **Intro endet** und **Outro beginnt** markieren, wo der Hauptteil des Songs anfängt und
  aufhört. Die App findet sie selbst; korrigier sie, indem du eine Zeit eintippst (m:ss), oder
  drück **Jetzt**, während der Song an der Stelle spielt. **↺** geht zum automatischen Wert
  zurück.
- **Verwenden ab** und **Verwenden bis** markieren einen Ausschnitt des Songs. Hat ein Song
  einen Ausschnitt, verwendet jedes Set nur diesen, als wäre er der ganze Song. **Ausschnitt**
  bietet die Teile an, die die Analyse gefunden hat (das Intro, den Song ohne Intro und Outro,
  das Outro oder einen Abschnitt, der lebhafter oder ruhiger ist als der Rest), und **Der ganze
  Song** hebt ihn wieder auf. Im Diagramm ist der Ausschnitt hell und der Rest grau: Zieh über
  das Diagramm, um einen Ausschnitt zu markieren, zieh seine Ränder oder seine Mitte, um ihn zu
  ändern. Ein Klick setzt weiter die Abspiellinie.
- **Alle Marken auf automatisch** setzt alle vier zurück.

**Tags**: deine eigenen Worte zum Song, durch Kommas getrennt.

**Info**: die Charakter-Worte, die Lautheit und die Pulsstärke, dazu Titel, Künstler und Album.
Hier korrigierst du die Tags der Datei (nur in der App; die Datei wird nicht verändert).
**Zurück zur Datei** holt die Tags der Datei zurück; **Auf automatisch zurücksetzen** löscht
alle deine Werte für den Song.

Änderst du Künstler oder Album eines Songs und andere Songs aus seinem Ordner hatten dasselbe, fragt
die App: „Auch die 4 anderen Songs aus „Künstler - Album“ ändern?“ **Alle ändern** ändert sie mit,
als ein Schritt für Strg+Z; **Nur diesen Song** lässt sie. Mit **Nicht mehr fragen** hört die Frage
auf; die Einstellungen schalten sie wieder ein.

**Weitere Kopien**: dieselbe Aufnahme in anderen Dateien, zum Beispiel ein MP3 eines Songs, den du
auch als FLAC hast, oder dieselbe Datei in zwei Ordnern. Der Katalog zeigt so einen Song nur einmal,
als seine beste Kopie (verlustfrei vor MP3, dann die höhere Qualität); die anderen Kopien stehen hier
mit Format und Dateiname. Sets nehmen die beste Kopie, oder die nächstbeste, wenn ihr Laufwerk nicht
angeschlossen ist, und deine Bewertungen an einer Kopie gelten für den Song. Die App erkennt Kopien
daran, wie sie klingen; andere Schreibweisen in den Tags spielen keine Rolle, und ein Radio-Edit oder
ein Remaster bleibt ein eigener Song. Sind zwei Dateien doch nicht derselbe Song, trennt
**Das sind verschiedene Songs** sie dauerhaft.

Felder werden übernommen, wenn du die Eingabetaste drückst oder das Feld verlässt.

## Tonarten

Die Analyse findet die **Tonart** jedes Songs, etwa „a-Moll“, für den ganzen Song und für jeden
Teil, an dem sich die Musik ändert. Songs ohne klare Tonart, etwa Trommeln oder ein Drone, zeigen
„–“. Die Spalte **Tonart** zeigt sie, und in den Details des Songs legst du mit **Tonart** deine
eigene fest, oder **Keine klare Tonart**.

Beim Generieren bevorzugt die App Nachbarn, deren Tonarten dort zusammenpassen, wo sie sich
überlappen. Die Tonart wiegt nie schwerer als die Intensitätskurve: Sie entscheidet nur zwischen
Songs, die etwa gleich gut passen. In der Zeitleiste zeigt ein kleiner orangefarbener Punkt an
der Marke eines Übergangs, dass die Tonarten dort nicht zusammenpassen, und die Nahansicht des
Übergangs nennt beide. Songs spielen immer in ihrer eigenen Tonhöhe.

## Pegel

In einem Set spielt jeder Song gleich laut: Die App gleicht sie nach Messung aus. Klingt einer
neben den anderen trotzdem zu laut oder zu leise, spiel ihn ab und zieh **Pegel** in seinen
Details: −6 bis +6 dB, in Schritten von 0,5 dB, und du hörst die Änderung sofort. Lässt du los,
bleibt sie, für diesen Song in jedem Set; **↺** stellt ihn wieder auf „Wie ausgeglichen“. Die
Vorschau spielt Songs so laut wie ein Set, du hörst also, was das Set tun wird. Der Pegel ändert
die Intensität eines Songs nicht. Im Set zeigt die Zeile des Songs „Pegel +1,5 dB, im Katalog
eingestellt“.

## Gesang und Worte

Ein Song, dessen Worte man versteht, holt einen in den Kopf. Ein Gesang auf Sanskrit, Summen oder
das „Aah“ eines Chors tun das nicht. Deshalb hat jeder Song zwei Werte:

- **Gesang**: ob er Gesang oder Sprache hat: **Kein**, **Etwas** oder **Durchgehend**. Die Analyse hört Sekunde für
  Sekunde auf Stimmen, Gesang, Sprache, Chant oder einen Chor und ermittelt den Anteil der Sekunden
  damit: ein paar ergeben **Etwas**, der größte Teil des Songs **Durchgehend**. Songs, die vor Version 0.8
  analysiert wurden, werden einmal im Hintergrund angehört.
- **Worte**: ob man seine Worte versteht: **Verständlich**, **Nicht verständlich** oder **Keine**.

Eine Sprache wählst du nie. Für Songs mit Gesang schlägt die App die Sprache des Songtexts bei
MusicBrainz nach, einer öffentlichen Musikdatenbank, nachdem der Song analysiert ist. Nur Künstler
und Titel werden gesendet. Songs ohne Gesang werden nicht nachgeschlagen: Ihre Worte sind **Keine**. Ist die Sprache eine, die man versteht, steht bei Worte **Verständlich**; bei jeder
anderen **Nicht verständlich**; bei einem Song ohne Text **Keine**. Solange die Sprache nicht
bekannt ist, steht dort **Unbekannt**, in hellem Grau. Automatische Werte sind grau, deine in
normaler Schrift, und **deine gelten immer**. Ein Song, bei dem du Gesang **Kein** festgelegt hast,
hat keine Worte.

Leg beide in den Details des Songs fest, oder klick mehrere Songs mit rechts an und wähl
**Gesang** oder **Worte**. **Worte › Sprache neu nachschlagen** oder **Neu nachschlagen** in den
Details fragt MusicBrainz noch einmal. Die Zeile **Sprache** in den Details sagt, was gefunden
wurde, etwa „Deutsch, von MusicBrainz“.

**Die Sprache heraushören.** MusicBrainz kennt nicht jeden Song. Für Songs mit Gesang, die es nicht
findet, bietet die App einmal an, auf diesem Computer zuzuhören: Sie lädt einmal ein Sprachmodell
mit etwa 140 MB herunter (Whisper von OpenAI, frei verwendbar) und hört dann die Sprache in den 30
Sekunden jedes Songs mit dem meisten Gesang heraus. Gesendet wird nichts; die Songs bleiben auf
deinem Computer. Die Zeile **Sprache** sagt dann etwa „Deutsch, durch Anhören“. Ist sich Whisper nicht sicher,
steht dort **Unklar**, und Worte gilt als **Nicht verständlich**: Wenn die App es nicht erkennt, verstehen
es die Zuhörenden meist auch nicht. **Worte › Sprache durch Anhören erkennen** oder **Anhören** in den Details hört sich ausgewählte Songs
noch einmal an und fragt nach dem Herunterladen, falls das Modell fehlt.

**Datei › Einstellungen** hat dafür drei Einstellungen:

- **Sprache der Songs online nachschlagen**: an, solange du es nicht ausschaltest. Aus, wird nichts
  gesendet, und Worte bleibt Unbekannt, solange du es nicht festlegst.
- **Sprachmodell**: ob das Modell zum Anhören heruntergeladen ist; **Entfernen** löscht es.
- **Verstandene Sprachen**: Hak die Sprachen an, die deine Gruppen verstehen. Am Anfang sind
  Englisch und die Sprache von Windows angehakt. Änderst du die Liste, ändern sich die Worte aller
  Songs auf einmal.

Ein Set kann Songs mit verständlichen Worten weglassen: siehe „Die Optionen des Sets“ unter *Ein
Set erstellen*.

## Teile auslassen

Um einen Abschnitt eines Songs auszulassen, etwa eine lange Stille oder einen gesprochenen Teil,
klick unter seiner Intensität in den Details des Songs auf **Teile auslassen…** und zieh über den
Abschnitt. Seine Kanten rasten dort ein, wo sich die Musik ändert, oder auf einem Beat; zieh eine
Kante, um sie zu verschieben. Klick einen Abschnitt an, um ihn auszuwählen: **−** und **+** machen
seinen Übergang kürzer oder länger, **Entfernen** nimmt ihn weg. Spiel den Song dabei ab: Er
springt über die Abschnitte, mit einer kurzen Überblendung, einen Beat lang, oder 2 Sekunden ohne
Beat.

Dann:

- **Diesen Song ändern** behält die Abschnitte beim Song: Er lässt sie in jedem Set, in der
  Vorschau und beim Export aus. Die Datei wird nicht verändert. **Ganzen Song spielen** holt sie
  zurück.
- **Als neuen Song sichern…** fügt einen zweiten Song hinzu, „Titel (edited)“, mit allem, was du
  bei diesem eingestellt hast. Die App fragt, ob er eine eigene Datei sein soll: **Ja** schreibt
  eine FLAC-Datei (bei einer WAV eine WAV) neben das Original, mit Titel, Künstler, Album und Cover;
  **Nein** fügt einen Song hinzu, der die Originaldatei ohne diese Teile spielt. Die Originaldatei
  wird nie verändert.

## Mehrere Songs auf einmal ändern

Wähl mehrere Songs aus (Strg+Klick, Umschalt+Klick oder Strg+A). Die Details zeigen dann
**Künstler** und **Album** für alle: Tipp eins ein und drück die Eingabetaste, dann gilt es für jeden
ausgewählten Song. Ein Feld, in dem grau „Mehrere“ steht, bleibt für jeden Song, wie es ist,
solange du es leer lässt.

Klick sie mit der rechten Maustaste an für:

- **Rhythmus**, **Intensität** und **Richtung**, jeweils mit ihrer Auswahl.
- **Intensität bestätigen**, **Auf automatisch zurücksetzen**, **Marken auf automatisch**.
- **Titel bearbeiten…**, **Künstler festlegen…**, **Album festlegen…** und **Zurück zur Datei**.
- **Neu analysieren**.
- **BPM verdoppeln**, **BPM halbieren** und **Erkannte BPM verwenden**.
- **Im Explorer zeigen** und **Aus dem Katalog entfernen**.

## Intensität mit der Tastatur bewerten

Wähl einen oder mehrere Songs aus und drück:

- **1** bis **9**, um ihre Intensität zu bewerten, **0** für 10;
- **C**, um die automatische Intensität als richtig zu bestätigen.

## Der App dein Gefühl für Intensität beibringen

Die automatische Intensität beginnt mit allgemeinen Regeln. Je mehr Songs du bewertest oder
bestätigst, desto besser kann sie lernen, wie *du* Intensität hörst:

1. Bewerte mindestens 10 Songs, besonders solche, bei denen sie falschliegt, und bestätige die,
   bei denen sie richtigliegt.
2. Drück oben im Fenster **Neu trainieren**. Der Knopf zeigt, wie viele Bewertungen neu sind,
   etwa „Neu trainieren (12 neue)“.

Das Training dauert etwa eine Sekunde. Die neue Art, Intensität einzuschätzen, wird nur
übernommen, wenn sie deine Bewertungen besser trifft als die bisherige. Die App sagt dir so oder
so Bescheid, mit den Songs, die sich am meisten geändert haben. Songs, die du bewertet hast,
behalten deine Bewertung. Strg+Z macht ein Training rückgängig. Jeder Katalog lernt für sich.

Der Hinweis unten in den Details eines Songs sagt, wo der Katalog steht und wie viele
Bewertungen ihm noch fehlen.

# Ein Set erstellen

## Ein Set anfangen

Drück **Neues Set** (Strg+N). Sind zwei oder mehr Songs ausgewählt, besteht der **Pool** des
neuen Sets (die Songs, die es verwenden darf) aus diesen Songs; sonst aus dem ganzen Katalog.

**Set öffnen…** (Strg+O) öffnet ein gespeichertes Set. Du kannst auch eine `.tcset`-Datei im
Explorer doppelklicken.

## Das Set-Fenster

![Ein Set: oben die Optionen, die Zeitleiste, die Reihenfolge und die Nahansicht des
ausgewählten Übergangs](images/de/set.png)

Von oben nach unten:

- **Die Optionen**: die Dauer, Generieren, die Art der Übergänge, die höchste BPM, die
  Tempolinie und zwei Einstellungen zu Songs aus anderen Sets.
- **Die Wiedergabe**: Abspielen, −30 s und +30 s, wo das Set gerade spielt, und die Knöpfe für
  Zoom und Ansicht.
- **Die Zeitleiste**: die Phasen, die Intensitätskurve, die Songs als Silhouetten ihrer eigenen
  Intensität, und die Zeit.
- **Die Reihenfolge**: jeder Song und jeder Übergang als Zeile, mit Start, BPM, Intensität und
  Dauer.
- **Die Details** des ausgewählten Songs oder Übergangs.
- **Speichern und Exportieren**, und eine Zeile, die sagt, was die App zuletzt getan hat.

Links ist der **Pool**.

## Dauer und Generieren

Leg die **Dauer** als Bereich in Minuten fest, etwa 58 bis 62 (die Voreinstellung).
**Generieren** (Strg+G) wählt Songs aus dem Pool, die eine Dauer in diesem Bereich füllen und der
Kurve folgen, und plant die Übergänge.

Ein neues Set fragt zuerst **Wie soll dieses Set entstehen?**, mit den Einstellungen, nach denen
Generieren wählt: die Dauer, lange Songs in mehreren Teilen, Songs schneiden, um der Kurve zu
folgen, die höchste BPM, Tonarten, verständliche Worte, die Gruppe und Songs aus anderen Sets.
Änder, was du magst, oder drück einfach die Eingabetaste zum Generieren. **Alle Optionen…** behält
deine Auswahl und öffnet stattdessen die Optionen des Sets. Mit **Für neue Sets übernehmen** beginnt
jedes neue Set mit dieser Auswahl, ohne die Gruppe; **Neue Sets auf Standard zurücksetzen** in den
Einstellungen macht das rückgängig.

- **Generieren** behält die Songs, die du fixiert oder von Hand platziert hast, und füllt die
  Zeit drumherum.
- **Neu generieren** (Strg+Umschalt+G) versucht ein anderes Set: Es wählt neu aus. Deine
  Einstellungen für einen Übergang kommen zurück, wo immer dieselben zwei Songs wieder
  aufeinandertreffen.
- **Set › Mit Einstellungen generieren…** fragt noch einmal nach den Einstellungen und generiert dann.

Kann der Pool die Dauer nicht füllen, sagt die App das. Sets können bis zu 4 Stunden lang sein.

Es gibt keinen eigenen Schritt zum „Berechnen“: Sobald du etwas änderst, wird das Set sofort neu
geplant, und was du hörst, ist immer das aktuelle Set.

### Einen Teil des Sets neu erzeugen

So machst du einen Abschnitt des Sets neu, ohne den Rest anzurühren:

- Klick in der Zeitleiste einen Song an und dann mit gedrückter Umschalttaste einen anderen: Die
  Songs dazwischen sind als eine Folge ausgewählt und gemeinsam umrandet. Die Zeile unter dem Set
  sagt, wie viele Songs es sind, wo die Folge beginnt und endet und wie lang sie ist.
- **Diese Songs neu erzeugen**, am Ende dieser Zeile oder im Rechtsklickmenü eines Songs der Folge,
  wählt sie neu, wie Generieren es täte: Kurve, Optionen des Sets und Phasenregeln gelten. Die Songs
  davor und danach bleiben, ebenso fixierte Songs darin.
- Der neue Teil dauert gleich lang, auf 30 Sekunden genau; die Zeile sagt, um wie viel, etwa
  „4 Songs neu erzeugt · +0:12“. Die ersetzten Songs kommen nur wieder, wo nichts anderes passt.
- Noch einmal drücken gibt eine andere Wahl; Strg+Z geht Druck für Druck zurück.
- **Diesen Song neu erzeugen** im Rechtsklickmenü eines Songs in der Zeitleiste macht dasselbe für
  einen Song: Daraus können ein oder mehrere Songs etwa seiner Länge werden.
- **Diese Phase neu erzeugen** im Rechtsklickmenü einer Phase tut es für die Songs, deren Mitte in
  der Phase liegt.

Nicht während ein Set live läuft: Dann ist **Ändern** im Live-Fenster der Weg.

## Die Intensitätskurve

Die Kurve sagt, wie intensiv das Set vom Anfang bis zum Ende sein soll. Sie ist als Landschaft
gezeichnet, mit der Intensität (1 bis 10) links. Die Silhouetten der Songs darunter zeigen, wie
gut sie ihr folgen.

- **Zieh** einen Punkt, um ihn zu verschieben.
- **Klick** auf die Linie, um einen Punkt hinzuzufügen (oder drück und zieh).
- **Doppelklicke** einen Punkt, oder wähl ihn aus und drück Entf, um ihn zu entfernen.
- **Rechtsklick** bietet dasselbe.
- **Kurve ▾** bietet fertige Formen: **Breathwork-Bogen** (die Voreinstellung), **Langer
  Aufbau**, **Zwei Gipfel** und **Sanfte Welle**.

Die Kurve gilt relativ zur Dauer des Sets, darum passt dieselbe Form zu einem Set von einer
Stunde wie von drei Stunden.

Die App liest die Kurve in drei Arten von Strecken: **aufwärts** (zu einem Höhepunkt hin),
**abwärts** (nach einem Höhepunkt) und **flach**. Dort zählt die **Richtung** eines Songs.

## Phasen

Die Leiste über der Kurve benennt die Abschnitte des Sets. Neue Sets beginnen mit den vier
Phasen des klassischen Bogens: **Evokativ**, **Durchbruch**, **Herz** und **Meditativ**.

- Zieh die Linie zwischen zwei Phasen, um sie zu verschieben.
- Doppelklicke den Namen einer Phase für ihre **Phasenregeln**; dort kannst du sie auch
  umbenennen.
- Ein Rechtsklick bietet **Phasenregeln…**, **Phase hier hinzufügen**, **„…“ umbenennen…** und
  **Phase entfernen**. Steht **Verständliche Worte** des Sets auf **Je Phase**, bietet das Menü
  auch **Verständliche Worte weglassen**.

Die Linien zwischen den Phasen hängen an der Kurve: Wenn du einen Punkt der Kurve ziehst, wandern
die Phasen daneben mit, sodass eine Phase bei ihrem Teil der Kurve bleibt.

Phasen sind Beschriftungen für dich, bis du ihnen Regeln gibst (unten). Eine Phase, die
verständliche Worte weglässt, hat hinter ihrem Namen ein kleines durchgestrichenes „Aa“; eine Phase
mit Regeln nennt sie hinter ihrem Namen, in Lila. Phasen werden beim Abspielen gezeigt und im
Live-Fenster.

### Phasenregeln

Jede Phase kann sagen, welche Songs in ihr spielen dürfen und wie sie spielen. Jede Regel steht
zuerst auf **Egal** oder **Wie im Set**, und ein neues Set hat keine. **OK** behält die Änderungen,
als einen Schritt zum Rückgängigmachen.

Welche Songs:

- **Gesang**: **Egal**, **Keine verständlichen Worte** oder **Kein Gesang**: weder Gesang noch
  Sprache, wie die Spalte Gesang im Katalog es sagt, deine Korrekturen eingeschlossen.
- **Raum zum Sprechen**: kein Gesang in den ersten 1 bis 5 Minuten der Phase, Überblendungen
  eingeschlossen, während du den Raum anleitest. Ein Song mit langem instrumentalem Anfang kann die
  Phase beginnen.
- **Beat**: **Egal**, **Gleichmäßiger Beat** oder **Kein gleichmäßiger Beat**.
- **Tempo**: von … bis … BPM, ein Ende darf leer bleiben. Ein Song ohne gleichmäßigen Beat passt
  zu jedem Bereich.
- **Nur mit Tags** und **Nie mit Tags**: Tags, durch Kommas getrennt. Der Hinweis unten nennt die
  Tags im Pool.
- **Songs**: **Egal**, **Frisch** oder **Vertraut**. Mit einer Gruppe ist ein Song frisch, den die
  Gruppe in der Zeit aus den Einstellungen nicht hatte, und vertraut einer aus ihren früheren Sets;
  ohne Gruppe ist ein Song frisch, den kein anderes gespeichertes Set verwendet, und vertraut einer,
  den ein anderes Set verwendet.
- **Ein Song pro Künstler**.

Wie sie spielen:

- **Ganze Songs**: nicht nach der Kurve geschnitten, kein anderer Teil des Songs noch einmal, kein
  Loop wiederholt, kein Start nach dem Intro.
- **Keine Loops**: hier wird kein Loop wiederholt.
- **Übergänge**, **Überblendungen**, **Blendenform** und **Tonarten**: die eigenen der Phase oder
  **Wie im Set**. Ein Übergang folgt der Phase des kommenden Songs.

Ein Song gehört zu jeder Phase, die er berührt, Überblendungen eingeschlossen; dafür, wie Songs
spielen, gehört er zur Phase, in der seine Mitte liegt. Der Hinweis unten sagt, wie viele Songs im
Pool die Regeln einhalten.

Generieren hält die Regeln ein, ebenso Verlängern, Kürzen und die anderen Live-Änderungen. Halten
zu wenige Songs sie ein, sagt Generieren, welche Phase zu kurz kam; hält sie keiner ein, sagt es das
vor dem Generieren und lässt das Set, wie es ist. Ein Song, den du von Hand gegen eine Regel
platzierst, bleibt: Er bekommt ein lila Warnzeichen, sein Titel nennt die Regel, und die Zeile unter
dem Set führt ihn auf. Vorlagen behalten die Regeln.

## Vorlagen

Die Form eines Sets lässt sich als **Vorlage** behalten: Kurve, Phasen, Länge, Tempolinie,
höchste BPM, Art der Übergänge, Länge der Überblendungen und verständliche Worte, aber nicht seine
Songs.

- **Kurve ▾ › Als Vorlage sichern…** sichert die Form des Sets unter einem Namen. Derselbe Name
  ersetzt eine Vorlage.
- Die Vorlagen stehen in **Kurve ▾** unter den fertigen Formen: Wähl eine, um dem offenen Set
  ihre Form zu geben.
- Im Katalog beginnt das **▾** neben **Neues Set** ein neues Set aus einer Vorlage.
- **Kurve ▾ › Vorlagen verwalten** bietet für jede **Exportieren…** (eine Datei zum
  Weitergeben), **Importieren…** und **Löschen…**.

## Die Optionen des Sets

**Optionen ▾** enthält ein paar Einstellungen für das ganze Set:

- **Beginnt um…**: wann die Sitzung beginnen soll, etwa 10:15. Die Zeitachse und die Reihenfolge
  zeigen dann auch Uhrzeiten, etwa „0:30 · 10:45“. Leer lassen für keine.
- **Gruppe**: für wen das Set ist, etwa „Dienstagsgruppe“. Generieren bevorzugt dann Songs, die
  die anderen gesicherten Sets der Gruppe nicht verwenden, und zwar umso mehr, je kürzer ihr
  Sichern zurückliegt. In den **Einstellungen** legst du fest, wann so ein Song wieder frisch ist:
  nach 4 Wochen, 8 Wochen, 3 Monaten oder nie. Die Notizen im Pool sagen etwa „Dienstagsgruppe
  hatte ihn vor 3 Wochen“.
- **Vorlauf** und **Nachlauf**: Songs aus dem Pool, die vor und nach dem Set immer wieder spielen
  (siehe Live spielen). Hak die Songs im jeweiligen Menü an.
- **In Minuten planen**: Jede Phase bekommt eine Länge in Minuten, und die Länge des Sets ist ihre
  Summe. **Minuten der Phasen…** fragt sie in einer Zeile ab, etwa „15, 20, 15, 10“. Die Kurve
  behält in jeder Phase ihre Form, gestaucht oder gedehnt, und das Set kann bis zu 5 Minuten
  kürzer oder länger werden. Solange das an ist, zeigen die Längenfelder nur das Ergebnis.
- **Tonarten**: wie wichtig es Generieren ist, dass die Tonarten benachbarter Songs dort
  zusammenpassen, wo sie sich überlappen: dieselbe Tonart, ihre Paralleltonart oder ein Schritt im
  Quintenzirkel. **Aus** beachtet Tonarten nicht; **Etwas** ist voreingestellt; **Stark**
  gewichtet einen Missklang fünfmal so viel; **Muss passen** lässt unpassende Tonarten nie aufeinander
  folgen. Songs ohne klare Tonart passen zu allem.
- **Verständliche Worte**: ob Generieren Songs verwendet, deren Worte man versteht (siehe „Gesang
  und Worte“ unter *Die Songs richtig einordnen*):
  - **Einbeziehen**: Es verwendet sie wie alle anderen.
  - **Weglassen**: Es lässt sie im ganzen Set weg, auch in Übergängen.
  - **Je Phase**: Es lässt sie in den Phasen weg, die du wählst: Klick eine Phase in der Leiste
    über der Kurve mit rechts an und wähl **Verständliche Worte weglassen**.
- **Songs schneiden, um der Kurve zu folgen**: Generieren darf einen Song früher enden oder später
  beginnen lassen, wo seine Musik wechselt und die Kurve sich um einen Punkt oder mehr von ihm
  entfernt hat. Es darf auch Intros und Outros weglassen, wo das Set dann besser zur Kurve passt.
  In neuen Sets an. **Ungeschnitten spielen** in den Details eines Songs spielt ihn wieder ganz.
- **Kürzeste Zeit, die ein geschnittener Song allein spielt**: 30 s, 60 s, 90 s (voreingestellt),
  2 Min. oder 3 Min. Ein geschnittener Song spielt mindestens so lange allein, zwischen den
  Überblendungen hinein und hinaus. Generieren schneidet einen Song nur dort, wo er lang genug
  dafür ist und für zwei übliche Überblendungen: bei 90 s mindestens 2:30. Wo diese Überblendungen
  mehr bräuchten, werden sie kürzer. Ganze Songs behalten ihre Überblendungen.
- **Lange Songs in mehreren Teilen verwenden**: Generieren darf einen langen Song ganz spielen, nur
  seinen besten Teil oder mehrere Teile an verschiedenen Stellen im Set, wo jeder zur Kurve passt.
  Von einem 15-Minuten-Song, der ruhig, dann wild und wieder ruhig ist, kann der wilde Teil am
  Höhepunkt des Sets spielen und ein ruhiger am Ende. Geteilt werden nur Songs, deren Intensität
  sich deutlich ändert, und zwar dort, wo ihre Musik wechselt; ein langer Song auf einer Stufe
  bleibt ganz. Die Teile müssen nicht in der Reihenfolge des Songs kommen, aber zwei folgen nie
  direkt aufeinander, und keine Stelle spielt zweimal. In neuen Sets an, in deinen bisherigen aus.
- **Lange Songs: ab**: wie lang ein Song dafür sein muss, von 6 bis 20 Minuten; voreingestellt
  sind 10.
- **Teile eines langen Songs, höchstens**: 1, 2, 3 (voreingestellt) oder unbegrenzt. Mit 1 spielt ein
  langer Song nur an einer Stelle, ganz oder mit seinem besten Teil.

  Die Details eines Songs sagen, welcher Teil spielt, etwa „Teil 2 von 3 eines langen Songs“;
  **Ungeschnitten spielen** spielt dort den ganzen Song. Ein langer Song, den du fixiert hast, kommt
  nicht mit anderen Teilen wieder.

  Fixierte Songs bleiben, wo sie sind. Songs, deren Worte noch unbekannt sind, können verwendet
  werden: Nach deiner Wahl sagt die Statuszeile, wie viele solche Songs der Pool hat. Verlängern,
  Kürzen und Set anpassen halten sich während des Abspielens an dieselbe Regel. Kann der Pool das
  Set ohne sie nicht füllen, sagt Generieren, wo sie weggelassen wurden.

## Höchste BPM

**Höchste BPM** legt das schnellste Tempo fest, das das Set haben soll; leer heißt
unbegrenzt. Ein Song über dem Maximum wird nicht langsamer gemacht. Generieren lässt ihn weg,
außer du hast ihn gesetzt oder selbst platziert; dann ist er rot markiert, mit **zu schnell** und
seinem Tempo.

Es zählt der BPM-Wert eines Songs, wie ihn der Katalog zeigt, mit deinen Korrekturen: Ein
Trommelstück, das mit 220 BPM erkannt wurde, gilt bei einem Maximum von 130 als zu schnell, bis
du es halbierst.

Ist ein Song trotzdem in Ordnung, kreuz in seinen Details **Passt auch bei niedrigerem
Maximum** an, oder wähl im Pool **Passt, trotzdem verwenden**. Das gilt für den Song in jedem
Set.

## Die Tempolinie

![Die Tempolinie, bearbeitet mit eingeschaltetem „Tempo“](images/de/tempo-line.png)

Die Tempolinie ist eine freiwillige Vorgabe für die Tempi der Songs über das Set hinweg,
gestrichelt über der Kurve gezeichnet, mit einer BPM-Skala rechts. Kreuz **Tempolinie von** an
und leg ihren Bereich fest, etwa 80 bis 128 BPM.

Zuerst **folgt sie der Intensitätskurve**: Sie hat die Form der Kurve, gestreckt über diesen
Bereich. Willst du ihr eine eigene Form geben, drück **Tempo** und zieh die Punkte der
Tempolinie wie bei der Kurve; **Der Intensität folgen** verbindet sie wieder mit der Kurve.

Die Tempolinie lenkt nur sanft, welche Songs gewählt werden: Wenn sie und die Intensitätskurve
sich widersprechen, gewinnt die Intensität. Sie macht nie einen Song schneller oder langsamer.
Songs ohne gleichmäßigen Beat beachten sie nicht.

## Songs in anderen Sets

- **Songs aus keinem anderen Set bevorzugen** (bei neuen Sets an): Songs, die schon in anderen
  gespeicherten Sets vorkommen, werden nur verwendet, wo sie deutlich besser passen als die
  anderen. Songs, die du gesetzt oder selbst platziert hast, werden immer verwendet.
- **In Arbeit**: Kreuz das an, solange du noch an einem Set arbeitest; dann zählen seine Songs
  in deinen anderen Sets nicht als verwendet.

Die Spalte **Sets** im Katalog, der Pool und die Details eines Songs zeigen, welche anderen Sets
einen Song verwenden.

## Der Pool

![Links der Pool, rechts ein im Set ausgewählter Song mit den Songs, die an seine Stelle passen
würden](images/de/pool.png)

Der Pool listet die Songs, die dieses Set verwenden darf. Um lange Titel zu sehen, zieh die Kante
zwischen Pool und Set nach rechts; der Pool behält diese Breite in jedem Set. Die erste Spalte
zeigt die Regel jedes Songs:

| Zeichen | Bedeutung |
|----|------------------------|
| ✔ | **Gesetzt**: Er muss irgendwo ins Set. |
| ✗ | **Ausgeschlossen**: Er wird nie gewählt. |
| · | Er ist gerade im Set. |
| (keins) | **Erlaubt**: Er darf gewählt werden. |

Die Spalte **Hinweise** sagt, was sonst noch zählt: wohin im Set der Song gehört (etwa
„@2–4“), **zu schnell** für die höchste BPM, **auch in** anderen Sets, oder nur ein Ausschnitt
des Songs.

- **Leertaste** setzt die ausgewählten Songs, oder macht sie wieder frei.
- **Entf** nimmt sie aus dem Pool.
- **Doppelklick** spielt einen Song ab.
- **Rechtsklick** bietet:
  - **Verwenden**: Erlaubt, Gesetzt oder Ausgeschlossen.
  - **Position im Set…**: wohin im Set der Song gehört, in Zehnteln des Sets. 1 ist das erste
    Zehntel, 10 das letzte; „2-4“ heißt 10 bis 40 % des Wegs. Lass es leer, damit Intensität
    und Richtung entscheiden.
  - **Passt, trotzdem verwenden**, für einen Song über der höchsten BPM.
  - **Ans Ende des Sets anfügen** und **Nach dem ausgewählten Song einfügen**.
  - **Aus dem Pool entfernen**.
- **Pool ▾** ganz unten: **Ganzen Katalog hinzufügen**, **Im Katalog ausgewählte Songs
  hinzufügen**, **Ausgewählte aus dem Pool entfernen** und **Alle gesetzten Songs abwählen**.

**Gesetzt** heißt „irgendwo in diesem Set“. Soll ein Song genau dort bleiben, wo er ist,
**fixier** ihn stattdessen (siehe unten).

**Wiederholen** (Rechtsklick) legt fest, ob Generieren einen Song mehrmals verwenden darf. **Wie im
Set** ist voreingestellt und überlässt es **Lange Songs in mehreren Teilen verwenden** in den
Optionen des Sets; **Einmal** lässt den Song nur an einer Stelle spielen, egal was das Set sagt. Die
beiden anderen bringen ihn wieder, wie lang er auch ist, jedes Mal mit einem anderen Teil: dem Intro,
der Mitte, dem Outro oder einem Abschnitt, der heraussticht.
**Andere Teile** spielt jeden Teil höchstens einmal; **Auch die Mitte wieder** lässt auch die
Mitte wiederkommen. Zwei Teile eines Songs folgen nie direkt aufeinander. Die Notizen zeigen „↻“
mit der Wahl. Ziehst du so einen Song auf die Zeitleiste, wenn er schon im Set ist, kommt sein
nächster Teil dazu.

Beim Wählen setzt Generieren außerdem nie mehr als zwei Songs desselben Künstlers hintereinander.

## Die Zeitleiste lesen

- **Die Songs** sind als Silhouetten ihrer eigenen Intensität gezeichnet und laufen ineinander,
  wo sie sich überlappen. Klick einen an, um ihn auszuwählen.
- **Die Übergänge** sind die Zeichen zwischen den Songs: ein Metronom, wo die Beats angeglichen
  sind, ein Kreuz, wo die Songs einfach überblenden. Klick eines an, um den Übergang
  auszuwählen.
- **Ein roter Punkt** markiert einen Song über der höchsten BPM.
- **Ein schraffiertes Band** unter den Songs zeigt, wo weniger als vier Songs aus dem Pool zur
  Kurve passen („Hier passen nur 2 Songs“, „Hier passt kein Song“). Füg Songs hinzu, die dort
  passen würden, oder ändere die Kurve.
- **Die Abspiellinie**: immer da, auch bei 0:00, mit ihrem Griff auf der Zeitachse. Ein Klick auf
  die Zeitachse setzt sie dorthin; das Set spielt weiter oder bleibt pausiert, wie es war. Zieh an
  der Linie oder entlang der Achse, um dich durchs Set zu bewegen. Ein Doppelklick auf die Achse
  spielt von dort.
- **Hineingezoomt** folgt die Zeitleiste der Linie, während das Set spielt. Scrollst oder zoomst
  du, folgt sie nicht mehr; **Folgen** oben rechts in der Kurve, oder Abspielen, schaltet es wieder ein.

**← und →** gehen durch die Songs und Übergänge. **Doppelklicke** einen Song, um von dort
abzuspielen.

**Zoomen** mit **−**, **+** und **Einpassen**, oder mit Strg und dem Mausrad. Durch das Set
scrollst du mit dem Mausrad oder der Bildlaufleiste.

## Ebenen der Diagramme

Die kleinen Knöpfe links direkt über den Songs wählen, was die Songs zeigen. Jeder geht für sich
an und aus, in jeder Mischung:

- **Intensität:** die Intensität des Songs, wie bisher. Am Anfang allein an.
- **Wellenform:** die Lautstärkespitzen des Songs, zehn pro Sekunde. Über der Intensität ist sie
  ein Umriss, allein ist sie gefüllt. Songs, die vor Version 0.8 analysiert wurden, zeigen ihre
  gröbere Lautheit, bis ihre Wellenform einmal im Hintergrund gemessen ist.
- **Gesang:** die Stellen mit Gesang oder Sprache, leicht schattiert.
- **Lautstärke:** die Lautstärkelinie des Sets (unten).

**Alt+1** bis **Alt+4** schalten sie, auch im Menü **Ansicht** des Katalogs; **Alt+0** schaltet
die ersten drei an oder zurück auf die Intensität allein. Die Wahl gilt für jedes Diagramm (die
Zeitleiste, den Teil eines Songs im Set, die Nahansicht eines Übergangs und das Diagramm eines
Songs im Katalog) und bleibt erhalten.

## Die Lautstärkelinie des Sets

**Lautstärke** (Alt+4) zeigt eine Linie über den Songs: die Lautstärke des Sets, bei 0 dB, bis du
sie änderst. Klick auf die Linie, um einen Punkt hinzuzufügen, zieh einen Punkt nach oben oder
unten (von −24 dB bis +12 dB), und doppelklick ihn, um ihn zu entfernen. Ein Punkt in der Nähe von
0 dB rastet dort ein. Die kleine Raute zwischen zwei Punkten biegt die Linie: erst schneller oder
erst langsamer. Die Linie bleibt an ihrer Zeit im Set, egal welche Songs dort spielen, und wirkt
vor dem Limiter, sodass lauter nie übersteuert. Sobald sie Punkte hat, wird sie immer gezeigt.
Verlängern, Kürzen und Set anpassen verschieben sie mit dem Set. **Optionen › Lautstärke
zurücksetzen** entfernt alle Punkte.

## Ein Song im Set

![Ein im Set ausgewählter Song](images/de/song-in-set.png)

Die Details unter der Zeitleiste gehen das Set Stück für Stück durch: Die Leiste darunter, Shift
und das Mausrad oder seitliches Scrollen gehen von Song zu Übergang zu Song und wählen aus, was
sie zeigen. Während das Set spielt, folgen die Details dem, was gerade läuft, beim Überlappen
zweier Songs dem Übergang. Gehst du selbst weiter, hören sie damit auf; **Folgen** oder eine
Auswahl in der Zeitleiste bringt es zurück.

Wähl einen Song aus, in der Zeitleiste oder in der Reihenfolge, und du siehst:

- **Den Ausschnitt, der spielt**, über den ganzen Song gezeichnet, mit seinen Blenden. Zieh
  seine Ränder, oder den Griff an seiner Oberkante, um den ganzen Ausschnitt zu verschieben. Das
  ändert den Ausschnitt des Songs in jedem Set, wie seine Marken, und hier spielt der Song sofort,
  was du gezogen hast. Das gilt auch für den letzten Song, den das Set sonst früher enden lässt,
  damit es in seine Länge passt: Das Set wird dann länger.
- **Ein Stück weglassen, nur in diesem Set.** Zieh über den Ausschnitt, um ein Stück zu
  markieren, etwa einen ruhigen Mittelteil, und drück **Weglassen** (oder Entf). Der Song wird
  hier kürzer, und die Songs danach rücken nach vorn; andere Sets und der Katalog behalten ihn
  ganz. Die App verbindet die beiden Seiten so, wie es zu dieser Stelle des Songs am besten passt:
  an den Abschnitten, in ganzen Phrasen, in ganzen Takten oder wie markiert. Unter dem Diagramm
  kannst du eine andere Art wählen, **Übergang anhören**, die Überblendung mit **−** und **+**
  kürzer oder länger machen oder das Stück **Wieder einfügen**. Bei mehreren Stücken klick eins
  im Diagramm an, um es zu wählen. Ohne Markierung entfernt Entf den Song, wie bisher.
- **Würde hier passen**: die Songs aus dem Pool, die am besten an diese Stelle passen würden.
  Wähl einen aus und drück **Einwechseln**, um ihn an die Stelle dieses Songs zu setzen.
- **Fixiert**: Der Song bleibt beim Generieren, wo er ist.
- **◀ Früher** und **Später ▶** (oder Alt+↑ und Alt+↓) verschieben ihn in der Reihenfolge.
- **Nach dem Intro**, wo der Song eines hat: Das Set lässt sein Intro weg.
- **Aus dem Set entfernen**.

Die Zeile ganz unten nennt BPM und Intensität des Songs und wie viel lauter oder leiser er
gemacht wurde, damit er zu den anderen passt.

## Ein Set von Hand bauen

Du musst nicht generieren. Zieh Songs aus dem Pool auf die Zeitleiste: Sie landen dort, wo du
sie loslässt. Zieh Songs entlang der Zeitleiste, um die Reihenfolge zu ändern. Songs, die du von
Hand platzierst oder verschiebst, sind fixiert; Generieren behält sie und füllt nur die Zeit,
die noch übrig ist.

Um Songs aus dem Katalog in den Pool des Sets zu holen, wähl sie im Katalog aus und wähl dann
**Pool ▾ › Im Katalog ausgewählte Songs hinzufügen**.

# Übergänge

Jeder Song geht in den nächsten über; es gibt keine harten Schnitte und keine Stille. Jede
Überblendung ist ein Übergang, und jeder lässt sich einzeln wählen und anpassen.

## Die Arten von Übergängen

| Art | Was du hörst |
|------|----------------------|
| **Crossfade** | Ein Song wird leiser, während der nächste lauter wird. Geht mit jeder Musik. |
| **Beatmatch-Blend** | Ein Crossfade, bei dem die Beats beider Songs aneinander ausgerichtet sind. |
| **Bass-Swap** | Im Beat, und nur ein Song hat jeweils den Bass. Der kommende Song beginnt ohne seinen Bass, und der Bass wechselt auf einem Beat, dem Wechselpunkt. |
| **EQ-Blend** | Im Beat, und die sanfteste Übergabe: erst wechseln die Höhen, dann die Mitten, dann der Bass. |
| **Filter-Sweep** | Ein steigender Filter dünnt den gehenden Song aus, bis nur noch Luft bleibt (**Ausgehend**), öffnet den kommenden (**Eingehend**) oder beides (**Beide**). Im Beat, wo es geht. |
| **Automatisch** | Die Standardart des Sets, in Klammern genannt, etwa „Automatisch (Bass-Swap)“. |

Die Arten, die Beats angleichen, brauchen zwei Songs mit gleichmäßigem Beat und Tempi, die nah
genug beieinanderliegen. Wo das nicht geht, wird der Übergang zum Crossfade, und seine Details
sagen, warum.

## Die Art wählen

- **Datei › Einstellungen** (Strg+,), oder **Übergänge in neuen Sets** im Katalogfenster: die
  Art, mit der jedes neue Set beginnt. Zu Beginn ist das „Empfohlen“ (siehe unten).
- **Übergänge** im Set-Fenster: der Standard des Sets, für jeden Übergang, der noch auf
  Automatisch steht.
- **Übergang** in den Details eines Übergangs: die eigene Art dieses einen Übergangs.

## Empfohlene Übergänge

Die App empfiehlt für jeden Übergang eine Art, je nachdem, wie seine beiden Songs dort sind, wo sie
sich treffen: am Ende des einen und am Anfang des anderen. Neun Kriterien zählen, jedes mit einer
Nummer:

| | Kriterium | Zeigt auf |
|---|---|---|
| 1 | In keinem ein Beat | Crossfade |
| 2 | Tempi zu weit auseinander, um sich zu treffen | Crossfade |
| 3 | Tonarten beißen sich | Filter-Sweep Ausgehend |
| 4 | Ein Beat beginnt: nur der kommende Song hat einen | Filter-Sweep Eingehend |
| 5 | Ein Beat endet: nur der gehende Song hat einen | Filter-Sweep Ausgehend |
| 6 | Kräftiger Bass in beiden | Bass-Swap |
| 7 | Gesang in beiden | EQ-Blend |
| 8 | Intensität steigt stark, um 2 oder mehr | Filter-Sweep Eingehend |
| 9 | Intensität fällt stark, um 2 oder mehr | Filter-Sweep Ausgehend |

Empfohlen wird die Art, auf die die meisten Kriterien zeigen, und sie sind ihre Gründe: „Empfohlen:
Filter-Sweep Eingehend, wegen 4 (ein Beat beginnt) und 8 (Intensität steigt stark)“. Trifft keines
zu, haben beide Songs einen Beat und ihre Tempi treffen sich: ein Beatmatch-Blend.

- **Empfohlen** ist ein Standard wie die Arten, in den Einstellungen, für das Set und für eine Phase.
  Jeder Übergang auf Automatisch nimmt dann seine empfohlene Art. Neue Sets beginnen damit.
- Die Details eines Übergangs sagen, was empfohlen ist und warum. **Empfehlung verwenden** gibt ihm
  diese Art, als hättest du sie gewählt.
- **Optionen ▾ › Übergänge…** listet alle Übergänge auf: ihre Art jetzt, die empfohlene und die
  Nummern der Kriterien. **Verwenden** gibt dem gewählten seine empfohlene Art; **Empfehlung für alle
  verwenden** macht „Empfohlen“ zum Standard des Sets. Übergänge, die du selbst eingestellt hast,
  behalten ihre Art.

## Die Länge der Überblendungen

Die App macht jede Überblendung etwa so lang wie das Intro des kommenden Songs, zwischen 15
Sekunden und 3 Minuten. Ohne Intro sind es 30 Sekunden zwischen zwei Songs mit Beat und eine
Minute, wenn einer keinen hat. Nie mehr als die Hälfte eines der beiden Songs.

**Überblendungen** im Set-Fenster macht alle **Kürzer**, **Normal**, **Länger** oder **Viel
länger** (bis doppelt so lang). Längere Überblendungen heißen mehr Songs in derselben Zeit.

## Blendenformen

Ein Crossfade oder ein Beatmatch-Blend blendet in einer von vier Formen:

- **Gleichmäßig:** Ein Song wird leiser, während der andere lauter wird.
- **Weich:** Beide halten länger, dann wechseln sie schnell in der Mitte.
- **Langsam raus:** Der alte Song bleibt länger, der neue kommt früh.
- **Langsam rein:** Der alte Song geht früh, der neue schleicht sich hinein.

Auf **Automatisch** wählt die App nach der Musik: Weich zwischen zwei Songs ohne Beat, Langsam
raus, wo das Set ansteigt, Langsam rein, wo es abfällt, sonst Gleichmäßig. **Optionen ›
Blendenform** legt eine Form für das ganze Set fest; **Blende** in den Einstellungen eines
Übergangs legt sie für diesen Übergang fest. Bass-Swap, EQ-Blend und Filter-Sweep behalten ihre
eigenen Kurven.

**Optionen › Mit einer Ausblendung enden** lässt den letzten Song in die Stille ausblenden, über
10 Sekunden bis 2 Minuten (**Länge der Ausblendung**), in einer eigenen Form (**Form der
Ausblendung**).

### Gezeichnete Blenden

Für eine Blende, die keine Form hergibt, wähl **Gezeichnet** am Ende der Liste **Blende** eines
Übergangs. Bei Bass-Swap, EQ-Blend oder Filter-Sweep drückst du stattdessen **Lautstärke zeichnen**
oben rechts in seiner Nahansicht. Über der Überlappung erscheinen zwei Linien, die Lautstärke des
ausgehenden und des kommenden Songs, oben voll. Sie beginnen mit der Form, die der Übergang hatte.
Klick auf eine Linie, um einen Punkt hinzuzufügen, zieh Punkte irgendwohin in der Überlappung und
doppelklick einen, um ihn zu entfernen; die kleine Raute zwischen zwei Punkten biegt das Stück. Die
Enden bleiben, wo die Überlappung anfängt und aufhört, und eine längere oder kürzere Überlappung
dehnt die Zeichnung mit. Bei Bass-Swap, EQ-Blend oder Filter-Sweep sind die Linien die Lautstärke,
über den Kurven der Bänder. Eine Form wählen oder **Auf Form zurücksetzen** in der Nahansicht geht
zurück. Die Zeichnung gehört zum Übergang, wie seine anderen Einstellungen: Sie kommt wieder, wenn
derselbe Song wieder auf denselben folgt.

## Im Beat

Wenn die Beats zweier Songs angeglichen werden, **treffen sie sich in der Mitte**. Sagen wir,
ein Song hat 118 BPM und der nächste 122: Der erste wird langsam schneller bis 120, beide spielen
mit 120, solange sie sich überlappen, und der zweite kehrt danach langsam zu seinen 122 zurück.
Jeder Song wird um höchstens 4 % verändert, also können sich Songs treffen, die bis zu etwa 8 %
auseinanderliegen. **Außerhalb der Übergänge spielt jeder Song genau so, wie er aufgenommen
wurde.**

Die Details zeigen die Tempi, etwa „118 → 120 BPM in 0:30, dann 120 → 122 BPM in 0:15“.

## Ein Übergang in der Nahansicht

![Ein ausgewählter Übergang: seine Nahansicht und seine Regler](images/de/transition.png)

Wähl einen Übergang aus (klick sein Zeichen oder seine Zeile an), um ihn aus der Nähe zu sehen:
oben der gehende Song, unten der kommende, jeder als Wellenform dessen, was spielt, mit
schattierter Überlappung und helleren Tempoänderungen. Ein Zeichen **Bass** zeigt den
Wechselpunkt; ein EQ-Blend zeigt außerdem **Höhen** und **Mitten**.

- **Zieh die Ränder der Überlappung**, um sie länger oder kürzer zu machen: in ganzen Beats,
  wenn die Beats angeglichen sind, sonst in Sekunden.
- **Klick**, um die Abspiellinie dorthin zu setzen, **Doppelklick**, um von dort abzuspielen, oder
  zieh, um dich durch den Übergang zu bewegen.

Darunter:

- **Übergang**: die Art dieses Übergangs.
- **Wechsel ◀ ▶**: verschiebt den Wechselpunkt einen Beat früher oder später (Bass-Swap und
  EQ-Blend). Bei einem Filter-Sweep wählt **Sweep** stattdessen Ausgehend, Eingehend oder Beide.
- **Dauer**: **−5 s**, **+5 s**, und **Automatisch** für die automatische Länge.
- **Beats ◀ ▶**: verschiebt den kommenden Song einen Beat früher oder später gegenüber dem
  gehenden, falls die Beats nicht ganz übereinanderliegen.
- **Übergang abspielen**: spielt ab 15 Sekunden vor der Überlappung. Während er spielt, heißt der
  Knopf **Übergang anhalten**.
- **Ab der Rampe abspielen**: spielt ab der Stelle, wo sich das Tempo zu ändern beginnt.
- **Auf automatisch zurücksetzen**: nimmt alle deine Änderungen an diesem Übergang zurück.

Die Einstellungen eines Übergangs gehören zu seinen beiden Songs. Sie bleiben erhalten, wenn du
neu generierst oder Songs verschiebst, und kommen zurück, wann immer dieselben zwei Songs wieder
aufeinandertreffen.

# Ein Set anhören

- **Abspielen** (oder die Leertaste) spielt das Set ab der aktuellen Stelle; noch einmal drücken
  pausiert.
- **−30 s** und **+30 s** springen zurück und vor.
- **Doppelklicke** einen Song in der Zeitleiste oder die Zeitachse, um von dort abzuspielen. Ein
  Klick auf die Zeitachse setzt nur die Abspiellinie. Im Diagramm eines ausgewählten Songs zeigt
  die Linie, wo das Set ist, solange es in diesem Song ist: Klick dort, um sie zu setzen,
  Doppelklick, um von dort abzuspielen.
- Es spielt immer nur eins: Spielst du ein Set ab, pausiert ein Song, der im Katalog spielt, und
  umgekehrt. Während einer Live-Sitzung bleibt der Katalog still, sodass nur das Set spielt.
- Die Zeile neben den Knöpfen sagt, wo das Set gerade ist, welcher Song spielt und wann der
  nächste beginnt.

Was du hörst, ist genau das, was der Export wird, mit jedem Übergang und mit allen Songs auf
dieselbe Lautheit angeglichen.

## Live spielen

![Das Live-Fenster](images/de/session.png)

**Live gehen** öffnet das Live-Fenster für den Raum der Sitzung: groß, dunkel und ruhig, mit
einem roten **LIVE**-Zeichen. Es öffnet sich **bereit, aber still**: Es prüft, ob die Laufwerke
angeschlossen sind und die Sicherung begonnen hat, und der Raum hört nichts, bis du auf das große
rote **Start** drückst (oder die Leertaste). Dann spielt das Set von Anfang an.

Es zeigt die Phase und wie lange sie noch dauert („HEART · NOCH 12:30“), die Zeit im Set und wann
es wirklich endet, den Song, der spielt, und den nächsten, die Form des Sets mit einer roten
Abspielposition und die Uhrzeit.

- **Leertaste** spielt und pausiert; **−15 s** und **+15 s** (oder ← und →) springen.
- **Sprechen** (T) senkt die Musik, damit du sprechen kannst, und holt sie zurück.
- **Ausblenden** (F) blendet in ein paar Sekunden aus und pausiert; noch einmal, und es blendet
  wieder ein.
- **+5**, **+10** und **+20 Min.** fügen sofort Songs nach dem laufenden ein; **Nächster Song**
  übergibt in etwa 20 Sekunden an den nächsten Song. Beides lässt sich zurücknehmen, bis es zu
  hören ist.
- **Ändern…** öffnet Verlängern, Kürzen, Phase abschließen und Set anpassen, mit einer Übersicht
  vorher (siehe unten).
- **Set zeigen** zeigt das Fenster des Sets. Solange es live ist, ist das Set unter einem roten
  Balken gesperrt; **Zurück zu Live** führt zurück.
- **Sitzung beenden** (oder das Fenster schließen) fragt erst nach, hält dann die Musik an und
  gibt das Set wieder frei.
- **Vollbild** (oder F11) füllt den Bildschirm; Esc verlässt es und tut hier sonst nichts.

Es kann immer nur ein Set live sein. Im Fenster des Sets heißt die Wiedergabetaste **Vorhören**:
Sie spielt das Set für dich, Live gehen spielt es für den Raum.

### Vorlauf und Nachlauf

Hat das Set einen **Vorlauf** (Optionen ▾), erscheint vor dem Start **Vorlauf**: Seine Songs
spielen der Reihe nach und immer wieder, während alle ankommen. **Start** blendet ihn unter den
ersten Song des Sets. Ein **Nachlauf** blendet sich über die letzten 20 Sekunden des Sets ein und
spielt weiter bis **Nachlauf stoppen**, das ihn in 10 Sekunden ausblendet. Beides zählt nicht zur
Länge des Sets oder zu seinem Export.

# Ein Set ändern, während es läuft

Manchmal braucht der Raum etwas anderes als geplant: länger auf dieser Stufe, ein früheres Ende
oder früher die nächste Phase. **Ändern** im Live-Fenster macht das, während die Musik läuft.

![Ändern: die Übersicht einer Änderung, bevor du sie bestätigst](images/de/session-change.png)

## Verlängern, Kürzen, Phase abschließen

- **Verlängern** bleibt länger auf der aktuellen Stufe: Nach dem laufenden Song kommen Songs dazu,
  für 10, 20 oder 30 Minuten oder so viele Minuten, wie du wählst. Der Rest des Sets folgt später.
  Die Songs kommen zuerst aus dem Pool des Sets; wenn zu wenige passen, aus dem ganzen Katalog.
- **Kürzen** nimmt Songs am Ende der laufenden Phase weg, und aus späteren Phasen, wenn das nicht
  reicht. Der laufende Song spielt zu Ende; jede spätere Phase behält einen Song, und der letzte
  Song bleibt.
- **Phase abschließen** beendet die laufende Phase: innerhalb von etwa einer Minute, an einer
  guten Stelle im laufenden Song, führt ein längerer Übergang in den ersten Song der nächsten Phase.

## Eine Änderung prüfen, bevor der Raum sie hört

Jede Änderung zeigt zuerst eine **Übersicht**: wann sie zu hören ist (als Uhrzeit), wann das Set
endet und welche Songs dazukommen und welche wegfallen. Erst **Bestätigen** ändert das Set.
**Zurück** und **Abbrechen** lassen es, wie es ist.

Nach dem Bestätigen steht über dem Abspielknopf, was du geändert hast und wie lange es noch dauert,
bis es zu hören ist, mit **Rückgängig**. Rückgängig geht, bis die Änderung zu hören ist.

Das vorbereitete Set ändert sich nie: Die Session spielt eine Kopie mit deinen Änderungen.

## Vorher hineinhören

Mit Kopfhörern oder einem zweiten Tonausgang kannst du eine Änderung hören, bevor der Raum sie hört.

1. Wähl den Ausgang unter **Datei › Einstellungen › Vorhör-Ausgang** (nicht den, den der Raum hört).
2. Klick in der Übersicht einer Änderung auf **Auf dem Vorhör-Ausgang anhören**. Die Änderung
   spielt ab 15 Sekunden davor auf diesem Ausgang, während der Raum das Set hört, wie es ist.

## Set anpassen

**Set anpassen** öffnet das Set-Fenster mit dem Set, wie es gerade läuft, während die Musik
weiterspielt. Ein Balken oben sagt **Das laufende Set wird angepasst**.

- Was schon gespielt hat und der laufende Song sind **gesperrt** und abgeblendet; alles danach
  lässt sich ändern: die Kurve, die Phasen, die Songs.
- **−** und **+** im Balken lassen das Set 5 Minuten früher oder später enden.
- **Vorlage für den Rest** lässt den Rest des Sets einer der Kurvenvorlagen folgen. Sie zeigt die
  Vorlage mit einem vorgeschlagenen Punkt, wo die Session gerade ist; klick woanders hin, um einen
  anderen zu wählen.
- Der Raum hört das Set wie bisher, bis du auf **Laufendes Set anpassen** klickst. Das zeigt die
  Übersicht im Live-Fenster, wo du bestätigst. **Abbrechen** verwirft deine Änderungen.

Eine Änderung an der Form der Kurve übernimmt an einer guten Stelle innerhalb von etwa einer
Minute, mit einem längeren Übergang.

## Was nach einer Session bleibt

Wenn eine Session mit Änderungen endet (du klickst auf **Fertig**), speichert die App das Set, wie
es gespielt wurde, neben dem vorbereiteten, zum Beispiel „Dienstagsgruppe – gespielt am 20. Nov.“,
mit einer FLAC-Datei und der Trackliste. Bei einem nie gespeicherten Set landen sie in deinem
Musik-Ordner. Eine Session ohne Änderungen speichert nichts extra.

Lassen sich dabei einige Songs nicht lesen, etwa weil ihr Laufwerk nicht angeschlossen ist, nennt
die App sie. **Ja** sichert die FLAC-Datei trotzdem, still an diesen Stellen; **Nein** sichert jetzt
das Set und seine Tracklisten und die FLAC-Datei beim nächsten Start, wenn sich die Songs wieder
lesen lassen. Lässt sich gar nicht speichern, was gespielt wurde, bietet der nächste Start an, es zu
sichern.

## Wenn die App oder der Computer während einer Session ausgeht

- Während einer Session hält die App eine **Sicherung** des Sets, wie es läuft, in deinem
  Downloads-Ordner: „TrackCatalogue session backup.wav“. Das Live-Fenster zeigt, wie weit sie
  fertig ist. Im Notfall spielst du sie in irgendeinem Player ab der Zeit, wo die Session war.
- Beim nächsten Start bietet Faden **Session fortsetzen** an. Es öffnet das Set mit
  deinen Änderungen und spielt dort weiter, wo die Musik aufgehört hat, mit einem Einblenden.

## Einstellungen für Sessions

**Datei › Einstellungen** hat zwei Einstellungen für Sessions:

- **Warnen, wenn eine Änderung im laufenden Set die Längenspanne verlässt**: Die Übersicht sagt dann,
  wenn eine Änderung das Set aus der Länge bringt, die du dafür eingestellt hast. Bestätigen kannst
  du trotzdem.
- **Vorhör-Ausgang**: der Tonausgang zum Vorher-Hineinhören.

# Speichern und exportieren

## Speichern

**Speichern…** (Strg+S) speichert das Set als `.tcset`-Datei; **Datei › Speichern unter…**
(Strg+Umschalt+S) speichert eine Kopie unter neuem Namen. Solange es Änderungen gibt, steht im
Fenstertitel **(nicht gespeichert)**, und die App fragt nach, bevor sie ein Set mit
ungespeicherten Änderungen schließt.

Eine Set-Datei verweist auf die Songs in deinem Katalog; die Musik ist nicht darin enthalten.
Fehlt die Datei eines Songs, öffnet sich das Set trotzdem, und dieser Song bleibt stumm.

## Exportieren

**Exportieren…** (Strg+E) macht aus dem Set eine Audiodatei, im Format, das in der Liste daneben
gewählt ist, und fragt, wo sie gespeichert werden soll:

| Format | Wofür |
|-----------|-----------|
| WAV, 16 Bit (CD-Qualität) | Jeder Player; große Dateien. |
| WAV, 24 Bit | Die beste Qualität; die größten Dateien. |
| FLAC (verlustfrei, 24 Bit) | Die beste Qualität in etwa halber WAV-Größe. |
| AAC, 192 kbit/s | Handys, Laptops und zum Teilen; kleine Dateien. |
| MP3, 320 kbit/s | Jeder Player, auch alte, und Websites, die nur MP3 nehmen. |

Daneben wird eine **Trackliste** gespeichert, als Text und als Tabelle (CSV): Startzeit,
Künstler und Titel jedes Songs. Die Startzeit eines Songs ist die Mitte des Übergangs in ihn
hinein.

**Stopp** bricht einen laufenden Export ab. Ist er fertig, zeigt **Im Explorer zeigen** die
Dateien.

**Schnellexport** (Strg+Umschalt+E) überspringt alle Fragen: Er speichert das Set als AAC mit
192 kbit/s, mit seiner Trackliste als Text, direkt in deinen Downloads-Ordner. Ein früherer
Schnellexport wird nie überschrieben: Der nächste bekommt eine Nummer. Ein Set von drei Stunden
hat etwa 260 MB.

## Lautheit

Jeder Song wird auf dieselbe Lautheit gebracht (−16 LUFS), um höchstens 12 dB lauter oder
leiser, und ein Limiter verhindert, dass die lautesten Stellen verzerren. Wird eine leise
Aufnahme stark angehoben, steigt auch ihr Hintergrundrauschen; die Details eines Songs sagen, um
wie viel er lauter oder leiser gemacht wurde.

# Die Box

Eine Faden Box ist ein kleiner Raspberry-Pi-Computer, der Sets an den Lautsprechern abspielt,
gesteuert vom Handy, ohne Laptop im Raum.

## Eine Box einrichten

**Datei › Box einrichten…** im Katalogfenster schreibt alles, was eine Box braucht, auf eine
SD-Karte.

1. Steck die SD-Karte in den PC oder in ein Kartenlesegerät.
2. Beantworte in **Datei › Box einrichten…** drei Fragen:
   - **Der Name der Box.** Faden schlägt einen aus deinem Namen vor. Die Box zeigt ihn im Netzwerk
     und als Namen ihres eigenen WLANs, deshalb darf er nicht sehr lang sein.
   - **Dein WLAN zu Hause.** Das WLAN, in dem dieser PC ist, wird eingetragen, wenn Windows es Apps
     zeigt (Einstellungen › Datenschutz und Sicherheit › Position). **Von diesem PC übernehmen**
     nimmt das Passwort, das Windows dafür gespeichert hat; vielleicht fragt Windows vorher, ob
     Faden Änderungen vornehmen darf, dann klick auf **Ja**. Oder gib beides ein. Bleibt das
     Passwort leer, bekommt die Karte das, das Windows für dieses WLAN gespeichert hat; gibt es keins,
     sagt Faden das, bevor es etwas auf der Karte ändert. Die Box braucht ein WLAN mit 2,4 GHz; die
     meisten WLANs zu Hause haben eins.
   - **Die SD-Karte.** Angeboten werden nur Karten und USB-Sticks mit 8 bis 512 GB, nie die
     Festplatte des PCs. Jede zeigt ihre Laufwerksbuchstaben und deren Namen, damit du sie
     auseinanderhalten kannst.
3. Klick auf **Box einrichten** und bestätige: Alles auf der Karte wird gelöscht. Windows fragt, ob
   Faden Änderungen an diesem Gerät vornehmen darf: Klick auf **Ja**. Beim ersten Mal lädt Faden das
   Kartenabbild (etwa 570 MB) und behält es für das nächste Mal. Schreiben und Prüfen dauern ein
   paar Minuten.
4. Wenn Windows währenddessen anbietet, die Karte zu formatieren, klick auf **Abbrechen**: Den Teil
   der Box kann Windows nicht lesen.
5. Wenn Faden sagt, dass die Karte fertig ist, nimm sie heraus, steck sie in die Box, schließ die
   Lautsprecher an und schalte die Box ein. Nach etwa zwei Minuten klingt sie: aufsteigend, wenn sie
   in deinem WLAN ist, absteigend, wenn das nicht ging und sie stattdessen ihr eigenes WLAN geöffnet
   hat. Das Fenster zeigt an, wenn die Box in deinem WLAN ist.

Wenn die Box nach fünf Minuten nicht gefunden wurde, prüf, ob sie eingeschaltet ist, ob dein WLAN
2,4 GHz hat, ob das Passwort stimmte und ob das Netzteil stark genug ist (2,5 A). Eine Karte kann
jederzeit neu eingerichtet werden; dabei wird gelöscht, was die Box darauf hatte.

## Ein Set an eine Box senden

**Datei › An die Box senden…** in einem Set-Fenster schickt das Set an eine Box, über das Netzwerk
oder auf einem USB-Stick.

- **Zusätzliche Musik pro Phase:** Songs aus dem Pool des Sets, die zu jeder Phase passen, für Mehr
  Zeit, Verlängern und eine längere Phase auf der Box, die keinen eigenen Katalog hat. Das Fenster
  zeigt, wie viel zu jeder Phase passt, wie viele Songs gehen und wie groß sie etwa sind.
- **Boxen in diesem Netzwerk:** Eine Box erscheint hier, wenn dieser PC in ihrem WLAN ist oder beide
  im selben. Wähl sie und klick auf **Senden**. Jeder Song geht einmal, als FLAC; Songs, die schon
  auf der Box sind, werden nicht noch einmal geschickt. Eine Box, die gerade eine Live-Session
  spielt, nimmt das Set danach.
- **USB-Stick…** schreibt das Set in einen Ordner namens „Track Catalogue Box“ auf dem Stick, den du
  wählst. Steck den Stick in die Box, wenn keine Session läuft; das Handy zeigt, was angekommen ist.
- **Das WLAN der Box** geht mit dem Set, wenn du es ausfüllst: ein WLAN, in das die Box gehen soll,
  wenn es in Reichweite ist, etwa das deines Studios, und ein neues Passwort für ihr eigenes WLAN
  (mindestens 8 Zeichen). Bleibt es leer, behält die Box, was sie hat.
- **Reset-Stick erstellen…** schreibt einen Stick, der eine Box alle Handys vergessen lässt: für ein
  verlorenes Handy oder eine verliehene Box. Das nächste Handy, das sich verbindet, gehört dann zu
  ihr.

Ein Set, das die Box mit Änderungen live gespielt hat, kommt beim nächsten Senden zurück, von der
Box oder vom Stick, und wird neben der Datei des Sets behalten wie das einer Session: als eigenes
Set mit einer FLAC und seiner Titelliste.

Jeder Song, den das Set spielt, muss im Katalog sein: Ein verschwundener Song wird genannt, und das
Set wird erst gesendet, wenn er wieder da oder aus dem Set ist.

# Rückgängig machen

Strg+Z macht jede Änderung rückgängig, Strg+Y (oder Strg+Umschalt+Z) wiederholt sie: im Katalog
(Bewertungen, Korrekturen, entfernte Songs, Training) und in einem Set (die Kurve, Songs,
Übergänge).

# Tastenkürzel

**Überall**

| Tasten | Was sie bewirken |
|:---|:---|
| Strg+Z | Rückgängig |
| Strg+Y oder Strg+Umschalt+Z | Wiederholen |

**Der Katalog**

| Tasten | Was sie bewirken |
|:---|:---|
| Strg+N | Neues Set |
| Strg+O | Set öffnen… |
| Strg+, | Einstellungen |
| Strg+A | Alle Songs auswählen |
| 1 bis 9, 0 | Intensität bewerten (0 ist 10) |
| C | Die automatische Intensität bestätigen |
| Entf | Aus dem Katalog entfernen |
| Doppelklick | Den Song abspielen |

**Ein Set**

| Tasten | Was sie bewirken |
|:---|:---|
| Leertaste | Abspielen oder Pause |
| Strg+G | Generieren |
| Strg+Umschalt+G | Neu generieren |
| Strg+S | Speichern |
| Alt+1 bis Alt+4 | Die Ebenen Intensität, Wellenform, Gesang und Lautstärke schalten |
| Alt+0 | Alle Ebenen, oder nur Intensität |
| Strg+Umschalt+S | Speichern unter |
| Strg+E | Exportieren |
| Strg+Umschalt+E | Schnellexport |
| Strg+W | Das Set schließen |
| Strg++ und Strg+− | Vergrößern und verkleinern |
| Strg+0 | Das ganze Set einpassen |
| Strg+Mausrad | Zoomen |
| ← und → | Der vorige oder nächste Song oder Übergang |
| Alt+↑ und Alt+↓ | Den ausgewählten Song früher oder später setzen |
| Entf | Den ausgewählten Kurvenpunkt entfernen, sonst den ausgewählten Song |

**Der Pool**

| Tasten | Was sie bewirken |
|:---|:---|
| Leertaste | Setzen, oder wieder freigeben |
| Entf | Aus dem Pool entfernen |
| Doppelklick | Den Song abspielen |

**Das Live-Fenster**

| Tasten | Was sie bewirken |
|:---|:---|
| Leertaste | Start; danach Abspielen oder Pause |
| T | Sprechen: Musik senken und zurückholen |
| F | Ausblenden und pausieren, und wieder einblenden |
| ← und → | 15 Sekunden zurück oder vor |
| F11 | Vollbild |
| Esc | Vollbild verlassen (sonst nichts) |

# Wenn etwas nicht stimmt

**Windows meldet, es habe deinen PC geschützt.** Die App ist nicht signiert. Klick auf **Weitere
Informationen** und dann auf **Trotzdem ausführen**.

**Das BPM eines Songs ist halb oder doppelt so hoch, wie es sein sollte.** Klick ihn mit der
rechten Maustaste an und wähl **BPM verdoppeln** oder **BPM halbieren**, oder nimm **½** und
**×2** in seinen Details. Tempi werden zwischen 40 und 260 BPM erkannt, und langsame Musik wird
manchmal doppelt so schnell gehört.

**Die Beats in einem Übergang liegen nicht übereinander.** Wähl den Übergang aus und nimm **Beats
◀ ▶**. Passiert das bei jedem Übergang eines Songs, kreuz in seinen Details **Um einen halben
Beat verschoben** an.

**Ein Song ist als „zu schnell“ markiert.** Er liegt über der höchsten BPM des Sets. Halbiere
sein BPM, falls es falsch erkannt wurde, erhöhe das Maximum, oder wähl **Passt, trotzdem
verwenden**.

**Unter den Songs ist ein schraffiertes Band.** Dort passen weniger als vier Songs aus dem Pool
zur Kurve. Füg dem Pool Songs mit der passenden Intensität hinzu, oder ändere die Kurve.

**Die Analyse eines Songs ist fehlgeschlagen.** Sein **Status** sagt, warum. Versuch **Neu
analysieren**; ist die Datei beschädigt, kann die App sie nicht lesen.

**Ein Song zeigt „Laufwerk nicht angeschlossen“.** Steck das Laufwerk an, auf dem er liegt. Ein
Set, das ihn braucht, wird bis dahin weder abgespielt noch exportiert.

**Ein Set sagt, es sei mit einem anderen Katalog erstellt worden.** Wechsle im Katalogfenster zu
diesem Katalog und öffne das Set dann noch einmal.

**Es ist nichts zu hören.** Prüf die Tonausgabe und die Lautstärke von Windows. Die App spielt
über die Standardausgabe von Windows.

**Die App oder der Computer ist während einer Session ausgegangen.** Starte Faden neu und
wähl **Session fortsetzen**. Bis dahin spielt „TrackCatalogue session backup.wav“ aus Downloads in
jedem Player.

**„Anhören“ wird nicht angeboten.** Wähl unter **Datei › Einstellungen** einen Vorhör-Ausgang, und
achte darauf, dass er verbunden ist und nicht der Ausgang ist, den der Raum hört.

**Die App funktioniert nicht mehr.** Starte sie neu. Ein Song, den sie gerade analysiert hat, als
sie stehen blieb, wird nicht von selbst noch einmal analysiert: Sein **Status** sagt das, und
**Neu analysieren** versucht es noch einmal. Wähl dann **Hilfe › Diagnose speichern…**. Das legt
eine Zip-Datei auf den Desktop, mit dem Protokoll der App und, falls sie abgestürzt ist, einer
Aufzeichnung dessen, was sie gerade gemacht hat. Schick diese Datei an die Person, von der du die
App hast.

# Begriffe in der App

| Begriff | Bedeutung |
|------|----------------------|
| Katalog | Eine Liste deiner Songs. Du kannst mehrere haben. |
| Pool | Die Songs, die ein Set verwenden darf. |
| Set | Eine Reihenfolge von Songs mit Übergängen, für eine Sitzung. |
| Intensität | Wie intensiv ein Song ist, von 1 (ruhig) bis 10 (am intensivsten). |
| Kurve | Die geplante Intensität des Sets vom Anfang bis zum Ende. |
| Phase | Ein benannter Abschnitt eines Sets, etwa „Herz“. |
| Richtung | Ob ein Song auf den Weg hinauf zu einem Höhepunkt gehört, hinunter, auf eine flache Strecke oder überallhin. |
| Verständliche Worte | Worte, die die Zuhörenden verstehen, weil sie in einer Sprache sind, die sie kennen. |
| BPM | Schläge pro Minute: das Tempo eines Songs. |
| Tempolinie | Eine freiwillige Vorgabe für die Tempi der Songs über das Set hinweg. |
| Übergang | Die Überblendung von einem Song in den nächsten. |
| Im Beat | Die Beats zweier Songs sind aneinander ausgerichtet, solange sie sich überlappen. |
| Wechselpunkt | Der Beat, auf dem der Bass vom einen Song zum nächsten wechselt. |
| Fixiert | Bleibt beim Generieren an seiner Stelle. |
| Gesetzt | Muss irgendwo ins Set. |
| Ausschnitt | Der Teil eines Songs, den Sets verwenden, wenn nicht den ganzen Song. |
| LUFS | Ein Maß für Lautheit. |
