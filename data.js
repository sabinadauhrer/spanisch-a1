// Lerninhalt für ¡Vamos! Spanisch A1 – aus „Spanisch A1 Klausur – Theorie zum Lernen“
// Aufgabentypen: M = Auswahl, TF = richtig/falsch, T = schreiben, B = Satz bauen,
// P = Paare finden, L = Hören + Auswahl, LTF = Hören richtig/falsch, LT = Hören + schreiben.
// Bei M/L ist die erste Option immer die richtige (wird beim Anzeigen gemischt).
// Mehrere richtige Antworten mit | trennen.

const M = (ins, q, opts, ex) => ({ t: 'mc', ins, q, opts, a: opts[0], ex });
const TF = (ins, q, ok, ex) => ({ t: 'mc', ins, q, opts: ['richtig', 'falsch'], a: ok ? 'richtig' : 'falsch', ex, keep: 1 });
const T = (ins, q, a, ex) => ({ t: 'type', ins, q, a, ex });
const B = (q, a, d, ex) => ({ t: 'build', ins: 'Übersetze ins Spanische', q, a, d: d || [], ex });
const P = (pairs, ins) => ({ t: 'match', ins: ins || 'Finde die Paare', pairs });
const L = (say, q, opts, ex) => ({ t: 'mc', ins: 'Hör zu und wähle', say, q, opts, a: opts[0], ex });
const LTF = (say, q, ok, ex) => ({ t: 'mc', ins: 'Hör zu: Stimmt die Aussage?', say, q, opts: ['richtig', 'falsch'], a: ok ? 'richtig' : 'falsch', ex, keep: 1 });
const LT = (say, a, ins) => ({ t: 'type', ins: ins || 'Hör zu und schreibe, was du hörst', say, q: '', a });

const tbl = (head, rows, sayCol = 0) =>
  `<table><thead><tr>${head.split('|').map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map(r => `<tr>${r.split('|').map((c, i) => `<td${i === sayCol ? ' class="say"' : ''}>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;

const MAP = `<div class="map"><div>🏦 Banco</div><div class="st">calle</div><div>☕ Café</div><div>🌳 Parque</div><div class="st">calle</div><div>💊 Farmacia</div><div>🚌 Parada</div><div class="st">calle</div><div>🏫 Universidad</div></div>`;
const MI = (q, opts, ex) => ({ ...M('Schau auf den Plan und wähle', q, opts, ex), img: MAP });

const CITIES = `<table><thead><tr><th>Ciudad</th><th>Habitantes</th></tr></thead><tbody><tr><td>Alba</td><td>2.000.000</td></tr><tr><td>Brisa</td><td>800.000</td></tr><tr><td>Cima</td><td>50.000</td></tr></tbody></table>`;
const MC_ = (q, opts, ex) => ({ ...M('Schau auf die Tabelle und wähle', q, opts, ex), img: CITIES });

const INTR = 'Welches Wort passt nicht?';
const FILL = 'Wähle das richtige Wort';

const SECTIONS = [
  { id: 'A', title: 'Teil A · Einstieg', sub: 'Wetter, Landschaften, Uni, Stadtplan, Eindringling', color: '#E8553F' },
  { id: 'C', title: 'Teil C · Lesen: Zahlen', sub: 'Zahlen bis eine Million', color: '#3E8EDE' },
  { id: 'B', title: 'Teil B · Hören: Vergangenheit & Zukunft', sub: 'Perfekt, Partizipien, ir a, Interview', color: '#8B5CF6' },
  { id: 'D', title: 'Teil D · Grammatik (40 Punkte)', sub: 'a/de/en, muy/mucho, hay/ser/estar, Weg, Vergleiche, Präsens', color: '#2BB673' },
  { id: 'E', title: 'Teil E · Aufsatz', sub: 'Die acht Bausteine', color: '#F7B32B' },
];

const UNITS = [
  // ───────────────────────── TEIL A ─────────────────────────
  {
    id: 'wetter', sec: 'A', icon: '☀️', title: 'Wetter & Jahreszeiten',
    theory: `<p>Frage: <i>¿Qué tiempo hace?</i> – Für das Wetter gibt es drei (vier) Muster:</p>
<ul><li><b>hace</b> + Nomen: <i>hace calor</i></li><li>eigenes Verb: <i>llueve</i>, <i>nieva</i></li><li><b>hay</b> + Nomen: <i>hay niebla</i></li><li><b>está</b> + Adjektiv: <i>está nublado</i></li></ul>
${tbl('Spanisch|Deutsch|Muster', ['hace calor|es ist heiß|hace + Nomen', 'hace frío|es ist kalt|hace + Nomen', 'hace sol|die Sonne scheint|hace + Nomen', 'hace viento|es ist windig|hace + Nomen', 'llueve|es regnet|eigenes Verb', 'nieva|es schneit|eigenes Verb', 'hay niebla|es ist neblig|hay + Nomen', 'hay tormenta|es gibt ein Gewitter|hay + Nomen', 'está nublado|es ist bewölkt|estar + Adjektiv'])}
<h3>Jahreszeiten</h3>
${tbl('Spanisch|Deutsch', ['la primavera|der Frühling', 'el verano|der Sommer', 'el otoño|der Herbst', 'el invierno|der Winter'])}
<p class="tip">Mit <i>en</i>: <i>en verano</i>, <i>en invierno</i>. Weil <i>calor</i> und <i>frío</i> Nomen sind, heißt „sehr heiß“ <i>hace <b>mucho</b> calor</i> (nicht <i>muy</i>).</p>`,
    ex: [
      P([['hace calor', 'es ist heiß'], ['hace frío', 'es ist kalt'], ['llueve', 'es regnet'], ['nieva', 'es schneit'], ['hay niebla', 'es ist neblig']]),
      P([['hace sol', 'die Sonne scheint'], ['hace viento', 'es ist windig'], ['está nublado', 'es ist bewölkt'], ['hay tormenta', 'es gibt ein Gewitter']]),
      P([['la primavera', 'der Frühling'], ['el verano', 'der Sommer'], ['el otoño', 'der Herbst'], ['el invierno', 'der Winter']]),
      M('Wie sagt man auf Spanisch?', 'Es regnet.', ['Llueve.', 'Nieva.', 'Hace sol.', 'Hay niebla.']),
      M('Wie sagt man auf Spanisch?', 'Es ist windig.', ['Hace viento.', 'Está viento.', 'Es viento.', 'Llueve viento.'], 'Wind ist ein Nomen → hace + Nomen.'),
      M(FILL, '___ calor.', ['Hace', 'Hay', 'Está', 'Es'], 'hace + Nomen: hace calor.'),
      M(FILL, 'En Londres ___ niebla.', ['hay', 'hace', 'está', 'es'], 'hay + Nomen: hay niebla.'),
      M(FILL, 'Hoy ___ nublado.', ['está', 'hace', 'hay', 'es'], 'nublado ist ein Adjektiv → estar + Adjektiv.'),
      M(FILL, 'En verano hace ___ calor.', ['mucho', 'muy', 'mucha', 'muchos'], 'calor ist ein Nomen (el calor) → mucho.'),
      T('Schreibe auf Spanisch', 'Es schneit.', 'nieva'),
      T('Schreibe auf Spanisch', 'Es ist kalt.', 'hace frío'),
      T('Schreibe auf Spanisch', 'Die Sonne scheint.', 'hace sol'),
      T('Schreibe auf Spanisch (mit Artikel)', 'der Frühling', 'la primavera'),
      T('Schreibe auf Spanisch (mit Artikel)', 'der Herbst', 'el otoño'),
      B('Es regnet und es ist kalt.', 'Llueve y hace frío|Hace frío y llueve', ['hay', 'está']),
      B('Im Sommer ist es heiß.', 'En verano hace calor', ['hay', 'el']),
      B('Im Winter schneit es.', 'En invierno nieva', ['está', 'hace']),
      M('Wie fragst du nach dem Wetter?', '', ['¿Qué tiempo hace?', '¿Qué hora es?', '¿Dónde está?', '¿Cómo estás?']),
      TF('Berlín: ❄️ −3 °C, invierno', 'En Berlín nieva y hace frío.', true),
      TF('Sevilla: ☀️ 34 °C, verano', 'En Sevilla hace frío.', false, 'Bei 34 °C: hace calor.'),
      TF('Londres: 🌧 12 °C, otoño', 'En Londres es otoño y llueve.', true),
      TF('Atenas: ⛅ 22 °C, primavera', 'En Atenas es invierno.', false, 'Es ist primavera (Frühling).'),
      L('En invierno hace mucho frío y nieva.', 'Was hörst du?', ['Im Winter ist es sehr kalt und es schneit.', 'Im Sommer ist es sehr heiß.', 'Im Herbst regnet es viel.']),
      L('Hoy está nublado y hace viento.', 'Was hörst du?', ['Heute ist es bewölkt und windig.', 'Heute scheint die Sonne.', 'Heute gibt es ein Gewitter.']),
      M('Welche Jahreszeit ist Dezember bis Februar (in Deutschland)?', '', ['el invierno', 'el verano', 'el otoño', 'la primavera']),
    ],
  },
  {
    id: 'paisajes', sec: 'A', icon: '🏔️', title: 'Landschaften',
    theory: `${tbl('Spanisch|Deutsch', ['la montaña|der Berg', 'el río|der Fluss', 'el lago|der See', 'el mar|das Meer', 'la playa|der Strand', 'el volcán|der Vulkan', 'el desierto|die Wüste', 'la isla|die Insel', 'el bosque|der Wald'])}
<p class="tip"><b>Geschlecht:</b> Wörter auf <b>-a</b> sind fast immer feminin (<i>la montaña, la playa, la isla</i>), auf <b>-o</b> meist maskulin (<i>el lago</i>). Maskulin sind auch: <i>el mar, el río, el volcán, el desierto, el bosque</i>.</p>
<p>Bei Bildern: <i>Es una montaña. Es un volcán.</i> Mit Artikel ist besser.</p>`,
    ex: [
      P([['la montaña', 'der Berg'], ['el río', 'der Fluss'], ['el lago', 'der See'], ['el mar', 'das Meer'], ['la playa', 'der Strand']]),
      P([['el volcán', 'der Vulkan'], ['el desierto', 'die Wüste'], ['la isla', 'die Insel'], ['el bosque', 'der Wald']]),
      T('Was siehst du? (mit Artikel)', '🏔️', 'la montaña|una montaña'),
      T('Was siehst du? (mit Artikel)', '🏖️', 'la playa|una playa'),
      T('Was siehst du? (mit Artikel)', '🌋', 'el volcán|un volcán'),
      T('Was siehst du? (mit Artikel)', '🏜️', 'el desierto|un desierto'),
      T('Was siehst du? (mit Artikel)', '🏝️', 'la isla|una isla'),
      T('Was siehst du? (mit Artikel)', '🌲🌲🌲', 'el bosque|un bosque'),
      T('Was siehst du? (mit Artikel)', '🌊', 'el mar|un mar'),
      T('Schreibe auf Spanisch (mit Artikel)', 'der Fluss', 'el río|un río'),
      T('Schreibe auf Spanisch (mit Artikel)', 'der See', 'el lago|un lago'),
      M('Welcher Artikel?', '___ mar', ['el', 'la'], 'el mar ist maskulin.'),
      M('Welcher Artikel?', '___ playa', ['la', 'el'], 'Endung -a → feminin.'),
      M('Welcher Artikel?', '___ río', ['el', 'la']),
      M('Welcher Artikel?', '___ montaña', ['la', 'el']),
      M('Welcher Artikel?', '___ volcán', ['el', 'la'], 'Ausnahme merken: el volcán.'),
      M('Welcher Artikel?', '___ desierto', ['el', 'la']),
      M(INTR, 'montaña · río · lago · lunes', ['lunes', 'montaña', 'río', 'lago'], 'lunes ist ein Wochentag, die anderen sind Landschaften.'),
      B('Ich sehe das Meer und den Strand.', 'Veo el mar y la playa', ['la', 'el', 'veo']),
      B('Das ist ein Vulkan.', 'Es un volcán', ['una', 'está']),
      L('En la isla hay una playa y un volcán.', 'Was hörst du?', ['Auf der Insel gibt es einen Strand und einen Vulkan.', 'Im Wald gibt es einen See.', 'In der Wüste gibt es einen Berg.']),
    ],
  },
  {
    id: 'uni', sec: 'A', icon: '🎓', title: 'Orte an der Uni',
    theory: `${tbl('Spanisch|Deutsch', ['la biblioteca|die Bibliothek', 'la cafetería, el café|die Cafeteria, das Café', 'la fotocopiadora|der Kopierer', 'la secretaría|das Sekretariat', 'la matrícula|die Einschreibung', 'el aula|der Unterrichtsraum', 'la facultad|die Fakultät', 'los servicios, el baño|die Toiletten', 'el préstamo de libros|die Buchausleihe', 'la parada de autobús|die Bushaltestelle'])}
<p class="tip">Bei einem <b>Piktogramm</b> schreibst du den Artikel mit: <i>una biblioteca, un café</i>. So bekommst du sicher den Punkt.<br><i>el aula</i> ist feminin, bekommt aber <i>el</i> (betontes a am Anfang).</p>`,
    ex: [
      P([['la biblioteca', 'die Bibliothek'], ['la fotocopiadora', 'der Kopierer'], ['la secretaría', 'das Sekretariat'], ['la matrícula', 'die Einschreibung'], ['el aula', 'der Unterrichtsraum']]),
      P([['la facultad', 'die Fakultät'], ['los servicios', 'die Toiletten'], ['el préstamo de libros', 'die Buchausleihe'], ['la parada de autobús', 'die Bushaltestelle'], ['la cafetería', 'die Cafeteria']]),
      T('Piktogramm: Wie heißt das? (mit Artikel)', '☕', 'un café|una cafetería|el café|la cafetería'),
      T('Piktogramm: Wie heißt das? (mit Artikel)', '🖨️', 'una fotocopiadora|la fotocopiadora'),
      T('Piktogramm: Wie heißt das? (mit Artikel)', '📚', 'una biblioteca|la biblioteca'),
      T('Piktogramm: Wie heißt das? (mit Artikel)', '🚻', 'los servicios|el baño|los baños|un baño'),
      T('Piktogramm: Wie heißt das? (mit Artikel)', '🚌', 'una parada de autobús|la parada de autobús|la parada|una parada'),
      T('Schreibe auf Spanisch (mit Artikel)', 'das Sekretariat', 'la secretaría|una secretaría'),
      T('Schreibe auf Spanisch (mit Artikel)', 'die Einschreibung', 'la matrícula|una matrícula'),
      T('Schreibe auf Spanisch (mit Artikel)', 'die Fakultät', 'la facultad|una facultad'),
      T('Schreibe auf Spanisch (mit Artikel)', 'der Unterrichtsraum', 'el aula|un aula'),
      M('Wo leihst du Bücher aus?', '', ['el préstamo de libros', 'la fotocopiadora', 'la secretaría', 'la cafetería']),
      M('Wo machst du Kopien?', '', ['la fotocopiadora', 'la biblioteca', 'el aula', 'la matrícula']),
      M('Wo trinkst du einen Kaffee?', '', ['la cafetería', 'la secretaría', 'la facultad', 'los servicios']),
      M('Welcher Artikel?', '___ aula', ['el', 'la'], 'el aula: feminin, aber mit el (betontes a).'),
      M('Was bedeutet „la matrícula“?', '', ['die Einschreibung', 'das Sekretariat', 'die Fakultät', 'die Mathematik']),
      B('Die Bibliothek ist neben der Cafeteria.', 'La biblioteca está al lado de la cafetería', ['del', 'es']),
      L('¿Dónde está la secretaría?', 'Was fragt die Person?', ['Wo ist das Sekretariat?', 'Wo ist die Bibliothek?', 'Wann ist die Einschreibung?']),
    ],
  },
  {
    id: 'lage', sec: 'A', icon: '🗺️', title: 'Stadtplan: Wo ist was?',
    theory: `<p>Diese Wörter beantworten <i>¿Dónde está?</i> Nach <b>de</b> kommt der Artikel: <b>de + el = del</b> (<i>al lado del banco</i>), aber <i>al lado de la farmacia</i>.</p>
${tbl('Spanisch|Deutsch', ['a la derecha de|rechts von', 'a la izquierda de|links von', 'al lado de|neben', 'enfrente de|gegenüber von', 'entre ... y ...|zwischen ... und ...', 'delante de|vor', 'detrás de|hinter', 'encima de|über, oberhalb', 'debajo de|unter, unterhalb', 'cerca de|in der Nähe von', 'lejos de|weit weg von'])}
<p class="tip">Mit bestimmtem Ort immer <b>estar</b>: <i>El banco está enfrente del café.</i></p>`,
    ex: [
      P([['a la derecha de', 'rechts von'], ['a la izquierda de', 'links von'], ['al lado de', 'neben'], ['enfrente de', 'gegenüber von'], ['entre', 'zwischen']]),
      P([['delante de', 'vor'], ['detrás de', 'hinter'], ['encima de', 'über'], ['debajo de', 'unter'], ['lejos de', 'weit weg von']]),
      M(FILL, 'La farmacia está al lado ___ banco.', ['del', 'de el', 'de la', 'al'], 'de + el = del.'),
      M(FILL, 'El banco está al lado ___ farmacia.', ['de la', 'del', 'de el', 'a la'], 'Bei la bleibt es de la.'),
      M(FILL, 'El hotel está enfrente ___ cine.', ['del', 'de la', 'de el', 'en el']),
      M(FILL, 'Vivo cerca ___ universidad.', ['de la', 'del', 'a la', 'en la']),
      T('Schreibe auf Spanisch', 'hinter', 'detrás de|detrás'),
      T('Schreibe auf Spanisch', 'gegenüber von', 'enfrente de|enfrente'),
      T('Schreibe auf Spanisch', 'in der Nähe von', 'cerca de|cerca'),
      T('Schreibe auf Spanisch', 'unter', 'debajo de|debajo'),
      B('Die Bank ist gegenüber vom Café.', 'El banco está enfrente del café', ['de', 'el', 'es']),
      B('Die Apotheke ist neben der Bank.', 'La farmacia está al lado del banco', ['de', 'hay']),
      MI('El banco está ___ del café.', ['enfrente', 'a la derecha', 'detrás', 'encima'], 'Bank und Café liegen sich an der Straße gegenüber.'),
      MI('La farmacia está entre ___.', ['el café y la universidad', 'el banco y el parque', 'el parque y la parada', 'la parada y el banco']),
      MI('El parque está ___ la farmacia.', ['enfrente de', 'encima de', 'debajo de', 'lejos de']),
      MI('¿Qué está enfrente de la universidad?', ['la parada', 'el banco', 'el café', 'la farmacia']),
      MI('El parque está entre ___.', ['el banco y la parada', 'el café y la farmacia', 'la farmacia y la universidad', 'el café y el banco']),
      M('Was bedeutet „lejos de“?', '', ['weit weg von', 'in der Nähe von', 'neben', 'hinter']),
      L('El hotel está cerca de la playa.', 'Was hörst du?', ['Das Hotel ist in der Nähe vom Strand.', 'Das Hotel ist weit weg vom Strand.', 'Das Hotel ist gegenüber vom Strand.']),
      L('El gato está debajo de la mesa.', 'Wo ist die Katze?', ['unter dem Tisch', 'auf dem Tisch', 'neben dem Tisch', 'hinter dem Tisch']),
    ],
  },
  {
    id: 'wortfelder', sec: 'A', icon: '🧩', title: 'Der Eindringling',
    theory: `<p>Ein Wort von vier passt nicht zur Gruppe. Erkenne das Wortfeld der anderen drei!</p>
${tbl('Wortfeld|Wörter', ['Familie|madre, padre, hermano, tío, primo, abuelo', 'Berufe|médico, profesor, camarero, periodista, enfermera, cocinero', 'Wochentage|lunes, martes, miércoles, jueves, viernes, sábado, domingo', 'Monate|enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre', 'Essen & Trinken|pan, queso, pescado, carne, agua, leche, cerveza', 'Wetter|frío, calor, lluvia, nieve, viento', 'Eigenschaften|simpático, serio, alto, deportista, trabajador'], 1)}`,
    ex: [
      M(INTR, 'madre · tío · primo · camarero', ['camarero', 'madre', 'tío', 'primo'], 'camarero (Kellner) ist ein Beruf, die anderen sind Familie.'),
      M(INTR, 'lunes · martes · enero · viernes', ['enero', 'lunes', 'martes', 'viernes'], 'enero ist ein Monat.'),
      M(INTR, 'frío · calor · lluvia · simpático', ['simpático', 'frío', 'calor', 'lluvia'], 'simpático ist eine Eigenschaft, kein Wetter.'),
      M(INTR, 'abril · mayo · jueves · junio', ['jueves', 'abril', 'mayo', 'junio'], 'jueves ist ein Wochentag.'),
      M(INTR, 'médico · profesor · hermano · periodista', ['hermano', 'médico', 'profesor', 'periodista'], 'hermano (Bruder) ist Familie.'),
      M(INTR, 'pan · queso · leche · enfermera', ['enfermera', 'pan', 'queso', 'leche'], 'enfermera ist ein Beruf.'),
      M(INTR, 'serio · alto · deportista · cerveza', ['cerveza', 'serio', 'alto', 'deportista'], 'cerveza (Bier) ist ein Getränk.'),
      M(INTR, 'sábado · domingo · agosto · miércoles', ['agosto', 'sábado', 'domingo', 'miércoles'], 'agosto ist ein Monat.'),
      M(INTR, 'nieve · viento · carne · frío', ['carne', 'nieve', 'viento', 'frío'], 'carne (Fleisch) ist Essen.'),
      M(INTR, 'abuelo · padre · cocinero · hermano', ['cocinero', 'abuelo', 'padre', 'hermano'], 'cocinero (Koch) ist ein Beruf.'),
      M(INTR, 'septiembre · octubre · noviembre · martes', ['martes', 'septiembre', 'octubre', 'noviembre']),
      M(INTR, 'agua · cerveza · leche · viento', ['viento', 'agua', 'cerveza', 'leche']),
      M(INTR, 'trabajador · simpático · primo · serio', ['primo', 'trabajador', 'simpático', 'serio'], 'primo (Cousin) ist Familie.'),
      M(INTR, 'pescado · carne · queso · lago', ['lago', 'pescado', 'carne', 'queso'], 'lago (See) ist eine Landschaft.'),
      P([['madre', 'Mutter'], ['tío', 'Onkel'], ['primo', 'Cousin'], ['abuelo', 'Großvater'], ['hermano', 'Bruder']]),
      P([['médico', 'Arzt'], ['camarero', 'Kellner'], ['periodista', 'Journalist'], ['enfermera', 'Krankenschwester'], ['cocinero', 'Koch']]),
      P([['lunes', 'Montag'], ['martes', 'Dienstag'], ['miércoles', 'Mittwoch'], ['jueves', 'Donnerstag'], ['viernes', 'Freitag']]),
      P([['pan', 'Brot'], ['queso', 'Käse'], ['pescado', 'Fisch'], ['carne', 'Fleisch'], ['leche', 'Milch']]),
      T('Schreibe auf Spanisch', 'Juli', 'julio'),
      T('Schreibe auf Spanisch', 'Mittwoch', 'miércoles'),
      T('Schreibe auf Spanisch', 'Samstag', 'sábado'),
      M('Welches Wortfeld?', 'serio · alto · trabajador', ['Eigenschaften einer Person', 'Berufe', 'Familie', 'Wetter']),
    ],
  },
  // ───────────────────────── TEIL C: ZAHLEN ─────────────────────────
  {
    id: 'zahlen1', sec: 'C', icon: '🔢', title: 'Zahlen 0 bis 100',
    theory: `${tbl('Zahl|Spanisch|Zahl|Spanisch', ['0|cero|15|quince', '1|uno|16|dieciséis', '2|dos|17|diecisiete', '3|tres|18|dieciocho', '4|cuatro|19|diecinueve', '5|cinco|20|veinte', '6|seis|21|veintiuno', '7|siete|22|veintidós', '8|ocho|23|veintitrés', '9|nueve|24|veinticuatro', '10|diez|25|veinticinco', '11|once|26|veintiséis', '12|doce|27|veintisiete', '13|trece|28|veintiocho', '14|catorce|29|veintinueve'], 1)}
<p class="tip">Bis 29 ein Wort (<i>veintidós</i>). Ab 30 zwei Wörter mit <b>y</b>: <i>treinta y tres</i>.</p>
${tbl('Zahl|Spanisch', ['30|treinta', '40|cuarenta', '50|cincuenta', '60|sesenta', '70|setenta', '80|ochenta', '90|noventa', '100|cien'], 1)}`,
    ex: [
      T('Schreibe auf Spanisch', '15', 'quince'),
      T('Schreibe auf Spanisch', '16', 'dieciséis'),
      T('Schreibe auf Spanisch', '22', 'veintidós'),
      T('Schreibe auf Spanisch', '27', 'veintisiete'),
      T('Schreibe auf Spanisch', '33', 'treinta y tres'),
      T('Schreibe auf Spanisch', '59', 'cincuenta y nueve'),
      T('Schreibe auf Spanisch', '74', 'setenta y cuatro'),
      T('Schreibe auf Spanisch', '98', 'noventa y ocho'),
      T('Schreibe auf Spanisch', '100', 'cien'),
      T('Schreibe in Ziffern', 'cuarenta y seis', '46'),
      T('Schreibe in Ziffern', 'diecinueve', '19'),
      T('Schreibe in Ziffern', 'ochenta y uno', '81'),
      T('Schreibe in Ziffern', 'catorce', '14'),
      M('Wie schreibt man 21?', '', ['veintiuno', 'veinte y uno', 'veinteuno', 'vientiuno'], 'Bis 29 ein Wort.'),
      M('Wie schreibt man 31?', '', ['treinta y uno', 'treintiuno', 'treinta uno', 'trentiuno'], 'Ab 30 zwei Wörter mit y.'),
      M('Welche Zahl ist „sesenta“?', '', ['60', '70', '6', '16']),
      M('Welche Zahl ist „setenta“?', '', ['70', '60', '7', '17']),
      P([['treinta', '30'], ['cuarenta', '40'], ['cincuenta', '50'], ['sesenta', '60'], ['noventa', '90']], 'Finde die Paare'),
      P([['once', '11'], ['doce', '12'], ['trece', '13'], ['quince', '15'], ['veinte', '20']], 'Finde die Paare'),
      LT('setenta y siete', '77', 'Hör zu und schreibe die Zahl in Ziffern'),
      LT('cuarenta y dos', '42', 'Hör zu und schreibe die Zahl in Ziffern'),
      LT('dieciocho', '18', 'Hör zu und schreibe die Zahl in Ziffern'),
      LT('sesenta y cinco', '65', 'Hör zu und schreibe die Zahl in Ziffern'),
    ],
  },
  {
    id: 'zahlen2', sec: 'C', icon: '💰', title: 'Große Zahlen bis 1.000.000',
    theory: `${tbl('Zahl|Spanisch', ['100|cien', '101|ciento uno', '200|doscientos', '300|trescientos', '400|cuatrocientos', '<b>500</b>|<b>quinientos</b>', '600|seiscientos', '<b>700</b>|<b>setecientos</b>', '800|ochocientos', '<b>900</b>|<b>novecientos</b>'], 1)}
<p class="tip"><b>Unregelmäßig:</b> 500 quinientos, 700 setecientos, 900 novecientos.<br><i>Cien</i> steht allein; mit weiteren Zahlen <b>ciento</b>: 150 = <i>ciento cincuenta</i>. Zwischen Hunderter und Zehner <b>kein y</b>: 350 = <i>trescientos cincuenta</i>.</p>
<ul><li><b>mil</b> = 1.000, bleibt immer <i>mil</i>: <i>dos mil, seis mil</i>. Nie <i>un mil</i>!</li>
<li><b>un millón</b> = 1.000.000, ab zwei Plural: <i>dos millones</i>. Mit Nomen: <i>dos millones <b>de</b> turistas</i>.</li>
<li>Punkte trennen die Tausender: 12.500.000.</li></ul>
${tbl('Zahl|Zerlegt|Spanisch', ['12.500.000|12 Mill. + 500 Tsd.|doce millones quinientos mil', '800.000|800 Tsd.|ochocientos mil', '3.400.000|3 Mill. + 400 Tsd.|tres millones cuatrocientos mil', '1.200.000|1 Mill. + 200 Tsd.|un millón doscientos mil', '6.300|6 Tsd. + 300|seis mil trescientos'], 2)}
<p class="tip"><b>Text → Ziffern:</b> Suche zuerst <i>millón/millones</i>, dann <i>mil</i>, dann den Rest. <i>dos millones setecientos mil</i> = 2 | 700 | 000 = 2.700.000.</p>`,
    ex: [
      T('Schreibe in Ziffern', 'trescientos cincuenta mil', '350.000'),
      T('Schreibe in Ziffern', 'once millones', '11.000.000'),
      T('Schreibe in Ziffern', 'un millón doscientos mil', '1.200.000'),
      T('Schreibe in Ziffern', 'seis mil trescientos', '6.300'),
      T('Schreibe in Ziffern', 'dos millones setecientos mil', '2.700.000'),
      T('Schreibe in Ziffern', 'doce millones quinientos mil', '12.500.000'),
      T('Schreibe in Ziffern', 'ciento cincuenta', '150'),
      T('Schreibe in Ziffern', 'novecientos mil', '900.000'),
      T('Schreibe in Ziffern', 'tres millones cuatrocientos mil', '3.400.000'),
      T('Schreibe auf Spanisch', '700.000', 'setecientos mil'),
      T('Schreibe auf Spanisch', '4.500.000', 'cuatro millones quinientos mil'),
      T('Schreibe auf Spanisch', '2.000', 'dos mil'),
      T('Schreibe auf Spanisch', '500', 'quinientos'),
      T('Schreibe auf Spanisch', '101', 'ciento uno'),
      T('Schreibe auf Spanisch', '1.000.000', 'un millón'),
      M('Wie heißt 500?', '', ['quinientos', 'cincocientos', 'cinco cientos', 'quinientas']),
      M('Wie heißt 700?', '', ['setecientos', 'sietecientos', 'setentecientos', 'sietecientas']),
      M('Wie heißt 900?', '', ['novecientos', 'nuevecientos', 'noventacientos', 'nuevientos']),
      M('Wie heißt 1.000?', '', ['mil', 'un mil', 'uno mil', 'miles']),
      M('Wie heißt 100 (allein)?', '', ['cien', 'ciento', 'un ciento', 'cientos']),
      M('Wie heißt 350?', '', ['trescientos cincuenta', 'trescientos y cincuenta', 'tres cientos cincuenta', 'trecientos cincuenta'], 'Zwischen Hunderter und Zehner kein y.'),
      M('Welcher Satz ist richtig?', '2.000.000 Touristen', ['dos millones de turistas', 'dos millón turistas', 'dos millones turistas', 'dos mil millones de turistas'], 'Ab zwei: millones. Vor Nomen: de.'),
      M('Lies und wähle die Zahl', 'Madrid tiene tres millones cuatrocientos mil habitantes.', ['3.400.000', '3.040.000', '340.000', '3.000.400']),
      M('Lies und wähle die Zahl', 'Cada año llegan ochocientos mil turistas.', ['800.000', '80.000', '8.000.000', '180.000']),
      LT('ochocientos mil', '800.000', 'Hör zu und schreibe die Zahl in Ziffern'),
      LT('un millón quinientos mil', '1.500.000', 'Hör zu und schreibe die Zahl in Ziffern'),
      LT('setecientos cincuenta', '750', 'Hör zu und schreibe die Zahl in Ziffern'),
    ],
  },
  // ───────────────────────── TEIL B: ZEITEN ─────────────────────────
  {
    id: 'perfekt', sec: 'B', icon: '🕰️', title: 'Perfekt mit haber',
    theory: `<p>Das <b>Pretérito perfecto</b> = Form von <b>haber</b> + <b>Partizip</b> (wie „ich habe gesprochen“).</p>
${tbl('Person|haber|Beispiel', ['yo|he|he hablado', 'tú|has|has comido', 'él / ella / usted|ha|ha vivido', 'nosotros/-as|hemos|hemos visitado', 'vosotros/-as|habéis|habéis estudiado', 'ellos / ellas / ustedes|han|han salido'], 2)}
${tbl('Verb auf|Partizip|Beispiel', ['-ar|-ado|hablar → hablado', '-er|-ido|comer → comido', '-ir|-ido|vivir → vivido'], 2)}
<h3>Drei Regeln, die Punkte bringen</h3>
<ol><li>Das Partizip ändert sich nicht: <i>ellas han hablado</i> (nicht <i>hablados</i>).</li>
<li><b>no</b> steht vor haber: <i>No he comido.</i></li>
<li>Pronomen stehen vor haber: <i>Ya la he visto.</i></li></ol>
<p class="tip"><b>Signalwörter:</b> <i>hoy, esta mañana, este fin de semana, ya, todavía no, nunca, alguna vez</i>.</p>`,
    ex: [
      P([['yo', 'he'], ['tú', 'has'], ['ella', 'ha'], ['nosotros', 'hemos'], ['ellos', 'han']], 'Welche Form von haber?'),
      M(FILL, 'Yo ___ hablado con Ana.', ['he', 'ha', 'has', 'hemos']),
      M(FILL, 'Tú ___ comido mucho.', ['has', 'ha', 'he', 'han']),
      M(FILL, 'Ella ___ vivido en Lima.', ['ha', 'he', 'has', 'han']),
      M(FILL, 'Nosotros ___ visitado el museo.', ['hemos', 'habéis', 'han', 'he']),
      M(FILL, 'Vosotros ___ estudiado mucho.', ['habéis', 'hemos', 'han', 'has']),
      M(FILL, 'Ellos ___ salido.', ['han', 'ha', 'hemos', 'habéis']),
      T('Bilde das Perfekt (nur Verbform)', 'Yo ___ con Ana. (hablar)', 'he hablado'),
      T('Bilde das Perfekt (nur Verbform)', 'Ellas ___ a su madre. (llamar)', 'han llamado'),
      T('Bilde das Perfekt (nur Verbform)', 'Tú ___ paella. (comer)', 'has comido'),
      T('Bilde das Perfekt (nur Verbform)', 'Nosotros ___ en Madrid. (vivir)', 'hemos vivido'),
      T('Bilde das Perfekt (nur Verbform)', 'Mi hermano ___ el museo. (visitar)', 'ha visitado'),
      T('Bilde das Perfekt (nur Verbform)', 'Vosotros ___ mucho. (trabajar)', 'habéis trabajado'),
      M(FILL, 'Ellas han ___.', ['hablado', 'hablados', 'habladas', 'hablada'], 'Das Partizip bleibt immer auf -o.'),
      M('Welcher Satz ist richtig?', '', ['No he comido.', 'He no comido.', 'He comido no.', 'No comido he.'], 'no steht vor haber.'),
      M('Welcher Satz ist richtig?', '', ['Ya la he visto.', 'Ya he la visto.', 'Ya he visto la.', 'La ya he visto.'], 'Pronomen vor haber.'),
      M('Welches Signalwort passt zum Perfekt?', '', ['hoy', 'mañana', 'el próximo verano', 'el año que viene']),
      M('Welches Signalwort passt zum Perfekt?', '', ['todavía no', 'esta noche', 'el sábado que viene', 'mañana']),
      T('Verneine den Satz', 'Ana ha llamado a su madre.', 'Ana no ha llamado a su madre'),
      B('Ana hat das Wohnzimmer nicht geputzt.', 'Ana no ha limpiado el salón', ['está', 'limpiada']),
      B('Heute habe ich viel gearbeitet.', 'Hoy he trabajado mucho', ['voy', 'trabajo']),
      B('Hast du schon gegessen?', '¿Ya has comido?|¿Has comido ya?', ['ha', 'comes']),
    ],
  },
  {
    id: 'partizip', sec: 'B', icon: '✍️', title: 'Unregelmäßige Partizipien',
    theory: `<p>Diese Partizipien musst du <b>auswendig</b> lernen:</p>
${tbl('Verb|Partizip|Deutsch', ['hacer|hecho|gemacht', 'ver|visto|gesehen', 'escribir|escrito|geschrieben', 'decir|dicho|gesagt', 'volver|vuelto|zurückgekommen', 'poner|puesto|gelegt, gestellt', 'romper|roto|kaputtgemacht'], 1)}
<p class="tip">Alle anderen sind regelmäßig: <i>salir → salido, ir → ido, estar → estado, tener → tenido</i>.</p>`,
    ex: [
      P([['hacer', 'hecho'], ['ver', 'visto'], ['escribir', 'escrito'], ['decir', 'dicho']], 'Verb und Partizip'),
      P([['volver', 'vuelto'], ['poner', 'puesto'], ['romper', 'roto'], ['comer', 'comido']], 'Verb und Partizip'),
      T('Partizip von …', 'hacer', 'hecho'),
      T('Partizip von …', 'ver', 'visto'),
      T('Partizip von …', 'escribir', 'escrito'),
      T('Partizip von …', 'decir', 'dicho'),
      T('Partizip von …', 'volver', 'vuelto'),
      T('Partizip von …', 'poner', 'puesto'),
      T('Partizip von …', 'romper', 'roto'),
      T('Partizip von …', 'salir', 'salido'),
      T('Partizip von …', 'estudiar', 'estudiado'),
      M(FILL, 'Nosotros hemos ___ la compra.', ['hecho', 'hacido', 'hacedo', 'hicho']),
      M(FILL, 'Ella ha ___ un correo.', ['escrito', 'escribido', 'escribado', 'escrito un']),
      M(FILL, '¿Has ___ la película?', ['visto', 'vido', 'veído', 'veido']),
      M(FILL, 'Mi hermano ha ___ a casa.', ['vuelto', 'volvido', 'vuelvido', 'volvado']),
      M(FILL, 'He ___ el vaso.', ['roto', 'rompido', 'rompado', 'rupto']),
      M(FILL, '¿Qué has ___?', ['dicho', 'decido', 'decidido', 'dició']),
      T('Bilde das Perfekt (nur Verbform)', 'Nosotros ___ la compra. (hacer)', 'hemos hecho'),
      T('Bilde das Perfekt (nur Verbform)', 'Ella ___ un correo. (escribir)', 'ha escrito'),
      T('Bilde das Perfekt (nur Verbform)', 'Yo ___ la mesa. (poner)', 'he puesto'),
      B('Wir haben einen Film gesehen.', 'Hemos visto una película', ['vido', 'vamos']),
      B('Was hast du gemacht?', '¿Qué has hecho?', ['hacido', 'ha']),
    ],
  },
  {
    id: 'ira', sec: 'B', icon: '🚀', title: 'Zukunft: ir a + Infinitiv',
    theory: `<p>Was du vorhast: <b>ir</b> (konjugiert) + <b>a</b> + Infinitiv.</p>
${tbl('Person|ir|Beispiel', ['yo|voy|voy a viajar', 'tú|vas|vas a estudiar', 'él / ella / usted|va|va a cenar', 'nosotros/-as|vamos|vamos a visitar', 'vosotros/-as|vais|vais a bailar', 'ellos / ellas / ustedes|van|van a descansar'], 2)}
<p class="tip"><b>Signalwörter:</b> <i>mañana, esta noche, el sábado, el próximo verano, el año que viene</i>.<br><b>Achtung:</b> <i>He desayunado</i> = schon passiert. <i>Voy a cenar</i> = kommt noch.</p>`,
    ex: [
      P([['yo', 'voy'], ['tú', 'vas'], ['ella', 'va'], ['nosotros', 'vamos'], ['vosotros', 'vais']], 'Welche Form von ir?'),
      M(FILL, 'Mañana yo ___ a descansar.', ['voy', 'va', 'vas', 'vamos']),
      M(FILL, 'Tú ___ a estudiar.', ['vas', 'va', 'voy', 'vais']),
      M(FILL, 'Ella ___ a cenar.', ['va', 'vas', 'van', 'voy']),
      M(FILL, 'Nosotros ___ a visitar Madrid.', ['vamos', 'van', 'vais', 'voy']),
      M(FILL, 'Vosotros ___ a bailar.', ['vais', 'vamos', 'van', 'vas']),
      M(FILL, 'Ellos ___ a descansar.', ['van', 'va', 'vamos', 'vais']),
      M(FILL, 'Mañana voy ___ viajar.', ['a', 'de', 'en', 'al'], 'ir a + Infinitiv.'),
      T('Ergänze die Form von ir', 'Esta noche nosotros ___ a salir.', 'vamos'),
      T('Ergänze die Form von ir', 'El sábado mis padres ___ a cocinar.', 'van'),
      T('Schreibe auf Spanisch', 'Ich werde lernen.', 'voy a estudiar|yo voy a estudiar'),
      B('Am Samstag werden wir tanzen.', 'El sábado vamos a bailar', ['hemos', 'van']),
      B('Nächsten Sommer werde ich nach Spanien reisen.', 'El próximo verano voy a viajar a España', ['he', 'en']),
      B('Heute Abend wirst du kochen.', 'Esta noche vas a cocinar', ['va', 'has']),
      M('Vergangenheit oder Zukunft?', 'Hemos comido en un restaurante.', ['Vergangenheit (Perfekt)', 'Zukunft (ir a)'], 'hemos comido = wir haben gegessen.'),
      M('Vergangenheit oder Zukunft?', 'Voy a cenar con mi novio.', ['Zukunft (ir a)', 'Vergangenheit (Perfekt)']),
      M('Vergangenheit oder Zukunft?', 'Esta mañana he desayunado café.', ['Vergangenheit (Perfekt)', 'Zukunft (ir a)']),
      M('Vergangenheit oder Zukunft?', 'El año que viene van a visitar Perú.', ['Zukunft (ir a)', 'Vergangenheit (Perfekt)']),
      M('Welches Signalwort passt zu ir a?', '', ['el año que viene', 'todavía no', 'alguna vez', 'esta mañana']),
    ],
  },
  {
    id: 'hoeren', sec: 'B', icon: '🎧', title: 'Hören: Interview',
    theory: `<h3>So gehst du beim Hören vor</h3>
<ul><li>Lies <b>vor dem Abspielen</b> alle Aussagen. Unterstreiche Schlüsselwörter: Uhrzeit, Person, Ort, Essen.</li>
<li>Achte auf die <b>Zeitform</b>: <i>he desayunado</i> ist schon passiert, <i>voy a cenar</i> kommt noch.</li>
<li>Oft sind <b>Details vertauscht</b>: Du hörst <i>hermano</i>, in der Aussage steht <i>novio</i> → falsch.</li>
<li>Was du nicht gehört hast, ist <b>falsch</b>.</li></ul>
<p class="tip">Tipp: Mit 🐢 hörst du den Satz langsam.</p>`,
    ex: [
      LTF('Hola, me llamo Carmen. Esta mañana he desayunado café con tostadas.', 'Carmen hat heute Morgen Kaffee mit Toast gefrühstückt.', true),
      LTF('Hoy he hablado con mi hermano por teléfono.', 'Sie hat heute mit ihrem Freund (novio) telefoniert.', false, 'Sie sagt hermano (Bruder), nicht novio.'),
      LTF('Esta noche voy a cenar en un restaurante italiano.', 'Sie hat heute Abend schon gegessen.', false, 'voy a cenar = sie wird essen (Zukunft).'),
      LTF('El sábado vamos a ir a la playa.', 'Am Samstag werden sie an den Strand fahren.', true),
      LTF('Este fin de semana he visitado a mis abuelos.', 'Am Wochenende hat sie ihre Großeltern besucht.', true),
      LTF('Todavía no he visto la nueva película.', 'Sie hat den neuen Film schon gesehen.', false, 'todavía no = noch nicht.'),
      LTF('A las ocho voy a estudiar en la biblioteca.', 'Um acht Uhr wird sie in der Bibliothek lernen.', true),
      LTF('He comido paella a las dos.', 'Sie hat um drei Uhr Paella gegessen.', false, 'a las dos = um zwei Uhr.'),
      LTF('Mañana mi novio va a cocinar pescado.', 'Morgen kocht ihr Freund Fleisch.', false, 'pescado = Fisch, nicht Fleisch (carne).'),
      LTF('Hoy he trabajado mucho y estoy cansada.', 'Sie hat heute viel gearbeitet.', true),
      LTF('El próximo verano voy a viajar a México con mi hermana.', 'Nächsten Sommer reist sie mit ihrer Mutter nach Mexiko.', false, 'hermana = Schwester.'),
      L('Hemos bailado mucho.', 'Vergangenheit oder Zukunft?', ['Vergangenheit', 'Zukunft']),
      L('Vamos a bailar mucho.', 'Vergangenheit oder Zukunft?', ['Zukunft', 'Vergangenheit']),
      L('Ya he hecho los deberes.', 'Vergangenheit oder Zukunft?', ['Vergangenheit', 'Zukunft']),
      L('Mis amigos van a llegar a las nueve.', 'Vergangenheit oder Zukunft?', ['Zukunft', 'Vergangenheit']),
      L('Esta mañana me he levantado a las seis.', 'Wann ist sie aufgestanden?', ['um 6 Uhr', 'um 7 Uhr', 'um 8 Uhr', 'um 16 Uhr']),
      LT('voy a viajar', 'voy a viajar'),
      LT('he desayunado', 'he desayunado'),
      LT('hemos comido pescado', 'hemos comido pescado'),
    ],
  },
  // ───────────────────────── TEIL D: GRAMMATIK ─────────────────────────
  {
    id: 'prep', sec: 'D', icon: '➡️', title: 'a, de, en',
    theory: `${tbl('Präposition|Bedeutung|Frage|Beispiel', ['<b>a</b>|Ziel, Richtung|Wohin?|Voy a Perú. Llego a Madrid. Vuelvo a casa.', '<b>en</b>|Ort, Verkehrsmittel|Wo? Womit?|Vivo en Alemania. Viajo en autobús.', '<b>de</b>|Herkunft, Besitz|Woher? Wessen?|Soy de Lima. Vengo de Colombia.'], 3)}
<p class="tip">Feste Verbindungen: <i>ir a, llegar a, volver a, venir de, ser de, vivir en, estar en</i>.<br>Verkehrsmittel mit <b>en</b> (<i>en tren, en bici</i>), nur zu Fuß: <b>a pie</b>.</p>`,
    ex: [
      M(FILL, 'Voy ___ Berlín.', ['a', 'en', 'de'], 'Wohin? → a.'),
      M(FILL, 'Estoy ___ casa.', ['en', 'a', 'de'], 'Wo? → en.'),
      M(FILL, 'Mi madre es ___ Georgia.', ['de', 'en', 'a'], 'Herkunft → de.'),
      M(FILL, 'Vivo ___ Alemania.', ['en', 'a', 'de']),
      M(FILL, 'Viajo ___ autobús.', ['en', 'a', 'de'], 'Verkehrsmittel → en.'),
      M(FILL, 'Voy a la universidad ___ pie.', ['a', 'en', 'de'], 'Ausnahme: a pie.'),
      M(FILL, 'Vengo ___ Colombia.', ['de', 'a', 'en']),
      M(FILL, 'Llego ___ Madrid a las diez.', ['a', 'en', 'de']),
      M(FILL, 'Vuelvo ___ casa.', ['a', 'en', 'de']),
      M(FILL, 'Es el libro ___ Ana.', ['de', 'a', 'en'], 'Besitz → de.'),
      M(FILL, 'Voy a clase ___ bici.', ['en', 'a', 'de']),
      M(FILL, 'Soy ___ Lima.', ['de', 'en', 'a']),
      M(FILL, 'Estamos ___ la playa.', ['en', 'a', 'de']),
      M(FILL, 'Ana trabaja ___ una cafetería.', ['en', 'a', 'de']),
      M(FILL, 'Mañana vamos ___ Sevilla.', ['a', 'en', 'de']),
      T('Schreibe auf Spanisch', 'Ich fahre mit dem Zug.', 'viajo en tren|voy en tren|yo viajo en tren|yo voy en tren'),
      B('Ich komme aus Deutschland und wohne in Madrid.', 'Soy de Alemania y vivo en Madrid', ['a', 'estoy']),
      B('Ich kehre nach Hause zurück.', 'Vuelvo a casa', ['en', 'de']),
    ],
  },
  {
    id: 'muy', sec: 'D', icon: '💪', title: 'muy oder mucho',
    theory: `${tbl('Wort|Steht vor|Verändert sich?|Beispiel', ['<b>muy</b> (sehr)|Adjektiv oder Adverb|nein|muy caro, muy bien', '<b>mucho</b> (viel)|Nomen, oder allein nach dem Verb|ja: mucho, mucha, muchos, muchas|mucho dinero, mucha ropa, muchos zapatos, gasta mucho'], 3)}
<p class="tip"><b>Eselsbrücke:</b> Kannst du „sehr“ sagen → <i>muy</i>. Kannst du „viel“ sagen → <i>mucho</i>. Bei <i>mucho</i> + Nomen: Schau auf das Nomen (m/f, Singular/Plural).<br>Achtung: <i>hace <b>mucho</b> calor</i>, weil <i>calor</i> ein Nomen ist.</p>`,
    ex: [
      M(FILL, 'Es ___ simpático.', ['muy', 'mucho', 'mucha', 'muchos']),
      M(FILL, 'Tiene ___ amigas.', ['muchas', 'muy', 'mucho', 'muchos'], 'amigas: weiblich, Plural.'),
      M(FILL, 'Come ___.', ['mucho', 'muy', 'mucha', 'muchos'], 'Allein nach dem Verb: mucho.'),
      M(FILL, 'El hotel es ___ caro.', ['muy', 'mucho', 'muchos', 'mucha']),
      M(FILL, 'Hay ___ turistas.', ['muchos', 'muy', 'mucho', 'muchas']),
      M(FILL, 'Tengo ___ dinero.', ['mucho', 'muy', 'mucha', 'muchos']),
      M(FILL, 'Compra ___ ropa.', ['mucha', 'mucho', 'muy', 'muchas'], 'la ropa: weiblich, Singular.'),
      M(FILL, 'Estoy ___ bien.', ['muy', 'mucho', 'mucha', 'muchos'], 'bien ist ein Adverb → muy.'),
      M(FILL, 'Hoy hace ___ calor.', ['mucho', 'muy', 'mucha', 'muchos'], 'calor ist ein Nomen → mucho.'),
      M(FILL, 'Mi casa está ___ lejos.', ['muy', 'mucho', 'mucha', 'muchos']),
      M(FILL, 'Trabajas ___.', ['mucho', 'muy', 'mucha', 'muchas']),
      M(FILL, 'Tengo ___ zapatos.', ['muchos', 'muchas', 'mucho', 'muy']),
      M(FILL, 'Hay ___ gente en la plaza.', ['mucha', 'mucho', 'muchos', 'muy'], 'la gente: weiblich, Singular.'),
      M(FILL, 'Las chicas son ___ altas.', ['muy', 'muchas', 'mucho', 'muchos']),
      T('Ergänze muy oder mucho (richtige Form)', 'Tenemos ___ problemas.', 'muchos'),
      T('Ergänze muy oder mucho (richtige Form)', 'La película es ___ interesante.', 'muy'),
      B('Er ist sehr sympathisch und hat viele Freunde.', 'Es muy simpático y tiene muchos amigos', ['mucho', 'muy']),
    ],
  },
  {
    id: 'mengen', sec: 'D', icon: '📊', title: 'Mengenwörter',
    theory: `<p>Zahlen in Worte übersetzen: Je mehr Personen, desto stärker das Wort.</p>
${tbl('Menge|Spanisch|Beispiel', ['sehr viele|muchos / muchas|muchos estudiantes', 'ziemlich viele|bastantes|bastantes personas', 'zu viele|demasiados / demasiadas|demasiados coches', 'wenige|pocos / pocas|pocos turistas', 'keine, kein|ningún / ninguna|ningún estudiante, ninguna persona'], 1)}
<p class="tip"><b>ningún</b> vor männlichem Nomen, <b>ninguna</b> vor weiblichem – <b>nur im Singular</b>! <i>No hay ningún problema.</i></p>`,
    ex: [
      M(FILL, 'De Madrid vienen 2.500 personas: ___ personas.', ['muchas', 'pocas', 'ningunas', 'muchos']),
      M(FILL, 'De La Rioja vienen 0 estudiantes: No viene ___ estudiante.', ['ningún', 'ninguna', 'ningunos', 'pocos']),
      M(FILL, 'De Soria vienen 4 estudiantes: ___ estudiantes.', ['pocos', 'muchos', 'bastantes', 'ningún']),
      M(FILL, 'Hay 300 coches en una calle pequeña: Hay ___ coches.', ['demasiados', 'demasiadas', 'pocos', 'ningún'], 'zu viele.'),
      M(FILL, 'Vienen 80 personas (ziemlich viele): ___ personas.', ['bastantes', 'bastantas', 'ningunas', 'pocas']),
      M(FILL, 'No hay ___ persona.', ['ninguna', 'ningún', 'ningunas', 'pocos']),
      M(FILL, 'No hay ___ problema.', ['ningún', 'ninguna', 'ningunos', 'mucha']),
      M(FILL, 'Solo vienen 3 chicas: ___ chicas.', ['pocas', 'pocos', 'muchas', 'ninguna']),
      M(FILL, 'Hay ___ (zu viele) personas en el bar.', ['demasiadas', 'demasiados', 'bastantas', 'ninguna']),
      M('Welcher Satz ist richtig?', '', ['No hay ningún estudiante.', 'No hay ningunos estudiantes.', 'No hay ninguno estudiante.', 'No hay ninguna estudiante.'], 'ningún nur Singular.'),
      P([['muchos', 'sehr viele'], ['bastantes', 'ziemlich viele'], ['demasiados', 'zu viele'], ['pocos', 'wenige'], ['ningún', 'kein']]),
      T('Schreibe auf Spanisch', 'wenige Touristen', 'pocos turistas'),
      T('Schreibe auf Spanisch', 'zu viele Autos', 'demasiados coches'),
      B('Es gibt kein Problem.', 'No hay ningún problema', ['ninguna', 'es']),
    ],
  },
  {
    id: 'hse', sec: 'D', icon: '🏛️', title: 'hay, ser, estar',
    theory: `${tbl('Verb|Bedeutung|Wann?|Beispiel', ['<b>hay</b>|es gibt|etwas existiert (unveränderlich)|Hay una plaza. Hay muchos bares.', '<b>ser</b>|sein|Eigenschaft, Herkunft, Beruf|La casa es blanca. Soy de Lima.', '<b>estar</b>|sich befinden, sein|Lage und Zustand|El hotel está cerca. Estoy contento.'], 3)}
${tbl('Person|ser|estar', ['yo|soy|estoy', 'tú|eres|estás', 'él / ella|es|está', 'nosotros|somos|estamos', 'vosotros|sois|estáis', 'ellos|son|están'], 1)}
<p class="tip"><b>Wichtigster Unterschied:</b> Bestimmter Ort → <b>estar</b> + el/la (<i>El museo está en la plaza</i>). Unbestimmt → <b>hay</b> + un/una/muchos/ningún (<i>Hay un museo en la plaza</i>).</p>`,
    ex: [
      M(FILL, 'En el pueblo ___ una iglesia.', ['hay', 'es', 'está', 'están']),
      M(FILL, 'La iglesia ___ muy antigua.', ['es', 'hay', 'está', 'son'], 'Eigenschaft → ser.'),
      M(FILL, 'La iglesia ___ en la plaza.', ['está', 'es', 'hay', 'están'], 'Lage → estar.'),
      M(FILL, '¿Dónde ___ los baños?', ['están', 'está', 'hay', 'son']),
      M(FILL, 'En mi calle ___ muchos bares.', ['hay', 'están', 'son', 'es']),
      M(FILL, 'El museo ___ en la plaza.', ['está', 'hay', 'es', 'están']),
      M(FILL, 'Yo ___ de Lima.', ['soy', 'estoy', 'es', 'hay']),
      M(FILL, 'Nosotros ___ contentos.', ['estamos', 'somos', 'hay', 'están'], 'Zustand → estar.'),
      M(FILL, 'La casa ___ blanca.', ['es', 'está', 'hay', 'son']),
      M(FILL, '¿Dónde ___ el hotel?', ['está', 'es', 'hay', 'están']),
      M(FILL, 'Tú ___ muy simpático.', ['eres', 'estás', 'es', 'soy']),
      M(FILL, 'Ellos ___ estudiantes.', ['son', 'están', 'hay', 'es']),
      M(FILL, 'Vosotros ___ en casa.', ['estáis', 'sois', 'están', 'estamos']),
      M(FILL, '¿___ un supermercado cerca?', ['Hay', 'Está', 'Es', 'Están']),
      M('Welcher Satz ist richtig?', '', ['Hay un museo en la plaza.', 'Hay el museo en la plaza.', 'Está un museo en la plaza.', 'Es un museo en la plaza.']),
      P([['yo', 'soy'], ['tú', 'eres'], ['nosotros', 'somos'], ['vosotros', 'sois'], ['ellos', 'son']], 'Formen von ser'),
      P([['yo', 'estoy'], ['tú', 'estás'], ['nosotros', 'estamos'], ['vosotros', 'estáis'], ['ellos', 'están']], 'Formen von estar'),
      B('In der Stadt gibt es einen Platz. Der Platz ist sehr groß.', 'En la ciudad hay una plaza La plaza es muy grande', ['está', 'mucho']),
    ],
  },
  {
    id: 'weg', sec: 'D', icon: '🧭', title: 'Den Weg beschreiben',
    theory: `<p>Du duzt die Person → <b>du-Befehlsform</b>. Bei regelmäßigen Verben = <i>er/sie</i>-Form.</p>
${tbl('Spanisch|Deutsch', ['Sigue todo recto. / Sigue derecho.|Gehe geradeaus weiter.', 'Gira a la derecha / a la izquierda.|Biege rechts / links ab.', 'Cruza la plaza.|Überquere den Platz.', 'Pasa por delante de la farmacia.|Gehe an der Apotheke vorbei.', 'Toma la primera calle.|Nimm die erste Straße.', 'hasta la plaza|bis zum Platz', 'en la esquina|an der Ecke', 'la primera / segunda calle|die erste / zweite Straße'])}
<p class="tip">Ortsbeschreibung am Ende: <i>El bar está en la esquina, enfrente del cine.</i><br><b>cruzar</b> = überqueren; <b>pasar por delante de</b> = nur vorbeigehen.</p>`,
    ex: [
      P([['sigue todo recto', 'geradeaus'], ['gira a la derecha', 'biege rechts ab'], ['cruza', 'überquere'], ['toma', 'nimm'], ['en la esquina', 'an der Ecke']]),
      B('Gehe geradeaus bis zur Bank und biege links ab.', 'Sigue todo recto hasta el banco y gira a la izquierda', ['derecha', 'cruza']),
      B('Überquere den Platz.', 'Cruza la plaza', ['pasa', 'el']),
      B('Nimm die erste Straße rechts.', 'Toma la primera calle a la derecha', ['segunda', 'izquierda']),
      B('Gehe an der Apotheke vorbei.', 'Pasa por delante de la farmacia', ['cruza', 'del']),
      M('Was bedeutet „cruzar“?', '', ['überqueren', 'vorbeigehen', 'abbiegen', 'geradeaus gehen']),
      M('Was bedeutet „Pasa por delante de la farmacia“?', '', ['Gehe an der Apotheke vorbei.', 'Überquere die Apotheke.', 'Biege bei der Apotheke ab.', 'Die Apotheke ist hinter dir.']),
      T('Schreibe auf Spanisch', 'Biege rechts ab.', 'gira a la derecha'),
      T('Schreibe auf Spanisch', 'an der Ecke', 'en la esquina'),
      T('Schreibe auf Spanisch', 'Gehe geradeaus weiter.', 'sigue todo recto|sigue recto|sigue derecho'),
      M('Wie sagt man auf Spanisch?', 'Die Bar ist an der Ecke, gegenüber vom Kino.', ['El bar está en la esquina, enfrente del cine.', 'El bar es en la esquina, enfrente del cine.', 'Hay el bar en la esquina, enfrente de el cine.', 'El bar está a la esquina, enfrente del cine.']),
      M(FILL, '___ la segunda calle a la izquierda.', ['Toma', 'Cruza', 'Sigue', 'Pasa']),
      M(FILL, 'Sigue todo recto ___ la plaza.', ['hasta', 'entre', 'encima', 'en']),
      L('Sigue todo recto y toma la segunda calle a la izquierda.', 'Was sollst du tun?', ['Geradeaus, dann die zweite Straße links.', 'Geradeaus, dann die erste Straße rechts.', 'Den Platz überqueren und links abbiegen.']),
      L('Cruza la plaza y gira a la derecha.', 'Was sollst du tun?', ['Den Platz überqueren und rechts abbiegen.', 'Am Platz vorbeigehen und links abbiegen.', 'Bis zum Platz gehen und umdrehen.']),
    ],
  },
  {
    id: 'vergleich', sec: 'D', icon: '⚖️', title: 'Vergleichen & Steigern',
    theory: `${tbl('Was du sagen willst|Muster|Beispiel', ['mehr / -er als|<b>más ... que</b>|Alba es más grande que Brisa.', 'weniger als|<b>menos ... que</b>|En Cima hay menos universidades que en Brisa.', 'so ... wie|<b>tan ... como</b>|Es tan alto como yo.', 'am meisten / der -ste|<b>el / la más ...</b>|Brisa es la ciudad más calurosa.', 'am wenigsten|<b>el / la menos ...</b>|Cima es la ciudad menos calurosa.'], 2)}
<p class="tip"><b>Unregelmäßig</b> (ohne más!): <i>mejor</i> (besser), <i>peor</i> (schlechter), <i>mayor</i> (älter, größer), <i>menor</i> (jünger, kleiner). <i>Este café es mejor que el otro.</i></p>
<p>Bei Zahlen: Höchste Zahl → <i>el/la más</i>, niedrigste → <i>el/la menos</i>.</p>`,
    ex: [
      M(FILL, 'Alba es ___ grande ___ Brisa.', ['más … que', 'más … como', 'tan … que', 'más … de']),
      M(FILL, 'Es tan alto ___ yo.', ['como', 'que', 'de', 'tan']),
      M(FILL, 'Este café es ___ que el otro. (besser)', ['mejor', 'más bueno', 'más mejor', 'bueno']),
      M(FILL, 'Este restaurante es ___ que el otro. (schlechter)', ['peor', 'más malo', 'menos', 'malo']),
      M(FILL, 'Mi hermano es ___ que yo. (älter)', ['mayor', 'más viejo', 'menor', 'más mayor']),
      M(FILL, 'Mi hermana es ___ que yo. (jünger)', ['menor', 'mayor', 'más menor', 'menos']),
      M(FILL, 'Madrid 3 Mio., Sevilla 0,7 Mio.: En Madrid hay ___ habitantes que en Sevilla.', ['más', 'menos', 'tan', 'mejor']),
      M(FILL, 'Madrid 3 Mio., Sevilla 0,7 Mio.: Sevilla es la ciudad ___ grande.', ['menos', 'más', 'tan', 'peor']),
      MC_('Alba es la ciudad ___ grande.', ['más', 'menos', 'tan', 'mayor']),
      MC_('Cima es la ciudad ___ grande.', ['menos', 'más', 'tan', 'mejor']),
      MC_('En Cima hay ___ habitantes que en Brisa.', ['menos', 'más', 'tantos', 'mejor']),
      MC_('En Alba hay más habitantes ___ en Brisa.', ['que', 'como', 'de', 'tan']),
      B('Alba ist größer als Brisa.', 'Alba es más grande que Brisa', ['como', 'tan']),
      B('Er ist so groß wie ich.', 'Es tan alto como yo', ['que', 'más']),
      B('Dieser Kaffee ist besser als der andere.', 'Este café es mejor que el otro', ['más', 'bueno']),
      P([['mejor', 'besser'], ['peor', 'schlechter'], ['mayor', 'älter'], ['menor', 'jünger']]),
    ],
  },
  {
    id: 'praesens', sec: 'D', icon: '🗣️', title: 'Präsens: regelmäßig',
    theory: `${tbl('Person|hablar|comer|vivir', ['yo|hablo|como|vivo', 'tú|hablas|comes|vives', 'él / ella|habla|come|vive', 'nosotros|hablamos|comemos|vivimos', 'vosotros|habláis|coméis|vivís', 'ellos|hablan|comen|viven'], 1)}
<p class="tip">-er und -ir sind fast gleich – nur <i>nosotros</i> (-emos/-imos) und <i>vosotros</i> (-éis/-ís) unterscheiden sich.</p>`,
    ex: [
      P([['yo', 'hablo'], ['tú', 'hablas'], ['ella', 'habla'], ['nosotros', 'hablamos'], ['ellos', 'hablan']], 'hablar: Person und Form'),
      P([['yo', 'vivo'], ['tú', 'vives'], ['nosotros', 'vivimos'], ['vosotros', 'vivís'], ['ellos', 'viven']], 'vivir: Person und Form'),
      T('Ergänze das Verb', 'Nosotros ___ paella. (comer)', 'comemos'),
      T('Ergänze das Verb', 'Ellos ___ en Berlín. (vivir)', 'viven'),
      T('Ergänze das Verb', 'Tú ___ español. (hablar)', 'hablas'),
      T('Ergänze das Verb', 'Vosotros ___ mucho. (comer)', 'coméis'),
      T('Ergänze das Verb', 'Ella ___ en Madrid. (vivir)', 'vive'),
      T('Ergänze das Verb', 'Vosotros ___ alemán. (hablar)', 'habláis'),
      T('Ergänze das Verb', 'Nosotros ___ en Hamburgo. (vivir)', 'vivimos'),
      T('Ergänze das Verb', 'Yo ___ Biología. (estudiar)', 'estudio'),
      T('Ergänze das Verb', 'Mis padres ___ mucho. (trabajar)', 'trabajan'),
      M(FILL, 'Vosotros ___ en Madrid.', ['vivís', 'vivéis', 'vivimos', 'viven']),
      M(FILL, 'Nosotros ___ pescado.', ['comemos', 'comimos', 'comamos', 'comen']),
      M(FILL, 'Yo ___ música.', ['escucho', 'escuchas', 'escucha', 'escuchamos']),
      B('Wir wohnen in Hamburg und sprechen Deutsch.', 'Vivimos en Hamburgo y hablamos alemán', ['viven', 'hablan']),
    ],
  },
  {
    id: 'stamm', sec: 'D', icon: '🔁', title: 'Stammwechsel & reflexiv',
    theory: `<p>Der Stammvokal ändert sich – <b>aber nicht bei nosotros und vosotros</b>.</p>
${tbl('Gruppe|Verb|yo|nosotros', ['o → ue|almorzar, volver, dormir|almuerzo, vuelvo, duermo|almorzamos, volvemos, dormimos', 'e → ie|empezar, querer, preferir|empiezo, quiero, prefiero|empezamos, queremos, preferimos', 'e → i|vestirse, pedir|me visto, pido|nos vestimos, pedimos'], 2)}
<h3>Reflexive Verben</h3>
<p>Pronomen <b>vor</b> dem Verb: <i>me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan</i>. Genauso: <i>acostarse, ducharse, vestirse</i>.</p>`,
    ex: [
      T('Ergänze das Verb', 'Ella ___ tarde. (volver)', 'vuelve'),
      T('Ergänze das Verb', 'Nosotros ___ a las dos. (almorzar)', 'almorzamos'),
      T('Ergänze das Verb', 'Yo ___ ocho horas. (dormir)', 'duermo'),
      T('Ergänze das Verb', 'Tú ___ un café. (querer)', 'quieres'),
      T('Ergänze das Verb', 'Yo ___ el té. (preferir)', 'prefiero'),
      T('Ergänze das Verb', 'Nosotros ___ a las nueve. (empezar)', 'empezamos'),
      T('Ergänze das Verb', 'Ellos ___ paella. (pedir)', 'piden'),
      T('Ergänze das Verb', 'La clase ___ a las diez. (empezar)', 'empieza'),
      T('Ergänze das Verb', 'Yo ___ a la una. (almorzar)', 'almuerzo'),
      T('Ergänze das Verb (reflexiv)', 'Yo ___ a las siete. (levantarse)', 'me levanto'),
      T('Ergänze das Verb (reflexiv)', 'Ella ___ por la mañana. (ducharse)', 'se ducha'),
      T('Ergänze das Verb (reflexiv)', 'Nosotros ___ tarde. (acostarse)', 'nos acostamos'),
      T('Ergänze das Verb (reflexiv)', 'Tú ___ rápido. (vestirse)', 'te vistes'),
      T('Ergänze das Verb (reflexiv)', 'Vosotros ___ temprano. (levantarse)', 'os levantáis'),
      M(FILL, 'Nosotros ___ a casa.', ['volvemos', 'vuelvemos', 'vuelven', 'volvimos'], 'Kein Stammwechsel bei nosotros.'),
      M(FILL, 'Vosotros ___ un café.', ['queréis', 'quieréis', 'quieren', 'queremos']),
      M(FILL, 'Yo ___ un bocadillo.', ['pido', 'pedo', 'pide', 'pedimos']),
      M(FILL, 'Él ___ a las once.', ['se acuesta', 'se acosta', 'me acuesto', 'acuesta']),
      B('Ich stehe um sieben Uhr auf und dusche mich.', 'Me levanto a las siete y me ducho', ['levanto', 'se']),
    ],
  },
  {
    id: 'unreg', sec: 'D', icon: '🕐', title: 'yo-Formen & Uhrzeit',
    theory: `<h3>Unregelmäßig in der yo-Form</h3>
${tbl('Verb|yo|Verb|yo', ['hacer|hago|salir|salgo', 'poner|pongo|venir|vengo', 'ver|veo|saber|sé', 'tener|tengo|ir|voy'], 1)}
<h3>Uhrzeit</h3>
<p><i>¿Qué hora es?</i> → <b>Es la una</b> (1 Uhr, Singular), <b>Son las dos / tres …</b> (ab 2 Uhr, Plural).</p>
${tbl('Spanisch|Deutsch', ['y cuarto|Viertel nach', 'y media|halb (… und 30)', 'menos cuarto|Viertel vor', 'a las siete|um sieben'])}
<p class="tip">6:15 = <i>Son las seis y cuarto</i>. 8:45 = <i>Son las nueve menos cuarto</i>. 1:30 = <i>Es la una y media</i>.</p>`,
    ex: [
      P([['hacer', 'hago'], ['poner', 'pongo'], ['salir', 'salgo'], ['venir', 'vengo'], ['saber', 'sé']], 'Infinitiv und yo-Form'),
      T('Ergänze die yo-Form', 'Yo ___ la compra. (hacer)', 'hago'),
      T('Ergänze die yo-Form', 'Yo ___ a las ocho. (salir)', 'salgo'),
      T('Ergänze die yo-Form', 'Yo ___ dos hermanos. (tener)', 'tengo'),
      T('Ergänze die yo-Form', 'Yo ___ de Madrid. (venir)', 'vengo'),
      T('Ergänze die yo-Form', 'Yo no ___. (saber)', 'sé'),
      T('Ergänze die yo-Form', 'Yo ___ la mesa. (poner)', 'pongo'),
      T('Ergänze die yo-Form', 'Yo ___ la tele. (ver)', 'veo'),
      T('Ergänze die yo-Form', 'Yo ___ a la universidad. (ir)', 'voy'),
      T('Ergänze das Verb', 'Vosotros ___ a las ocho. (salir)', 'salís'),
      T('Wie spät ist es? (auf Spanisch)', '6:15', 'son las seis y cuarto'),
      T('Wie spät ist es? (auf Spanisch)', '1:00', 'es la una'),
      T('Wie spät ist es? (auf Spanisch)', '3:30', 'son las tres y media'),
      T('Wie spät ist es? (auf Spanisch)', '8:45', 'son las nueve menos cuarto'),
      M('Wie spät ist es?', '1:30', ['Es la una y media.', 'Son las una y media.', 'Es las una y media.', 'Son la una y media.'], '1 Uhr = Singular: Es la una.'),
      M('Wie spät ist es?', '2:00', ['Son las dos.', 'Es la dos.', 'Es las dos.', 'Son dos.']),
      M('Wie sagt man auf Spanisch?', 'um sieben Uhr', ['a las siete', 'en las siete', 'son las siete', 'de las siete']),
      LT('Son las diez y media.', '10:30', 'Hör zu und schreibe die Uhrzeit in Ziffern (z. B. 7:15)'),
      LT('Son las cuatro y cuarto.', '4:15', 'Hör zu und schreibe die Uhrzeit in Ziffern (z. B. 7:15)'),
      LT('Son las ocho menos cuarto.', '7:45', 'Hör zu und schreibe die Uhrzeit in Ziffern (z. B. 7:15)'),
    ],
  },
  // ───────────────────────── TEIL E: AUFSATZ ─────────────────────────
  {
    id: 'aufsatz', sec: 'E', icon: '📝', title: 'Aufsatz-Bausteine',
    theory: `<p>100 bis 120 Wörter. Klingt schwer, ist aber nur eine Liste aus <b>acht Bausteinen</b> mit je 1–2 Sätzen.</p>
${tbl('Nr.|Baustein|Zeitform|Satzanfang', ['1|Name und Alter|Präsens|Me llamo ... y tengo ... años.', '2|Wohnort|Präsens|Vivo en ... con ...', '3|Studium oder Arbeit|Präsens|Estudio ... en la universidad. Trabajo como ...', '4|Person mit zwei Adjektiven|Präsens|Mi amiga es simpática y divertida.', '5|Zwei Dinge aus dem Alltag|Präsens|Me levanto a las ... y voy a ...', '6|Familie und Vorlieben|Präsens|Mi familia es ... Me gusta bailar, correr y viajar.', '7|Urlaub normal + schöner Urlaub früher|Präsens + Perfekt|En vacaciones nado en el mar. Este verano he viajado a ...', '8|Pläne für den nächsten Urlaub|ir a|El próximo verano voy a ir a ... Voy a visitar ...'], 3)}
<h3>Das hilft</h3>
<ul><li>Verbinder: <i>y</i> (und), <i>pero</i> (aber), <i>porque</i> (weil), <i>también</i> (auch), <i>normalmente</i>, <i>luego</i> (dann), <i>por la noche</i> (abends).</li>
<li>Adjektive anpassen: <i>simpática / simpático / simpáticos</i>.</li>
<li><i>Me gusta bailar</i> (Verb) – <i>Me gustan los museos</i> (Mehrzahl).</li>
<li>Kurze, richtige Sätze bringen mehr Punkte als lange mit Fehlern.</li></ul>
<p class="tip">Zählung (laut Aufnahme, bitte bei der Dozentin nachfragen): <i>y, o, un, una</i> zählen nicht, wiederholte Wörter nur einmal. Im <b>Aufsatz-Trainer</b> auf der Startseite wird das automatisch gezählt!</p>`,
    ex: [
      B('Ich heiße Lucía und bin 22 Jahre alt.', 'Me llamo Lucía y tengo veintidós años', ['soy', 'llamo']),
      B('Ich wohne in Hamburg mit meiner Schwester.', 'Vivo en Hamburgo con mi hermana', ['a', 'hermano']),
      B('Ich studiere Biologie an der Universität.', 'Estudio Biología en la universidad', ['a', 'estudia']),
      B('Meine Freundin ist sympathisch und lustig.', 'Mi amiga es simpática y divertida', ['simpático', 'está']),
      B('Ich stehe um sieben Uhr auf.', 'Me levanto a las siete', ['levanto', 'son']),
      B('Ich tanze gern.', 'Me gusta bailar', ['gustan', 'yo']),
      B('Ich mag Museen.', 'Me gustan los museos', ['gusta', 'el']),
      B('Im Urlaub schwimme ich im Meer.', 'En vacaciones nado en el mar', ['a', 'nada']),
      B('Wir haben Fisch gegessen.', 'Hemos comido pescado', ['vamos', 'comemos']),
      B('Nächsten Sommer werde ich Argentinien besuchen.', 'El próximo verano voy a visitar Argentina', ['he', 'visitado']),
      B('Abends koche ich und höre Musik.', 'Por la noche cocino y escucho música', ['cocina', 'escucha']),
      M(FILL, 'Mi madre es ___.', ['simpática', 'simpático', 'simpáticos', 'simpáticas']),
      M(FILL, 'Mis amigos son ___.', ['simpáticos', 'simpático', 'simpática', 'simpáticas']),
      M(FILL, 'Me ___ los museos.', ['gustan', 'gusta', 'gusto', 'gustas']),
      M(FILL, 'Me ___ correr.', ['gusta', 'gustan', 'gusto', 'gustas']),
      M('Wie sagt man auf Spanisch?', 'aber', ['pero', 'porque', 'también', 'luego']),
      M('Wie sagt man auf Spanisch?', 'weil', ['porque', 'pero', 'por la noche', 'normalmente']),
      M('Wie sagt man auf Spanisch?', 'auch', ['también', 'tampoco', 'luego', 'pero']),
      M('Welcher Baustein fehlt?', 'Me llamo Ana. Vivo en Köln. Estudio Historia. Me gusta leer. Este verano he viajado a Italia.', ['Pläne mit ir a (Baustein 8)', 'Name (Baustein 1)', 'Wohnort (Baustein 2)', 'Studium (Baustein 3)']),
    ],
  },
];

const SAMPLE = 'Me llamo Lucía y tengo veintidós años. Vivo en Hamburgo con mi hermana. Estudio Biología en la universidad y trabajo los sábados en una cafetería. Soy simpática y bastante deportista. Normalmente me levanto a las siete y voy a la universidad en bicicleta. Por la noche cocino y escucho música. Mi familia es grande: tengo dos hermanos y muchos primos. Me gusta bailar, correr y viajar. En vacaciones nado en el mar y visito ciudades. Este verano he viajado a Portugal con mis amigas. Hemos comido pescado, hemos visto playas preciosas y he hablado mucho español. El próximo verano voy a ir a Argentina. Voy a conocer Buenos Aires, voy a visitar a una amiga y voy a probar la carne argentina.';
