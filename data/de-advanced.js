// ALEMÁN SUIZO · niveles B2 y C1 (se añaden a COURSE_DE)
window.COURSE_DE.levels.push(
  {
    id: 'b2', name: 'B2 · Intermedio alto',
    units: [
      {
        id: 'rec', icon: '📅', title: 'Recepción: reservas, overbooking y VIP',
        words: [
          { t: 'die Überbuchung', es: 'el overbooking' },
          { t: 'der No-Show', es: 'el cliente que no se presenta' },
          { t: 'die Kreditkartengarantie', es: 'la garantía con tarjeta' },
          { t: 'der nicht erstattbare Tarif', es: 'la tarifa no reembolsable' },
          { t: 'die Vorautorisierung', es: 'la preautorización' },
          { t: 'der Stammgast', es: 'el cliente habitual' },
          { t: 'das Partnerhotel', es: 'el hotel asociado' },
          { t: 'die Verfügbarkeit', es: 'la disponibilidad' },
          { t: 'der Sonderwunsch', es: 'la petición especial' },
          { t: 'die späte Anreise', es: 'la llegada tardía' }
        ],
        phrases: [
          { t: 'Leider sind wir heute Nacht [ausgebucht].', es: 'Lamentablemente esta noche estamos completos.' },
          { t: 'Wir haben für Sie auf unsere Kosten ein Zimmer im [Partnerhotel] reserviert.', es: 'Le hemos reservado, a nuestro cargo, una habitación en el hotel asociado.' },
          { t: 'Das Taxi und die erste Nacht übernehmen wir [selbstverständlich].', es: 'El taxi y la primera noche corren, por supuesto, de nuestra cuenta.' },
          { t: 'Ihre Reservation ist mit Kreditkarte [garantiert].', es: 'Su reserva está garantizada con tarjeta de crédito.' },
          { t: 'Dieser Tarif ist weder änderbar noch [erstattbar].', es: 'Esta tarifa no es modificable ni reembolsable.' },
          { t: 'Wir nehmen eine Vorautorisierung von zweihundert [Franken] vor.', es: 'Hacemos una preautorización de doscientos francos.' },
          { t: 'Wir haben Ihren Wunsch nach einem [ruhigen] Zimmer notiert.', es: 'Hemos anotado su deseo de una habitación tranquila.' },
          { t: 'Bei später Anreise bitten wir Sie, uns zu [informieren].', es: 'En caso de llegada tardía, le rogamos que nos informe.' }
        ]
      },
      {
        id: 'res', icon: '🍾', title: 'Restaurante: banquetes y servicio del vino',
        words: [
          { t: 'der Chef de Service', es: 'el jefe de sala' },
          { t: 'das Mise en place', es: 'el montaje de mesas (mise en place)' },
          { t: 'dekantieren', es: 'decantar' },
          { t: 'der Korken', es: 'el corcho' },
          { t: 'der Zapfengeschmack', es: 'el sabor a corcho (Suiza)' },
          { t: 'der Jahrgang', es: 'la añada' },
          { t: 'das Gruppenmenü', es: 'el menú de grupo' },
          { t: 'das Anrichten', es: 'el emplatado' },
          { t: 'abräumen', es: 'retirar (los platos)' },
          { t: 'der Weinkühler', es: 'la cubitera' }
        ],
        phrases: [
          { t: 'Möchten Sie den Wein [degustieren]?', es: '¿Desea probar el vino?' },
          { t: 'Ich empfehle, den Wein zu [dekantieren], damit er atmen kann.', es: 'Le recomiendo decantar el vino para que respire.' },
          { t: 'Sie haben recht, der Wein hat [Zapfen]. Ich bringe Ihnen eine neue Flasche.', es: 'Tiene razón, el vino tiene sabor a corcho. Le traigo otra botella.' },
          { t: 'Für Gruppen ab fünfzehn Personen bieten wir ein [einheitliches] Menü an.', es: 'Para grupos a partir de quince personas ofrecemos un menú único.' },
          { t: 'Darf ich [abräumen]?', es: '¿Puedo retirar los platos?' },
          { t: 'Das Mise en place muss um Punkt elf Uhr [fertig] sein.', es: 'El montaje debe estar listo a las once en punto.' },
          { t: 'Dieser Jahrgang ist besonders [gelungen].', es: 'Esta añada es especialmente buena.' }
        ]
      },
      {
        id: 'evt', icon: '🤝', title: 'Eventos: negociación y contratos',
        words: [
          { t: 'der Vertrag', es: 'el contrato' },
          { t: 'die Klausel', es: 'la cláusula' },
          { t: 'der Mindestumsatz', es: 'el consumo mínimo' },
          { t: 'das Gegenangebot', es: 'la contraoferta' },
          { t: 'das Zimmerkontingent', es: 'el cupo de habitaciones' },
          { t: 'die Rooming List', es: 'la lista de habitaciones' },
          { t: 'die Frist', es: 'el plazo' },
          { t: 'die Tagespauschale', es: 'la tarifa diaria por persona' },
          { t: 'der Rabatt', es: 'el descuento' },
          { t: 'unterschreiben', es: 'firmar' }
        ],
        phrases: [
          { t: 'Wir können Ihnen einen [Rabatt] von zehn Prozent gewähren.', es: 'Podemos concederle un descuento del diez por ciento.' },
          { t: 'Die Tagespauschale umfasst den Raum, zwei Kaffeepausen und das [Mittagessen].', es: 'La tarifa diaria incluye la sala, dos pausas café y la comida.' },
          { t: 'Es gilt ein [Mindestumsatz] von fünftausend Franken.', es: 'Se aplica un consumo mínimo de cinco mil francos.' },
          { t: 'Das Zimmerkontingent wird dreissig Tage vor dem Anlass [freigegeben].', es: 'El cupo de habitaciones se libera treinta días antes del evento.' },
          { t: 'Bitte schicken Sie uns die Rooming List vor Ablauf der [Frist].', es: 'Por favor, envíennos la rooming list antes de que venza el plazo.' },
          { t: 'Ich mache Ihnen bis morgen ein [Gegenangebot].', es: 'Le hago una contraoferta antes de mañana.' },
          { t: 'Könnten Sie uns den Vertrag [unterschrieben] zurückschicken?', es: '¿Podrían devolvernos el contrato firmado?' }
        ]
      },
      {
        id: 'ch', icon: '🇨🇭', title: 'Schwiizerdütsch: al teléfono', dialect: true,
        note: 'Muchos clientes suizos llaman y hablan en dialecto. Estas frases te ayudan a entenderlos. El audio es una aproximación con voz suiza.',
        words: [
          { t: 'aalüüte', es: 'llamar por teléfono', hd: 'anrufen' },
          { t: 'abnäh', es: 'coger el teléfono', hd: 'abnehmen' },
          { t: 'uufhänke', es: 'colgar', hd: 'auflegen' },
          { t: 'zrugglüüte', es: 'devolver la llamada', hd: 'zurückrufen' },
          { t: 'öpper', es: 'alguien', hd: 'jemand' },
          { t: 'nüt', es: 'nada', hd: 'nichts' },
          { t: 'gli', es: 'enseguida', hd: 'gleich' },
          { t: 'nachher', es: 'después', hd: 'nachher' }
        ],
        phrases: [
          { t: 'Hotel Bergblick, grüezi, Sie händ mit em Herr Müller z tue.', es: 'Hotel Bergblick, buenos días, le atiende el señor Müller.', hd: 'Hotel Bergblick, guten Tag, Sie sprechen mit Herrn Müller.' },
          { t: 'Ich möcht gärn es Zimmer reserviere.', es: 'Me gustaría reservar una habitación.', hd: 'Ich möchte gern ein Zimmer reservieren.' },
          { t: 'Chönd Sie mi nachher zrugglüüte?', es: '¿Puede devolverme la llamada más tarde?', hd: 'Können Sie mich nachher zurückrufen?' },
          { t: 'Ich verbinde Sie gli.', es: 'Le paso enseguida.', hd: 'Ich verbinde Sie gleich.' },
          { t: 'Leider isch niemer da.', es: 'Lamentablemente no hay nadie.', hd: 'Leider ist niemand da.' },
          { t: 'Ich ha Sie schlächt verstande.', es: 'Le he entendido mal.', hd: 'Ich habe Sie schlecht verstanden.' }
        ]
      }
    ],
    reading: {
      title: 'Eine Online-Bewertung und die Antwort',
      icon: '⭐',
      text: "Bewertung von Martina R. – 2 von 5 Sternen\nDie Aussicht auf den See ist traumhaft, aber unser Aufenthalt war enttäuschend. Bei unserer Ankunft um dreiundzwanzig Uhr hiess es, das Hotel sei [ausgebucht] und wir müssten woanders übernachten. Ausserdem war das Frühstück für die gebotene Qualität zu teuer.\nAntwort der Direktion\nLiebe Frau R., vielen Dank, dass Sie sich die Zeit genommen haben, Ihre [Erfahrung] zu teilen. Wir bedauern die Unannehmlichkeiten durch die Überbuchung sehr. Wie Sie wissen, haben wir Ihre Übernachtung in einem Partnerhotel sowie das [Taxi] übernommen.\nIhre Rückmeldung zum Frühstück haben wir an unseren Küchenchef weitergeleitet. Er arbeitet zurzeit an einem neuen Angebot mit mehr [regionalen] Produkten.\nWir würden uns freuen, Sie wieder bei uns begrüssen zu dürfen, und offerieren Ihnen bei Ihrem nächsten Besuch gerne ein [Upgrade].",
      questions: [
        { q: '¿Qué le gustó a la clienta?', options: ['La vista al lago', 'El desayuno', 'La llegada'], a: 0 },
        { q: '¿Qué problema tuvo al llegar?', options: ['El hotel estaba completo (overbooking)', 'Su habitación estaba sucia', 'No había taxis'], a: 0 },
        { q: '¿Qué pagó el hotel?', options: ['La noche en otro hotel y el taxi', 'Toda la estancia', 'Solo el desayuno'], a: 0 },
        { q: '¿Qué cambio se prepara en el desayuno?', options: ['Más productos regionales', 'Precio más bajo', 'Horario más largo'], a: 0 },
        { q: '¿Qué ofrece el hotel para la próxima visita?', options: ['Una mejora de categoría', 'Una noche gratis', 'Una cena gratis'], a: 0 }
      ]
    }
  },
  {
    id: 'c1', name: 'C1 · Avanzado',
    units: [
      {
        id: 'rec', icon: '🚨', title: 'Recepción: emergencias, seguridad y discreción',
        words: [
          { t: 'die Evakuierung', es: 'la evacuación' },
          { t: 'der Sammelplatz', es: 'el punto de encuentro' },
          { t: 'die Erste Hilfe', es: 'los primeros auxilios' },
          { t: 'der Defibrillator', es: 'el desfibrilador' },
          { t: 'das Fundbüro', es: 'la oficina de objetos perdidos' },
          { t: 'der Datenschutz', es: 'la protección de datos' },
          { t: 'die Diskretion', es: 'la discreción' },
          { t: 'der Zechpreller', es: 'el cliente que se va sin pagar' },
          { t: 'Anzeige erstatten', es: 'poner una denuncia' },
          { t: 'der Nachtportier', es: 'el recepcionista de noche' }
        ],
        phrases: [
          { t: 'Aus [Datenschutzgründen] kann ich Ihnen die Zimmernummer nicht geben.', es: 'Por protección de datos no puedo darle el número de habitación.' },
          { t: 'Bitte verlassen Sie das Gebäude über die Treppe und gehen Sie zum [Sammelplatz].', es: 'Por favor, salgan del edificio por la escalera y vayan al punto de encuentro.' },
          { t: 'Ich rufe sofort die Nummer hundertvierundvierzig [an].', es: 'Llamo inmediatamente al 144 (ambulancias en Suiza).' },
          { t: 'Ein Defibrillator befindet sich neben der [Rezeption].', es: 'Hay un desfibrilador al lado de la recepción.' },
          { t: 'Wir melden den Diebstahl der Polizei, und Sie können [Anzeige] erstatten.', es: 'Comunicamos el robo a la policía y usted puede poner una denuncia.' },
          { t: 'Darf ich Sie daran erinnern, dass das ganze Hotel ein [Nichtraucherhotel] ist?', es: '¿Me permite recordarle que todo el hotel es libre de humo?' },
          { t: 'Ihr Gegenstand wurde gefunden und liegt im [Fundbüro] bereit.', es: 'Su objeto ha aparecido y le espera en objetos perdidos.' },
          { t: 'Ich verstehe Ihren Ärger, aber ich bitte Sie, [sachlich] zu bleiben.', es: 'Entiendo su enfado, pero le ruego que mantenga las formas.' }
        ]
      },
      {
        id: 'res', icon: '👨‍🍳', title: 'Restaurante: alta gastronomía y equipo',
        words: [
          { t: 'die Brigade', es: 'la brigada (equipo de cocina)' },
          { t: 'der Pass', es: 'el pase (entre cocina y sala)' },
          { t: 'der Chef de Rang', es: 'el jefe de rango' },
          { t: 'der Commis', es: 'el ayudante' },
          { t: 'der Gruss aus der Küche', es: 'el aperitivo de cortesía (amuse-bouche)' },
          { t: 'die Friandises', es: 'los petit fours' },
          { t: 'die Gault-Millau-Punkte', es: 'los puntos Gault&Millau' },
          { t: 'abrufen', es: 'pedir/marchar el siguiente plato' },
          { t: 'die Stosszeit', es: 'la hora punta' },
          { t: 'die Nachbesprechung', es: 'la reunión tras el servicio' }
        ],
        phrases: [
          { t: 'Tisch zwölf wartet seit zwanzig Minuten, können wir den Hauptgang [abrufen]?', es: 'La mesa doce espera desde hace veinte minutos, ¿podemos marchar el principal?' },
          { t: 'Der Chef de Rang kümmert sich um die Weine, der Commis räumt [ab].', es: 'El jefe de rango se ocupa de los vinos, el ayudante retira los platos.' },
          { t: 'Als Gruss aus der Küche servieren wir eine Kürbissuppe mit [Gruyère].', es: 'Como aperitivo de la cocina servimos una crema de calabaza con gruyère.' },
          { t: 'Unser Restaurant wurde mit fünfzehn Gault-Millau-[Punkten] ausgezeichnet.', es: 'Nuestro restaurante ha sido distinguido con quince puntos Gault&Millau.' },
          { t: 'Während der Stosszeit muss die Kommunikation [klar] bleiben.', es: 'En la hora punta, la comunicación debe seguir siendo clara.' },
          { t: 'In der Nachbesprechung kann jeder seine [Rückmeldungen] einbringen.', es: 'En la reunión posterior, cada uno puede aportar sus comentarios.' },
          { t: 'Dieses Gericht bringt die Produkte aus der [Region] zur Geltung.', es: 'Este plato pone en valor los productos de la región.' }
        ]
      },
      {
        id: 'evt', icon: '🌍', title: 'Eventos: congresos internacionales y crisis',
        words: [
          { t: 'der Notfallplan', es: 'el plan de contingencia' },
          { t: 'das Simultandolmetschen', es: 'la interpretación simultánea' },
          { t: 'der Referent', es: 'el ponente' },
          { t: 'die Dolmetscherkabine', es: 'la cabina de intérpretes' },
          { t: 'der Countdown', es: 'la cuenta atrás' },
          { t: 'die Nachhaltigkeit', es: 'la sostenibilidad' },
          { t: 'der CO2-Fussabdruck', es: 'la huella de carbono' },
          { t: 'die Verschiebung', es: 'el aplazamiento' },
          { t: 'die Logistik', es: 'la logística' },
          { t: 'der Schlussbericht', es: 'el informe final' }
        ],
        phrases: [
          { t: 'Der Referent hat Verspätung, wir [tauschen] die ersten beiden Sessions.', es: 'El ponente llega tarde: intercambiamos las dos primeras sesiones.' },
          { t: 'Die Dolmetscherkabinen müssen am [Vortag] aufgebaut werden.', es: 'Las cabinas de intérpretes deben montarse la víspera.' },
          { t: 'Unser Notfallplan sieht einen [Ausweichraum] vor.', es: 'Nuestro plan de contingencia prevé una sala alternativa.' },
          { t: 'Um den CO2-Fussabdruck zu senken, setzen wir auf den öffentlichen [Verkehr].', es: 'Para reducir la huella de carbono apostamos por el transporte público.' },
          { t: 'Eine Verschiebung des Anlasses würde [erhebliche] Kosten verursachen.', es: 'Aplazar el evento causaría costes considerables.' },
          { t: 'Den ausführlichen [Schlussbericht] erhalten Sie nächste Woche.', es: 'Recibirá el informe final detallado la semana próxima.' },
          { t: 'Alles muss eine Stunde vor der [Türöffnung] bereit sein.', es: 'Todo debe estar listo una hora antes de la apertura de puertas.' }
        ]
      },
      {
        id: 'ch', icon: '🇨🇭', title: 'Helvetismos: alemán de Suiza vs. Alemania',
        note: 'Palabras del alemán estándar suizo que en Alemania se dicen distinto. Aparecen en cartas, e-mails y reuniones (en Alemania se diría lo que va entre paréntesis).',
        words: [
          { t: 'parkieren', es: 'aparcar (Alemania: parken)' },
          { t: 'das Velo', es: 'la bicicleta (Alemania: Fahrrad)' },
          { t: 'das Trottoir', es: 'la acera (Alemania: Bürgersteig)' },
          { t: 'das Spital', es: 'el hospital (Alemania: Krankenhaus)' },
          { t: 'grillieren', es: 'hacer a la parrilla (Alemania: grillen)' },
          { t: 'allfällig', es: 'eventual (Alemania: eventuell)' },
          { t: 'die Pendenz', es: 'el asunto pendiente' },
          { t: 'das Traktandum', es: 'el punto del orden del día' },
          { t: 'zügeln', es: 'mudarse (Alemania: umziehen)' },
          { t: 'der Znüni', es: 'el tentempié de media mañana' }
        ],
        phrases: [
          { t: 'Sie können direkt vor dem Hotel [parkieren].', es: 'Puede aparcar justo delante del hotel.' },
          { t: 'Wir vermieten Velos für zwanzig Franken pro [Tag].', es: 'Alquilamos bicicletas por veinte francos al día.' },
          { t: 'Das nächste Spital ist zehn Minuten [entfernt].', es: 'El hospital más cercano está a diez minutos.' },
          { t: 'Allfällige Fragen beantworte ich gerne [jederzeit].', es: 'Respondo con gusto a cualquier pregunta eventual en cualquier momento.' },
          { t: 'Das erste Traktandum der Sitzung ist der [Dienstplan].', es: 'El primer punto del orden del día es el cuadrante de turnos.' },
          { t: 'Diese Pendenz erledige ich bis [morgen].', es: 'Resuelvo este asunto pendiente antes de mañana.' }
        ]
      }
    ],
    reading: {
      title: 'Overtourism im Lauterbrunnental',
      icon: '🏔️',
      text: "Das Lauterbrunnental mit seinen zweiundsiebzig Wasserfällen zählt zu den meistfotografierten Orten der Schweiz. Seit einigen Jahren strömen jedoch so viele Tagesgäste ins Tal, dass die Gemeinde von [Overtourism] spricht. An Spitzentagen sind die Parkplätze bereits am Morgen voll, und die Einheimischen klagen über verstopfte Strassen.\nDie Gemeinde hat deshalb verschiedene Massnahmen ergriffen: Wer mit dem Auto anreist, bezahlt eine höhere [Parkgebühr], während Gäste mit dem öffentlichen Verkehr Vergünstigungen erhalten. Zudem wird darüber diskutiert, eine Gebühr für Tagestouristen einzuführen.\nFür die Hotellerie ist die Lage zwiespältig. Einerseits profitieren Hotels und Restaurants von der hohen [Nachfrage]. Andererseits wird es immer schwieriger, Personal zu finden, weil bezahlbarer Wohnraum im Tal knapp ist.\nFachleute sind sich einig, dass die Zukunft im Qualitätstourismus liegt: Gäste sollen länger bleiben, die Region bewusster erleben und die lokale Wirtschaft [nachhaltig] unterstützen. Gut ausgebildete Mitarbeitende, die mehrere Sprachen sprechen und Gäste kompetent beraten, spielen dabei eine [zentrale] Rolle.",
      questions: [
        { q: '¿Por qué habla el municipio de "Overtourism"?', options: ['Llegan demasiados turistas de un día', 'Faltan hoteles', 'Hay pocas cascadas'], a: 0 },
        { q: '¿Qué medida afecta a quien llega en coche?', options: ['Paga más por aparcar', 'No puede entrar al valle', 'Recibe descuentos'], a: 0 },
        { q: '¿Por qué es difícil encontrar personal?', options: ['Falta vivienda asequible en el valle', 'Los sueldos son bajos', 'No hay trenes'], a: 0 },
        { q: '¿Qué tipo de turismo proponen los expertos?', options: ['Turismo de calidad, con estancias más largas', 'Más turistas de un día', 'Turismo solo en invierno'], a: 0 },
        { q: '¿Qué papel tienen los empleados bien formados?', options: ['Un papel central', 'Ninguno', 'Solo en invierno'], a: 0 }
      ]
    }
  }
);
