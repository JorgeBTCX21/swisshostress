// Contenido de ALEMÁN SUIZO para hostelería y turismo.
// Se usa el alemán estándar de Suiza (Schweizer Hochdeutsch: sin ß, con palabras suizas como
// Reservation, Offerte, parkieren, Velo...) para escribir, y el dialecto (Schwiizerdütsch) en
// el campo "ch" y en las unidades marcadas con dialect: true.
//   words/phrases: { t: texto, es: traducción, ch: versión en dialecto (opcional), hd: alemán estándar (unidades de dialecto) }
window.COURSE_DE = {
  id: 'de',
  name: 'Deutsch',
  subtitle: 'Alemán · Suiza',
  flag: '🇩🇪',
  lang: 'de-CH',
  fallbackLangs: ['de-DE', 'de'],
  chars: ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü'],
  levels: [
    {
      id: 'a1', name: 'A1 · Principiante',
      units: [
        {
          id: 'rec', icon: '🛎️', title: 'Recepción: bienvenida y check-in',
          words: [
            { t: 'die Rezeption', es: 'la recepción' },
            { t: 'die Reservation', es: 'la reserva' },
            { t: 'das Zimmer', es: 'la habitación' },
            { t: 'der Schlüssel', es: 'la llave' },
            { t: 'der Pass', es: 'el pasaporte' },
            { t: 'der Lift', es: 'el ascensor' },
            { t: 'das Frühstück', es: 'el desayuno', ch: 'de Zmorge' },
            { t: 'die Nacht', es: 'la noche' },
            { t: 'der Nachname', es: 'el apellido' },
            { t: 'der Stock', es: 'la planta / el piso' }
          ],
          phrases: [
            { t: 'Grüezi und herzlich [willkommen]!', es: '¡Hola y bienvenido!', ch: 'Grüezi und härzlich willkomme!' },
            { t: 'Haben Sie eine [Reservation]?', es: '¿Tiene una reserva?', ch: 'Händ Sie e Reservation?' },
            { t: 'Auf welchen [Namen], bitte?', es: '¿A nombre de quién, por favor?', ch: 'Uf wele Name, bitte?' },
            { t: 'Ihr Zimmer ist im dritten [Stock].', es: 'Su habitación está en la tercera planta.', ch: 'Ihres Zimmer isch im dritte Stock.' },
            { t: 'Hier ist Ihr [Schlüssel].', es: 'Aquí tiene su llave.', ch: 'Da isch Ihre Schlüssel.' },
            { t: 'Das Frühstück gibt es von sieben bis zehn [Uhr].', es: 'El desayuno es de siete a diez.', ch: 'Zmorge gits vo sibni bis zähni.' },
            { t: 'Darf ich Ihren [Pass] sehen?', es: '¿Puedo ver su pasaporte?', ch: 'Dörf ich Ihre Pass gseh?' },
            { t: 'Ich wünsche Ihnen einen schönen [Aufenthalt].', es: 'Le deseo una buena estancia.', ch: 'Ich wünsch Ihne en schöne Ufenthalt.' }
          ]
        },
        {
          id: 'res', icon: '🍽️', title: 'Restaurante: saludar y bebidas',
          words: [
            { t: 'die Servicemitarbeiterin', es: 'la camarera' },
            { t: 'der Tisch', es: 'la mesa' },
            { t: 'die Karte', es: 'la carta', ch: 'd Charte' },
            { t: 'das Mineralwasser', es: 'el agua mineral' },
            { t: 'ein Glas Wein', es: 'una copa de vino' },
            { t: 'das Bier', es: 'la cerveza', ch: 'e Stange (caña de 3 dl)' },
            { t: 'der Kaffee', es: 'el café', ch: 'es Kafi' },
            { t: 'die Rechnung', es: 'la cuenta', ch: 'd Rächnig' },
            { t: 'das Getränk', es: 'la bebida' },
            { t: 'das Hahnenwasser', es: 'el agua del grifo (Suiza)' }
          ],
          phrases: [
            { t: 'Guten Abend, wie viele [Personen] sind Sie?', es: 'Buenas noches, ¿cuántas personas son?', ch: 'Guete Abig, wie vill Persone sind Sie?' },
            { t: 'Einen Tisch für [zwei] Personen?', es: '¿Una mesa para dos personas?', ch: 'En Tisch für zwei Persone?' },
            { t: 'Hier ist die [Karte].', es: 'Aquí tiene la carta.', ch: 'Da isch d Charte.' },
            { t: 'Was darf ich Ihnen zu [trinken] bringen?', es: '¿Qué le traigo de beber?', ch: 'Was dörf ich Ihne z trinke bringe?' },
            { t: 'Mit oder ohne [Kohlensäure]?', es: '¿Con o sin gas?', ch: 'Mit oder ohni Blööterli?' },
            { t: 'Haben Sie schon [gewählt]?', es: '¿Han elegido ya?', ch: 'Händ Sie scho gwählt?' },
            { t: 'Guten [Appetit]!', es: '¡Buen provecho!', ch: 'En Guete!' },
            { t: 'Ich bringe Ihnen die [Rechnung].', es: 'Le traigo la cuenta.', ch: 'Ich bring Ihne d Rächnig.' }
          ]
        },
        {
          id: 'evt', icon: '🎉', title: 'Eventos: orientar a los invitados',
          words: [
            { t: 'der Saal', es: 'la sala' },
            { t: 'der Eingang', es: 'la entrada' },
            { t: 'die Garderobe', es: 'el guardarropa' },
            { t: 'das WC', es: 'el aseo' },
            { t: 'der Gast', es: 'el invitado / el cliente' },
            { t: 'das Programm', es: 'el programa' },
            { t: 'das Namensschild', es: 'la acreditación / tarjeta con el nombre' },
            { t: 'links', es: 'a la izquierda' },
            { t: 'rechts', es: 'a la derecha' },
            { t: 'geradeaus', es: 'todo recto' }
          ],
          phrases: [
            { t: 'Der Konferenzsaal ist [links].', es: 'La sala de conferencias está a la izquierda.' },
            { t: 'Das WC ist hinten [rechts].', es: 'El aseo está al fondo a la derecha.' },
            { t: 'Hier ist Ihr [Namensschild].', es: 'Aquí tiene su acreditación.' },
            { t: 'Die Garderobe ist neben dem [Eingang].', es: 'El guardarropa está junto a la entrada.' },
            { t: 'Der Apéro beginnt um achtzehn [Uhr].', es: 'El aperitivo empieza a las 18 h.' },
            { t: 'Folgen Sie mir, [bitte].', es: 'Sígame, por favor.', ch: 'Chömed Sie mit, bitte.' }
          ]
        },
        {
          id: 'ch', icon: '🇨🇭', title: 'Schwiizerdütsch: saludos', dialect: true,
          note: 'En la Suiza alemana se escribe en alemán estándar, pero se HABLA dialecto. Con los clientes suizos te ayudará mucho entender y usar estos saludos. Ojo: el audio es aproximado, no existen voces sintéticas de dialecto suizo.',
          words: [
            { t: 'Grüezi', es: 'Hola / Buenos días (formal)', hd: 'Guten Tag' },
            { t: 'Grüezi mitenand', es: 'Hola a todos (formal, a un grupo)', hd: 'Guten Tag zusammen' },
            { t: 'Hoi / Sali', es: 'Hola (informal)', hd: 'Hallo' },
            { t: 'Merci vielmal', es: 'Muchas gracias', hd: 'Vielen Dank' },
            { t: 'Uf Widerluege', es: 'Adiós (formal)', hd: 'Auf Wiedersehen' },
            { t: 'Exgüsi', es: 'Perdón / Disculpe', hd: 'Entschuldigung' },
            { t: 'Gärn gscheh', es: 'De nada', hd: 'Gern geschehen' },
            { t: 'En Guete', es: 'Buen provecho', hd: 'Guten Appetit' },
            { t: 'Schöne Tag no', es: 'Que tenga un buen día', hd: 'Einen schönen Tag noch' }
          ],
          phrases: [
            { t: 'Wie gahts Ihne?', es: '¿Cómo está usted?', hd: 'Wie geht es Ihnen?' },
            { t: 'Chan ich Ihne hälfe?', es: '¿Puedo ayudarle?', hd: 'Kann ich Ihnen helfen?' },
            { t: 'Es Momäntli, bitte.', es: 'Un momentito, por favor.', hd: 'Einen Moment, bitte.' },
            { t: 'Ich verstah nöd.', es: 'No entiendo.', hd: 'Ich verstehe nicht.' },
            { t: 'Chönd Sie das widerhole?', es: '¿Puede repetirlo?', hd: 'Können Sie das wiederholen?' },
            { t: 'Chönd Sie bitte Hochdütsch rede?', es: '¿Puede hablar en alemán estándar, por favor?', hd: 'Können Sie bitte Hochdeutsch sprechen?' }
          ]
        }
      ],
      reading: {
        title: 'Willkommen im Hotel Bergblick',
        icon: '🏔️',
        text: "Herzlich willkommen im Hotel Bergblick! Unser Hotel liegt im Zentrum von Grindelwald, nur drei Minuten vom [Bahnhof]. Die Rezeption ist rund um die [Uhr] geöffnet.\nDas Frühstück servieren wir im Restaurant im Erdgeschoss von sieben bis zehn Uhr. Das WLAN ist im ganzen Hotel [gratis]. Das Passwort finden Sie auf Ihrer Schlüsselkarte.\nDer Check-out ist um elf Uhr. Ihr [Gepäck] können Sie gerne an der Rezeption lassen. Für Skifahrer haben wir einen Skiraum im [Keller]. Wir wünschen Ihnen einen schönen Aufenthalt!",
        questions: [
          { q: '¿Dónde está el hotel?', options: ['En el centro de Grindelwald, cerca de la estación', 'Junto a un lago', 'En el centro de Zúrich'], a: 0 },
          { q: '¿Cuándo está abierta la recepción?', options: ['Las 24 horas', 'De 7 a 22 h', 'Solo por la mañana'], a: 0 },
          { q: '¿Dónde está el cuarto de esquís?', options: ['En el sótano', 'En la planta baja', 'Junto a recepción'], a: 0 },
          { q: '¿Dónde está la contraseña del wifi?', options: ['En la tarjeta-llave', 'En el restaurante', 'Hay que pedirla en recepción'], a: 0 }
        ]
      }
    },
    {
      id: 'a2', name: 'A2 · Básico',
      units: [
        {
          id: 'rec', icon: '🔑', title: 'Recepción: servicios e incidencias',
          words: [
            { t: 'das Doppelzimmer', es: 'la habitación doble' },
            { t: 'das Einzelzimmer', es: 'la habitación individual' },
            { t: 'die Klimaanlage', es: 'el aire acondicionado' },
            { t: 'die Heizung', es: 'la calefacción' },
            { t: 'das Badetuch', es: 'la toalla de baño' },
            { t: 'das Kissen', es: 'la almohada' },
            { t: 'der Safe', es: 'la caja fuerte' },
            { t: 'der Parkplatz', es: 'el aparcamiento' },
            { t: 'die Zimmerfrau', es: 'la camarera de pisos' },
            { t: 'kaputt', es: 'averiado / roto' }
          ],
          phrases: [
            { t: 'Die Heizung funktioniert [nicht].', es: 'La calefacción no funciona.' },
            { t: 'Ich schicke sofort jemanden [vorbei].', es: 'Le envío a alguien enseguida.' },
            { t: 'Möchten Sie zusätzliche [Badetücher]?', es: '¿Desea toallas adicionales?' },
            { t: 'Der Parkplatz kostet zwanzig Franken pro [Nacht].', es: 'El aparcamiento cuesta veinte francos por noche.' },
            { t: 'Der Safe ist im [Schrank].', es: 'La caja fuerte está en el armario.' },
            { t: 'Es tut uns sehr [leid] für die Unannehmlichkeiten.', es: 'Sentimos mucho las molestias.' },
            { t: 'Möchten Sie das Zimmer [wechseln]?', es: '¿Quiere cambiar de habitación?' },
            { t: 'Der Wellnessbereich ist bis einundzwanzig Uhr [geöffnet].', es: 'La zona de bienestar está abierta hasta las 21 h.' }
          ]
        },
        {
          id: 'res', icon: '🧀', title: 'Restaurante: menú, alergias y cuenta',
          words: [
            { t: 'die Vorspeise', es: 'el entrante' },
            { t: 'der Hauptgang', es: 'el plato principal' },
            { t: 'das Dessert', es: 'el postre' },
            { t: 'das Tagesmenü', es: 'el menú del día' },
            { t: 'die Allergie', es: 'la alergia' },
            { t: 'glutenfrei', es: 'sin gluten' },
            { t: 'vegetarisch', es: 'vegetariano' },
            { t: 'die Nüsse', es: 'los frutos secos' },
            { t: 'die Rösti', es: 'el rösti (tortita de patata)' },
            { t: 'das Trinkgeld', es: 'la propina' }
          ],
          phrases: [
            { t: 'Das Tagesmenü ist Zürcher Geschnetzeltes mit [Rösti].', es: 'El menú del día es Geschnetzeltes a la zuriquesa con rösti.' },
            { t: 'Haben Sie [Allergien]?', es: '¿Tiene alergias?' },
            { t: 'Dieses Gericht enthält [Nüsse].', es: 'Este plato contiene frutos secos.' },
            { t: 'Wir haben auch eine [vegetarische] Option.', es: 'También tenemos una opción vegetariana.' },
            { t: 'Blutig, medium oder [durch]?', es: '¿Poco hecha, al punto o hecha?' },
            { t: 'Möchten Sie noch ein [Dessert]?', es: '¿Desea un postre?' },
            { t: 'Zahlen Sie zusammen oder [getrennt]?', es: '¿Pagan juntos o por separado?' },
            { t: 'Zahlen Sie mit Karte oder [bar]?', es: '¿Paga con tarjeta o en efectivo?' }
          ]
        },
        {
          id: 'evt', icon: '📋', title: 'Eventos: montaje de sala y horarios',
          words: [
            { t: 'das Seminar', es: 'el seminario' },
            { t: 'der Beamer', es: 'el proyector' },
            { t: 'das Mikrofon', es: 'el micrófono' },
            { t: 'die Kaffeepause', es: 'la pausa para el café' },
            { t: 'das Buffet', es: 'el bufé' },
            { t: 'der Caterer', es: 'el catering' },
            { t: 'das Tischtuch', es: 'el mantel' },
            { t: 'die Offerte', es: 'el presupuesto (Suiza)' },
            { t: 'die Teilnehmer', es: 'los participantes' },
            { t: 'der Zeitplan', es: 'el horario' }
          ],
          phrases: [
            { t: 'Mit wie vielen Teilnehmern [rechnen] Sie?', es: '¿Con cuántos participantes cuentan?' },
            { t: 'Der Raum ist mit Beamer und [Mikrofon] ausgestattet.', es: 'La sala está equipada con proyector y micrófono.' },
            { t: 'Die Kaffeepause ist um halb [elf] geplant.', es: 'La pausa para el café está prevista a las diez y media.' },
            { t: 'Das Buffet wird im [Garten] serviert.', es: 'El bufé se servirá en el jardín.' },
            { t: 'Möchten Sie eine U-Form oder [Reihenbestuhlung]?', es: '¿Quiere disposición en U o en filas (teatro)?' },
            { t: 'Ich schicke Ihnen die [Offerte] per E-Mail.', es: 'Le envío el presupuesto por correo electrónico.' }
          ]
        },
        {
          id: 'ch', icon: '🇨🇭', title: 'Schwiizerdütsch: en el restaurante', dialect: true,
          note: 'Palabras de dialecto que oirás cada día en bares y restaurantes. Muchas (Poulet, Glace, Gipfeli) también se escriben así en las cartas suizas.',
          words: [
            { t: 'es Kafi', es: 'un café', hd: 'ein Kaffee' },
            { t: 'e Stange', es: 'una caña de cerveza (3 dl)', hd: 'ein kleines Bier vom Fass' },
            { t: 'es Zmorge', es: 'el desayuno', hd: 'das Frühstück' },
            { t: 'es Zmittag', es: 'la comida (mediodía)', hd: 'das Mittagessen' },
            { t: 'es Znacht', es: 'la cena', hd: 'das Abendessen' },
            { t: 'es Gipfeli', es: 'un cruasán', hd: 'ein Croissant' },
            { t: 'es Weggli', es: 'un panecillo', hd: 'ein Brötchen' },
            { t: 'es Rüebli', es: 'una zanahoria', hd: 'eine Karotte' },
            { t: 'es Poulet', es: 'un pollo', hd: 'ein Hähnchen' },
            { t: 'e Glace', es: 'un helado', hd: 'ein Eis' }
          ],
          phrases: [
            { t: 'Was dörfs sii?', es: '¿Qué desea?', hd: 'Was darf es sein?' },
            { t: 'Zahle, bitte!', es: '¡La cuenta, por favor!', hd: 'Ich möchte bitte zahlen.' },
            { t: 'Isch alles guet gsii?', es: '¿Estuvo todo bien?', hd: 'War alles gut?' },
            { t: 'Mir händ kei Tisch meh frei.', es: 'No nos quedan mesas libres.', hd: 'Wir haben keinen Tisch mehr frei.' },
            { t: 'Möchted Sie no öppis?', es: '¿Desea algo más?', hd: 'Möchten Sie noch etwas?' },
            { t: 'De Tisch isch reserviert.', es: 'La mesa está reservada.', hd: 'Der Tisch ist reserviert.' }
          ]
        }
      ],
      reading: {
        title: 'Im Restaurant (diálogo)',
        icon: '🍷',
        text: "Servicemitarbeiterin: Guten Abend! Haben Sie reserviert?\nGast: Ja, auf den Namen Keller, für zwei Personen.\nServicemitarbeiterin: Sehr gut, folgen Sie mir bitte. Hier ist Ihr Tisch am [Fenster]. Ich bringe Ihnen gleich die Karte.\nGast: Danke. Was können Sie uns empfehlen?\nServicemitarbeiterin: Heute haben wir Zürcher Geschnetzeltes mit [Rösti]. Wir haben auch ein Käsefondue.\nGast: Ich habe eine Nussallergie. Ist im Dessert etwas drin?\nServicemitarbeiterin: Die Meringues mit Rahm sind ohne Nüsse, aber der Schokoladenkuchen enthält [Haselnüsse].\nGast: Dann nehmen wir zweimal das Tagesmenü und einen halben Liter [Rotwein], bitte.\nServicemitarbeiterin: Gerne. Möchten Sie auch Wasser?\nGast: Ja, einen Krug [Hahnenwasser], bitte.",
        questions: [
          { q: '¿A nombre de quién está la reserva?', options: ['Keller', 'Meier', 'Favre'], a: 0 },
          { q: '¿Qué recomienda la camarera?', options: ['Geschnetzeltes con rösti', 'Raclette', 'Pescado del lago'], a: 0 },
          { q: '¿Qué postre no lleva frutos secos?', options: ['Los merengues con nata', 'El pastel de chocolate', 'Ninguno'], a: 0 },
          { q: '¿Qué piden para beber?', options: ['Medio litro de vino tinto y agua del grifo', 'Dos cervezas', 'Vino blanco y agua con gas'], a: 0 }
        ]
      }
    },
    {
      id: 'b1', name: 'B1 · Intermedio',
      units: [
        {
          id: 'rec', icon: '🧾', title: 'Recepción: quejas, check-out y factura',
          words: [
            { t: 'die Rechnung', es: 'la factura' },
            { t: 'die Kurtaxe', es: 'la tasa turística' },
            { t: 'die Minibar', es: 'el minibar' },
            { t: 'die Reklamation', es: 'la reclamación' },
            { t: 'das Upgrade', es: 'la mejora de categoría' },
            { t: 'der späte Check-out', es: 'la salida tardía' },
            { t: 'zurückerstatten', es: 'reembolsar' },
            { t: 'der Lärm', es: 'el ruido' },
            { t: 'die Entschädigung', es: 'la compensación' },
            { t: 'der Aufpreis', es: 'el suplemento' }
          ],
          phrases: [
            { t: 'Ich verstehe Ihren [Ärger] vollkommen.', es: 'Entiendo perfectamente su enfado.' },
            { t: 'Wir bieten Ihnen gerne ein kostenloses [Upgrade] an.', es: 'Con gusto le ofrecemos una mejora de categoría gratuita.' },
            { t: 'Die Kurtaxe ist im Preis nicht [inbegriffen].', es: 'La tasa turística no está incluida en el precio.' },
            { t: 'Haben Sie etwas aus der [Minibar] genommen?', es: '¿Ha tomado algo del minibar?' },
            { t: 'Möchten Sie die [Rechnung] per E-Mail erhalten?', es: '¿Desea recibir la factura por correo electrónico?' },
            { t: 'Ein später Check-out ist bis vierzehn Uhr gegen [Aufpreis] möglich.', es: 'La salida tardía es posible hasta las 14 h con suplemento.' },
            { t: 'Ich informiere sofort die [Direktion].', es: 'Informo de inmediato a la dirección.' },
            { t: 'Als Entschädigung offerieren wir Ihnen das [Frühstück].', es: 'Como compensación, le invitamos al desayuno.' }
          ]
        },
        {
          id: 'res', icon: '🍷', title: 'Restaurante: recomendar y reclamaciones',
          words: [
            { t: 'die Weinbegleitung', es: 'el maridaje' },
            { t: 'der Sommelier', es: 'el sumiller' },
            { t: 'der Alpkäse', es: 'el queso de alpe' },
            { t: 'saisonal', es: 'de temporada' },
            { t: 'regional', es: 'regional / local' },
            { t: 'der Garpunkt', es: 'el punto de cocción' },
            { t: 'kalt', es: 'frío' },
            { t: 'ersetzen', es: 'sustituir' },
            { t: 'die Wartezeit', es: 'el tiempo de espera' },
            { t: 'die Empfehlung', es: 'la recomendación' }
          ],
          phrases: [
            { t: 'Zum Fisch empfehle ich Ihnen einen Chasselas aus dem [Lavaux].', es: 'Con el pescado le recomiendo un chasselas de Lavaux.' },
            { t: 'Alle unsere Produkte sind regional und [saisonal].', es: 'Todos nuestros productos son regionales y de temporada.' },
            { t: 'Ihr Gericht ist [kalt]? Ich lasse es sofort aufwärmen.', es: '¿Su plato está frío? Hago que lo calienten enseguida.' },
            { t: 'Ich kann es Ihnen gerne durch etwas anderes [ersetzen].', es: 'Se lo puedo sustituir por otra cosa.' },
            { t: 'Der Küchenchef empfiehlt ein [Degustationsmenü] mit fünf Gängen.', es: 'El chef recomienda un menú degustación de cinco platos.' },
            { t: 'Das Dessert geht aufs [Haus].', es: 'El postre corre a cuenta de la casa.' },
            { t: 'Für das Fondue gibt es etwa zwanzig Minuten [Wartezeit].', es: 'Para la fondue hay unos veinte minutos de espera.' }
          ]
        },
        {
          id: 'evt', icon: '💍', title: 'Eventos: bodas, congresos y proveedores',
          words: [
            { t: 'die Hochzeit', es: 'la boda' },
            { t: 'der Kongress', es: 'el congreso' },
            { t: 'der Lieferant', es: 'el proveedor' },
            { t: 'die Offerte', es: 'el presupuesto (Suiza)' },
            { t: 'die Anzahlung', es: 'el anticipo / la señal' },
            { t: 'der Sitzplan', es: 'el plano de mesas' },
            { t: 'der Ablauf', es: 'el desarrollo / el programa' },
            { t: 'die Annullation', es: 'la cancelación (Suiza)' },
            { t: 'die Kapazität', es: 'el aforo' },
            { t: 'die Veranstaltungstechnik', es: 'la técnica audiovisual' }
          ],
          phrases: [
            { t: 'Der Saal hat eine Kapazität von zweihundert [Personen].', es: 'La sala tiene un aforo de doscientas personas.' },
            { t: 'Bei der Reservation verlangen wir eine Anzahlung von dreissig [Prozent].', es: 'Al reservar pedimos un anticipo del 30 %.' },
            { t: 'Könnten Sie uns den [Sitzplan] bis Freitag schicken?', es: '¿Podrían enviarnos el plano de mesas antes del viernes?' },
            { t: 'Der Caterer kommt zwei Stunden vor [Beginn].', es: 'El catering llega dos horas antes del inicio.' },
            { t: 'Bei einer späten Annullation wird die Anzahlung nicht [zurückerstattet].', es: 'En caso de cancelación tardía, el anticipo no se reembolsa.' },
            { t: 'Für Fragen stehe ich Ihnen gerne zur [Verfügung].', es: 'Quedo a su disposición para cualquier pregunta.' },
            { t: 'Bei [Regen] haben wir einen Plan B.', es: 'En caso de lluvia tenemos un plan B.' }
          ]
        },
        {
          id: 'ch', icon: '🇨🇭', title: 'Schwiizerdütsch: con el equipo', dialect: true,
          note: 'Así hablan tus compañeros en la cocina, el office o la recepción. Fiirabig (fin de la jornada) es una palabra muy querida en Suiza.',
          words: [
            { t: 'd Chefin', es: 'la jefa', hd: 'die Chefin' },
            { t: 'Fiirabig', es: 'el fin de la jornada', hd: 'der Feierabend' },
            { t: 'de Lohn', es: 'el sueldo', hd: 'der Lohn' },
            { t: 'schaffe', es: 'trabajar', hd: 'arbeiten' },
            { t: 'd Schicht', es: 'el turno', hd: 'die Schicht' },
            { t: 'frei ha', es: 'tener libre', hd: 'frei haben' },
            { t: 'es Natel', es: 'un móvil', hd: 'ein Handy' },
            { t: 'poschte', es: 'hacer la compra', hd: 'einkaufen' },
            { t: 'luege', es: 'mirar', hd: 'schauen' },
            { t: 'hüt', es: 'hoy', hd: 'heute' }
          ],
          phrases: [
            { t: 'Ich schaff hüt bis zähni.', es: 'Hoy trabajo hasta las diez.', hd: 'Ich arbeite heute bis zehn.' },
            { t: 'Morn han ich frei.', es: 'Mañana tengo libre.', hd: 'Morgen habe ich frei.' },
            { t: 'Chasch du mini Schicht übernäh?', es: '¿Puedes cubrir mi turno?', hd: 'Kannst du meine Schicht übernehmen?' },
            { t: 'Ich luege schnäll.', es: 'Echo un vistazo rápido.', hd: 'Ich schaue schnell.' },
            { t: 'Mir händ hüt vill Gäscht.', es: 'Hoy tenemos muchos clientes.', hd: 'Wir haben heute viele Gäste.' },
            { t: 'Schöne Fiirabig!', es: '¡Buen fin de jornada!', hd: 'Schönen Feierabend!' }
          ]
        }
      ],
      reading: {
        title: 'E-Mail: Anfrage für eine Hochzeit',
        icon: '💌',
        text: "Betreff: Anfrage Hochzeit am 14. Juni\nSehr geehrte Damen und Herren\nWir möchten am Samstag, 14. Juni, unsere Hochzeit in Ihrem Hotel feiern. Wir erwarten etwa hundertzwanzig [Gäste]. Die Trauung soll um sechzehn Uhr im Garten stattfinden, wenn das Wetter mitspielt. Bei [Regen] würden wir gerne den grossen Saal nutzen.\nFür den Apéro wünschen wir regionale Produkte und Weine aus der Umgebung. Das Nachtessen sollte gegen halb acht beginnen. Mehrere Gäste essen vegetarisch, und zwei Personen vertragen kein [Gluten].\nKönnten Sie uns bitte eine detaillierte [Offerte] sowie Ihre Annullationsbedingungen schicken? Ausserdem möchten wir wissen, ob ein DJ bis zwei Uhr [morgens] spielen darf.\nWir freuen uns auf Ihre Antwort.\nFreundliche Grüsse\nAnna Meier und Marc Dubois",
        questions: [
          { q: '¿Cuántos invitados esperan?', options: ['Unos 120', 'Unos 200', 'Unos 50'], a: 0 },
          { q: '¿A qué hora debería empezar la cena ("halb acht")?', options: ['A las 19:30', 'A las 20:30', 'A las 18:30'], a: 0 },
          { q: '¿Qué pasa si llueve?', options: ['Usarán la gran sala', 'Cancelan la boda', 'Ponen una carpa en el jardín'], a: 0 },
          { q: '¿Qué piden además del presupuesto?', options: ['Las condiciones de cancelación', 'Un plano de mesas', 'Habitaciones gratis'], a: 0 },
          { q: '¿Hasta qué hora querrían música?', options: ['Hasta las 2 de la madrugada', 'Hasta medianoche', 'Hasta las 4 de la madrugada'], a: 0 }
        ]
      }
    }
  ]
};
