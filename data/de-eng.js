// ALEMÁN SUIZO · INGENIERÍA (medición de presión, sensores y transmisores)
// Alemán estándar de Suiza (sin ß). "audio: 'de'" hace que use los audios de alemán.
window.COURSE_DE_ENG = {
  id: 'de_eng',
  audio: 'de',
  section: 'eng',
  name: 'Deutsch',
  subtitle: 'Alemán · Ingeniería y medición de presión',
  flag: '🇩🇪',
  lang: 'de-CH',
  fallbackLangs: ['de-DE', 'de'],
  chars: ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü'],
  levels: [
    {
      id: 'a1', name: 'A1 · Principiante',
      units: [
        {
          id: 'team', icon: '👋', title: 'Primer día: equipo y departamentos',
          words: [
            { t: 'der Ingenieur', es: 'el ingeniero' },
            { t: 'die Ingenieurin', es: 'la ingeniera' },
            { t: 'der Kollege', es: 'el compañero' },
            { t: 'die Abteilung', es: 'el departamento' },
            { t: 'die Produktion', es: 'la producción' },
            { t: 'die Entwicklung', es: 'el desarrollo' },
            { t: 'das Büro', es: 'la oficina' },
            { t: 'der Badge', es: 'la tarjeta de acceso (Suiza)' },
            { t: 'die Mittagspause', es: 'la pausa del mediodía' },
            { t: 'der Vorgesetzte', es: 'el superior / el jefe' }
          ],
          phrases: [
            { t: 'Grüezi, ich bin die neue [Ingenieurin].', es: 'Hola, soy la nueva ingeniera.' },
            { t: 'Ich arbeite in der Abteilung [Entwicklung].', es: 'Trabajo en el departamento de desarrollo.' },
            { t: 'Wo ist die [Produktion]?', es: '¿Dónde está la producción?' },
            { t: 'Hier ist Ihr [Badge].', es: 'Aquí tiene su tarjeta de acceso.' },
            { t: 'Mein Vorgesetzter heisst Herr [Keller].', es: 'Mi superior se llama señor Keller.' },
            { t: 'Gehen wir zusammen [Mittag] essen?', es: '¿Vamos a comer juntos?' }
          ]
        },
        {
          id: 'parts', icon: '🔩', title: 'Piezas y herramientas básicas',
          words: [
            { t: 'der Sensor', es: 'el sensor' },
            { t: 'das Kabel', es: 'el cable' },
            { t: 'die Schraube', es: 'el tornillo' },
            { t: 'die Mutter', es: 'la tuerca' },
            { t: 'die Dichtung', es: 'la junta' },
            { t: 'das Gehäuse', es: 'la carcasa' },
            { t: 'das Display', es: 'la pantalla' },
            { t: 'der Schraubenzieher', es: 'el destornillador' },
            { t: 'der Gabelschlüssel', es: 'la llave fija' },
            { t: 'das Gewinde', es: 'la rosca' }
          ],
          phrases: [
            { t: 'Der [Sensor] ist im Gehäuse.', es: 'El sensor está dentro de la carcasa.' },
            { t: 'Ich brauche einen [Schraubenzieher], bitte.', es: 'Necesito un destornillador, por favor.' },
            { t: 'Die [Dichtung] ist nicht dicht.', es: 'La junta no es estanca.' },
            { t: 'Schliess das [Kabel] hier an.', es: 'Conecta el cable aquí.' },
            { t: 'Was für ein [Gewinde] ist das?', es: '¿Qué tipo de rosca es?' },
            { t: 'Zieh die Schraube mit dem [Gabelschlüssel] an.', es: 'Aprieta el tornillo con la llave fija.' }
          ]
        },
        {
          id: 'units', icon: '📏', title: 'Números y unidades de medida',
          note: 'Ojo: en alemán los números se dicen al revés: 25 = fünfundzwanzig ("cinco y veinte"). La presión se mide en bar, Pascal o psi.',
          words: [
            { t: 'der Druck', es: 'la presión' },
            { t: 'das Bar', es: 'el bar' },
            { t: 'das Pascal', es: 'el pascal' },
            { t: 'die Temperatur', es: 'la temperatura' },
            { t: 'das Grad Celsius', es: 'el grado Celsius' },
            { t: 'der Millimeter', es: 'el milímetro' },
            { t: 'das Volt', es: 'el voltio' },
            { t: 'der Wert', es: 'el valor' }
          ],
          phrases: [
            { t: 'Der Druck beträgt zehn [Bar].', es: 'La presión es de diez bares.' },
            { t: 'Die Temperatur liegt bei fünfundzwanzig [Grad].', es: 'La temperatura es de veinticinco grados.' },
            { t: 'Der Durchmesser ist siebzig [Millimeter].', es: 'El diámetro es de setenta milímetros.' },
            { t: 'Welchen [Wert] haben Sie gemessen?', es: '¿Qué valor ha medido?' },
            { t: 'Ein Bar entspricht hunderttausend [Pascal].', es: 'Un bar equivale a cien mil pascales.' },
            { t: 'Die Speisung beträgt vierundzwanzig [Volt].', es: 'La alimentación es de veinticuatro voltios.' }
          ]
        }
      ],
      reading: {
        title: 'Willkommen im Team',
        icon: '👋',
        text: "Grüezi und herzlich willkommen! Ich heisse Sandra und leite die Abteilung Entwicklung. Unsere Firma stellt [Drucksensoren] für die Industrie, die Wasserwirtschaft und die Autobranche her.\nHeute besuchst du die Produktion und das Labor. Dein Büro ist im zweiten [Stock], neben dem Sitzungszimmer.\nDie Mittagspause ist von zwölf bis dreizehn Uhr. Die Kantine findest du im [Erdgeschoss]. Wenn du Fragen hast, frag deinen Kollegen Marco: Er arbeitet schon seit zehn [Jahren] hier.",
        questions: [
          { q: '¿Qué fabrica la empresa?', options: ['Sensores de presión', 'Coches', 'Relojes'], a: 0 },
          { q: '¿Dónde está tu oficina?', options: ['En la segunda planta, junto a la sala de reuniones', 'En la planta baja', 'En el laboratorio'], a: 0 },
          { q: '¿Dónde está la cantina?', options: ['En la planta baja', 'En la segunda planta', 'Fuera de la empresa'], a: 0 },
          { q: '¿Cuánto tiempo lleva Marco en la empresa?', options: ['Diez años', 'Dos años', 'Un año'], a: 0 }
        ]
      }
    },
    {
      id: 'a2', name: 'A2 · Básico',
      units: [
        {
          id: 'press', icon: '🎚️', title: 'Medición de presión: lo básico',
          words: [
            { t: 'der Absolutdruck', es: 'la presión absoluta' },
            { t: 'der Relativdruck', es: 'la presión relativa (manométrica)' },
            { t: 'der Differenzdruck', es: 'la presión diferencial' },
            { t: 'der Messbereich', es: 'el rango de medida' },
            { t: 'der Transmitter', es: 'el transmisor' },
            { t: 'das Manometer', es: 'el manómetro' },
            { t: 'der Anschluss', es: 'la conexión / el racor' },
            { t: 'der Füllstand', es: 'el nivel (de llenado)' },
            { t: 'der Überdruck', es: 'la sobrepresión' },
            { t: 'die Genauigkeit', es: 'la precisión' }
          ],
          phrases: [
            { t: 'Der Messbereich geht von null bis zehn [Bar].', es: 'El rango de medida va de cero a diez bares.' },
            { t: 'Dieser Sensor misst den [Absolutdruck].', es: 'Este sensor mide la presión absoluta.' },
            { t: 'Der Transmitter misst den [Füllstand] im Tank.', es: 'El transmisor mide el nivel del depósito.' },
            { t: 'Die Genauigkeit beträgt null Komma eins [Prozent].', es: 'La precisión es del 0,1 %.' },
            { t: 'Achtung, [Überdruck]!', es: '¡Cuidado, sobrepresión!' },
            { t: 'Das Manometer zeigt drei [Bar] an.', es: 'El manómetro marca tres bares.' }
          ]
        },
        {
          id: 'lab', icon: '🧪', title: 'Taller y laboratorio',
          words: [
            { t: 'der Prüfstand', es: 'el banco de pruebas' },
            { t: 'kalibrieren', es: 'calibrar' },
            { t: 'die Kalibrierung', es: 'la calibración' },
            { t: 'das Leck', es: 'la fuga' },
            { t: 'dicht', es: 'estanco' },
            { t: 'messen', es: 'medir' },
            { t: 'das Ergebnis', es: 'el resultado' },
            { t: 'der Prototyp', es: 'el prototipo' },
            { t: 'löten', es: 'soldar (con estaño)' },
            { t: 'die Schutzbrille', es: 'las gafas de protección' }
          ],
          phrases: [
            { t: 'Wir müssen diesen Sensor [kalibrieren].', es: 'Tenemos que calibrar este sensor.' },
            { t: 'Am Anschluss gibt es ein [Leck].', es: 'Hay una fuga en la conexión.' },
            { t: 'Der Prototyp steht auf dem [Prüfstand].', es: 'El prototipo está en el banco de pruebas.' },
            { t: 'Setz bitte deine [Schutzbrille] auf.', es: 'Ponte las gafas de protección, por favor.' },
            { t: 'Die [Ergebnisse] sind gut.', es: 'Los resultados son buenos.' },
            { t: 'Das Gehäuse ist bis zehn Meter [dicht].', es: 'La carcasa es estanca hasta diez metros.' }
          ]
        },
        {
          id: 'meet', icon: '📅', title: 'Reuniones y correos',
          words: [
            { t: 'die Sitzung', es: 'la reunión (Suiza)' },
            { t: 'die Traktandenliste', es: 'el orden del día (Suiza)' },
            { t: 'der Termin', es: 'la cita / el plazo' },
            { t: 'der Bericht', es: 'el informe' },
            { t: 'der Anhang', es: 'el archivo adjunto' },
            { t: 'verschieben', es: 'aplazar' },
            { t: 'das Protokoll', es: 'el acta' },
            { t: 'die Videokonferenz', es: 'la videoconferencia' }
          ],
          phrases: [
            { t: 'Die [Sitzung] beginnt um neun Uhr.', es: 'La reunión empieza a las nueve.' },
            { t: 'Ich schicke dir den Bericht im [Anhang].', es: 'Te envío el informe como adjunto.' },
            { t: 'Der [Termin] ist am Freitag.', es: 'El plazo es el viernes.' },
            { t: 'Können wir die Sitzung auf morgen [verschieben]?', es: '¿Podemos aplazar la reunión a mañana?' },
            { t: 'Wer schreibt das [Protokoll]?', es: '¿Quién redacta el acta?' },
            { t: 'Ich nehme per [Videokonferenz] teil.', es: 'Participo por videoconferencia.' }
          ]
        }
      ],
      reading: {
        title: 'E-Mail: dringende Kalibrierung',
        icon: '📧',
        text: "Hoi Marco\nDer Kunde aus Basel braucht bis Montag zwanzig Transmitter. Sie sollen den [Relativdruck] von null bis sechzehn Bar messen.\nKannst du sie morgen früh auf dem Prüfstand Nummer zwei [kalibrieren]? Der Prüfstand Nummer eins hat ein kleines [Leck], und der Techniker kommt erst am Donnerstag.\nBitte schick mir die Kalibrierzertifikate bis Freitagmittag im [Anhang].\nLiebe Grüsse\nSandra",
        questions: [
          { q: '¿Cuántos transmisores necesita el cliente?', options: ['Veinte', 'Dieciséis', 'Doce'], a: 0 },
          { q: '¿Qué rango de medida necesitan?', options: ['De 0 a 16 bar', 'De 0 a 10 bar', 'De 0 a 20 bar'], a: 0 },
          { q: '¿Por qué no usar el banco de pruebas 1?', options: ['Tiene una pequeña fuga', 'Está ocupado', 'Es demasiado lento'], a: 0 },
          { q: '¿Qué debe enviar Marco y cuándo?', options: ['Los certificados de calibración antes del viernes a mediodía', 'Los transmisores el lunes', 'Un informe el jueves'], a: 0 }
        ]
      }
    },
    {
      id: 'b1', name: 'B1 · Intermedio',
      units: [
        {
          id: 'piezo', icon: '🔬', title: 'Sensores piezorresistivos',
          words: [
            { t: 'die Membran', es: 'la membrana' },
            { t: 'der Siliziumchip', es: 'el chip de silicio' },
            { t: 'piezoresistiv', es: 'piezorresistivo' },
            { t: 'die Wheatstone-Brücke', es: 'el puente de Wheatstone' },
            { t: 'das Füllöl', es: 'el aceite de llenado' },
            { t: 'das Ausgangssignal', es: 'la señal de salida' },
            { t: 'die Verformung', es: 'la deformación' },
            { t: 'die Temperaturkompensation', es: 'la compensación de temperatura' },
            { t: 'der Edelstahl', es: 'el acero inoxidable' },
            { t: 'die Empfindlichkeit', es: 'la sensibilidad' }
          ],
          phrases: [
            { t: 'Der Druck verformt die [Membran].', es: 'La presión deforma la membrana.' },
            { t: 'Der Siliziumchip ist durch [Füllöl] geschützt.', es: 'El chip de silicio está protegido por aceite de llenado.' },
            { t: 'Die Widerstände bilden eine [Wheatstone-Brücke].', es: 'Las resistencias forman un puente de Wheatstone.' },
            { t: 'Das Ausgangssignal ist proportional zum [Druck].', es: 'La señal de salida es proporcional a la presión.' },
            { t: 'Ohne [Temperaturkompensation] driftet die Messung.', es: 'Sin compensación de temperatura, la medida deriva.' },
            { t: 'Die Membran ist aus [Edelstahl].', es: 'La membrana es de acero inoxidable.' }
          ]
        },
        {
          id: 'qa', icon: '✅', title: 'Calidad y ensayos',
          words: [
            { t: 'die Toleranz', es: 'la tolerancia' },
            { t: 'die Abweichung', es: 'la desviación' },
            { t: 'das Kalibrierzertifikat', es: 'el certificado de calibración' },
            { t: 'in Ordnung', es: 'conforme / correcto' },
            { t: 'fehlerhaft', es: 'defectuoso' },
            { t: 'die Qualitätskontrolle', es: 'el control de calidad' },
            { t: 'die Stichprobe', es: 'la muestra' },
            { t: 'die Ausschussquote', es: 'la tasa de rechazo' },
            { t: 'der Alterungstest', es: 'el ensayo de envejecimiento' },
            { t: 'die Rückverfolgbarkeit', es: 'la trazabilidad' }
          ],
          phrases: [
            { t: 'Die Abweichung liegt ausserhalb der [Toleranz].', es: 'La desviación está fuera de tolerancia.' },
            { t: 'Dieses Teil ist [fehlerhaft].', es: 'Esta pieza es defectuosa.' },
            { t: 'Wir prüfen eine [Stichprobe] aus jedem Los.', es: 'Probamos una muestra de cada lote.' },
            { t: 'Die Ausschussquote ist diesen Monat [gestiegen].', es: 'La tasa de rechazo ha subido este mes.' },
            { t: 'Jeder Sensor wird mit einem [Kalibrierzertifikat] geliefert.', es: 'Cada sensor se entrega con un certificado de calibración.' },
            { t: 'Die [Rückverfolgbarkeit] ist über die Seriennummer gewährleistet.', es: 'La trazabilidad está garantizada por el número de serie.' }
          ]
        },
        {
          id: 'support', icon: '🎧', title: 'Clientes y soporte técnico',
          words: [
            { t: 'das Datenblatt', es: 'la ficha técnica (datasheet)' },
            { t: 'der elektrische Anschluss', es: 'la conexión eléctrica' },
            { t: 'der Stecker', es: 'el conector' },
            { t: 'die Seriennummer', es: 'el número de serie' },
            { t: 'die Störung', es: 'la avería / la incidencia' },
            { t: 'die Bedienungsanleitung', es: 'el manual de instrucciones' },
            { t: 'die Garantie', es: 'la garantía' },
            { t: 'die Rücksendung', es: 'la devolución' }
          ],
          phrases: [
            { t: 'Können Sie mir die [Seriennummer] geben?', es: '¿Me puede dar el número de serie?' },
            { t: 'Das Anschlussschema finden Sie im [Datenblatt].', es: 'El esquema de conexión está en la ficha técnica.' },
            { t: 'Der [Stecker] ist falsch angeschlossen.', es: 'El conector está mal conectado.' },
            { t: 'Das Gerät ist noch unter [Garantie].', es: 'El aparato todavía está en garantía.' },
            { t: 'Bitte schicken Sie uns den Sensor zur Analyse [zurück].', es: 'Por favor, devuélvanos el sensor para analizarlo.' },
            { t: 'Haben Sie die [Bedienungsanleitung] gelesen?', es: '¿Ha leído el manual de instrucciones?' }
          ]
        }
      ],
      reading: {
        title: 'Wie funktioniert ein piezoresistiver Sensor?',
        icon: '🔬',
        text: "Ein piezoresistiver Drucksensor wandelt einen Druck in ein elektrisches Signal um. Im Herzen des Sensors sitzt ein kleiner [Siliziumchip].\nDer Druck wirkt auf eine Membran aus Edelstahl. Zwischen Membran und Chip überträgt ein Füllöl den Druck, ohne dass der Chip direkten [Kontakt] mit dem Medium hat.\nAuf dem Chip bilden vier Widerstände eine Wheatstone-Brücke. Wenn sich die Membran verformt, ändern sich die Widerstandswerte, und die Brücke erzeugt eine kleine [Spannung].\nDieses Signal hängt auch von der Temperatur ab. Deshalb wird jeder Sensor bei mehreren Temperaturen gemessen und anschliessend elektronisch [kompensiert]. Das Ergebnis ist eine präzise und über viele Jahre stabile Messung.",
        questions: [
          { q: '¿Qué hace un sensor piezorresistivo?', options: ['Transforma una presión en una señal eléctrica', 'Mide la temperatura del aire', 'Aumenta la presión'], a: 0 },
          { q: '¿Para qué sirve el aceite de llenado?', options: ['Transmite la presión sin contacto directo con el medio', 'Enfría el chip', 'Lubrica la conexión'], a: 0 },
          { q: '¿Qué ocurre cuando la membrana se deforma?', options: ['Cambian las resistencias y el puente produce una tensión', 'El chip se rompe', 'El aceite sale'], a: 0 },
          { q: '¿Por qué se mide cada sensor a varias temperaturas?', options: ['Para compensar el efecto de la temperatura', 'Para comprobar el color', 'Para limpiarlo'], a: 0 }
        ]
      }
    },
    {
      id: 'b2', name: 'B2 · Intermedio alto',
      units: [
        {
          id: 'elec', icon: '⚡', title: 'Electrónica e interfaces',
          words: [
            { t: 'der Analogausgang', es: 'la salida analógica' },
            { t: 'die digitale Schnittstelle', es: 'la interfaz digital' },
            { t: 'die Stromschleife', es: 'el lazo de corriente' },
            { t: 'die Speisung', es: 'la alimentación (Suiza)' },
            { t: 'die Auflösung', es: 'la resolución' },
            { t: 'die Ansprechzeit', es: 'el tiempo de respuesta' },
            { t: 'der Mikrocontroller', es: 'el microcontrolador' },
            { t: 'die Firmware', es: 'el firmware' },
            { t: 'der Datenlogger', es: 'el registrador de datos' },
            { t: 'der Stromverbrauch', es: 'el consumo eléctrico' }
          ],
          phrases: [
            { t: 'Der Transmitter hat einen Ausgang von vier bis zwanzig [Milliampere].', es: 'El transmisor tiene una salida de 4 a 20 miliamperios.' },
            { t: 'Die digitale Schnittstelle nutzt das Protokoll [Modbus].', es: 'La interfaz digital usa el protocolo Modbus.' },
            { t: 'Die Firmware muss [aktualisiert] werden.', es: 'Hay que actualizar el firmware.' },
            { t: 'Die Ansprechzeit liegt unter einer [Millisekunde].', es: 'El tiempo de respuesta es inferior a un milisegundo.' },
            { t: 'Der Datenlogger läuft zehn Jahre mit einer [Batterie].', es: 'El registrador funciona diez años con una pila.' },
            { t: 'Wir müssen den [Stromverbrauch] senken.', es: 'Tenemos que reducir el consumo eléctrico.' }
          ]
        },
        {
          id: 'prod', icon: '🏭', title: 'Producción y procesos',
          words: [
            { t: 'der Reinraum', es: 'la sala blanca' },
            { t: 'das Laserschweissen', es: 'la soldadura láser' },
            { t: 'das Los', es: 'el lote' },
            { t: 'die Taktzeit', es: 'el tiempo de ciclo' },
            { t: 'der Engpass', es: 'el cuello de botella' },
            { t: 'der Arbeitsplan', es: 'la hoja de ruta de fabricación' },
            { t: 'die Automatisierung', es: 'la automatización' },
            { t: 'die vorbeugende Wartung', es: 'el mantenimiento preventivo' },
            { t: 'die Lieferfrist', es: 'el plazo de entrega' },
            { t: 'das Lager', es: 'el almacén / stock' }
          ],
          phrases: [
            { t: 'Die Chips werden im [Reinraum] montiert.', es: 'Los chips se montan en sala blanca.' },
            { t: 'Die Membran wird durch [Laserschweissen] befestigt.', es: 'La membrana se fija mediante soldadura láser.' },
            { t: 'Der Kalibrierprüfstand ist unser [Engpass].', es: 'El banco de calibración es nuestro cuello de botella.' },
            { t: 'Wir müssen die [Taktzeit] verkürzen.', es: 'Tenemos que reducir el tiempo de ciclo.' },
            { t: 'Die Lieferfrist beträgt vier [Wochen].', es: 'El plazo de entrega es de cuatro semanas.' },
            { t: 'Die vorbeugende [Wartung] ist am Samstag geplant.', es: 'El mantenimiento preventivo está previsto el sábado.' }
          ]
        },
        {
          id: 'proj', icon: '📊', title: 'Proyectos y gestión',
          words: [
            { t: 'das Pflichtenheft', es: 'el pliego de condiciones' },
            { t: 'die Anforderung', es: 'el requisito' },
            { t: 'der Meilenstein', es: 'el hito' },
            { t: 'die Projektleiterin', es: 'la jefa de proyecto' },
            { t: 'die Risikoanalyse', es: 'el análisis de riesgos' },
            { t: 'das Budget', es: 'el presupuesto' },
            { t: 'die Verzögerung', es: 'el retraso' },
            { t: 'die Validierung', es: 'la validación' }
          ],
          phrases: [
            { t: 'Das [Pflichtenheft] legt alle Anforderungen des Kunden fest.', es: 'El pliego de condiciones fija todos los requisitos del cliente.' },
            { t: 'Wir haben den ersten [Meilenstein] erreicht.', es: 'Hemos alcanzado el primer hito.' },
            { t: 'Das Projekt hat zwei Wochen [Verzögerung].', es: 'El proyecto lleva dos semanas de retraso.' },
            { t: 'Wir müssen eine [Risikoanalyse] durchführen.', es: 'Tenemos que hacer un análisis de riesgos.' },
            { t: 'Die [Validierung] des Prototyps ist im März geplant.', es: 'La validación del prototipo está prevista en marzo.' },
            { t: 'Wir bleiben im [Budget].', es: 'Nos mantenemos dentro del presupuesto.' }
          ]
        }
      ],
      reading: {
        title: 'Kundenreklamation: Signaldrift',
        icon: '📉',
        text: "Nachricht des Kunden\nWir haben vierzig Transmitter in unserem Trinkwassernetz installiert. Nach sechs Monaten zeigen drei Geräte einen um etwa zwei [Prozent] zu hohen Druck an. Können Sie uns helfen?\nAntwort des technischen Supports\nVielen Dank für Ihre Nachricht. Wir haben die Seriennummern geprüft: Die drei Sensoren stammen aus demselben [Los]. Eine Drift in dieser Grössenordnung ist nicht normal.\nWir schlagen vor, dass Sie uns die drei Geräte zurückschicken. Unser Labor prüft die Dichtheit und führt eine vollständige [Kalibrierung] durch. In der Zwischenzeit senden wir Ihnen kostenlos drei Ersatzgeräte.\nUnseren Analysebericht erhalten Sie innerhalb von zehn [Arbeitstagen].",
        questions: [
          { q: '¿Cuál es el problema del cliente?', options: ['Tres transmisores marcan una presión un 2 % demasiado alta', 'Los transmisores no se encienden', 'Faltan transmisores'], a: 0 },
          { q: '¿Qué descubre el soporte con los números de serie?', options: ['Los tres sensores son del mismo lote', 'Son modelos falsificados', 'Están fuera de garantía'], a: 0 },
          { q: '¿Qué hará el laboratorio?', options: ['Comprobar la estanqueidad y recalibrar', 'Tirar los sensores', 'Cambiar el cable'], a: 0 },
          { q: '¿Qué recibe el cliente mientras tanto?', options: ['Tres aparatos de sustitución gratis', 'Un descuento', 'Nada'], a: 0 }
        ]
      }
    },
    {
      id: 'c1', name: 'C1 · Avanzado',
      units: [
        {
          id: 'norms', icon: '📜', title: 'Normas y certificaciones',
          words: [
            { t: 'der Explosionsschutz', es: 'la protección contra explosiones' },
            { t: 'die explosionsgefährdete Atmosphäre', es: 'la atmósfera explosiva' },
            { t: 'die Eigensicherheit', es: 'la seguridad intrínseca' },
            { t: 'die Schutzart', es: 'el grado de protección (IP)' },
            { t: 'die elektromagnetische Verträglichkeit', es: 'la compatibilidad electromagnética' },
            { t: 'die CE-Kennzeichnung', es: 'el marcado CE' },
            { t: 'die Konformitätserklärung', es: 'la declaración de conformidad' },
            { t: 'die benannte Stelle', es: 'el organismo notificado' },
            { t: 'das Audit', es: 'la auditoría' },
            { t: 'die Norm', es: 'la norma' }
          ],
          phrases: [
            { t: 'Dieser Transmitter ist für explosionsgefährdete Bereiche [zertifiziert].', es: 'Este transmisor está certificado para zonas con riesgo de explosión.' },
            { t: 'Das Gehäuse erreicht die Schutzart IP [achtundsechzig].', es: 'La carcasa alcanza el grado de protección IP68.' },
            { t: 'Die Prüfungen zur elektromagnetischen [Verträglichkeit] wurden bestanden.', es: 'Se han superado los ensayos de compatibilidad electromagnética.' },
            { t: 'Das ISO-Audit findet im [November] statt.', es: 'La auditoría ISO tendrá lugar en noviembre.' },
            { t: 'Jeder Lieferung muss die [Konformitätserklärung] beiliegen.', es: 'Cada entrega debe ir acompañada de la declaración de conformidad.' },
            { t: 'Die Schaltung ist [eigensicher] ausgelegt.', es: 'El circuito está diseñado con seguridad intrínseca.' }
          ]
        },
        {
          id: 'rd', icon: '💡', title: 'I+D: rendimiento y caracterización',
          words: [
            { t: 'die Langzeitstabilität', es: 'la estabilidad a largo plazo' },
            { t: 'die Hysterese', es: 'la histéresis' },
            { t: 'die Nichtlinearität', es: 'la no linealidad' },
            { t: 'die Wiederholbarkeit', es: 'la repetibilidad' },
            { t: 'das Gesamtfehlerband', es: 'la banda de error total' },
            { t: 'die Simulation', es: 'la simulación' },
            { t: 'das Patent', es: 'la patente' },
            { t: 'die Zuverlässigkeit', es: 'la fiabilidad' },
            { t: 'charakterisieren', es: 'caracterizar' },
            { t: 'der Zielkonflikt', es: 'el compromiso (trade-off)' }
          ],
          phrases: [
            { t: 'Die Langzeitdrift liegt unter null Komma eins Prozent pro [Jahr].', es: 'La deriva a largo plazo es inferior al 0,1 % anual.' },
            { t: 'Wir müssen die Hysterese zwischen minus zwanzig und achtzig Grad [charakterisieren].', es: 'Debemos caracterizar la histéresis entre −20 y 80 grados.' },
            { t: 'Die Finite-Elemente-Simulation bestätigt unsere [Annahmen].', es: 'La simulación por elementos finitos confirma nuestras hipótesis.' },
            { t: 'Es ist ein Zielkonflikt zwischen Genauigkeit und [Kosten].', es: 'Es un compromiso entre precisión y coste.' },
            { t: 'Wir melden für dieses Verfahren ein [Patent] an.', es: 'Vamos a registrar una patente para este procedimiento.' },
            { t: 'Die [Wiederholbarkeit] der Messungen ist ausgezeichnet.', es: 'La repetibilidad de las medidas es excelente.' }
          ]
        },
        {
          id: 'present', icon: '🎤', title: 'Presentaciones y negociación técnica',
          words: [
            { t: 'die Präsentation', es: 'la presentación' },
            { t: 'das Argument', es: 'el argumento' },
            { t: 'der Mehrwert', es: 'el valor añadido' },
            { t: 'das Jahresvolumen', es: 'el volumen anual' },
            { t: 'der Stückpreis', es: 'el precio unitario' },
            { t: 'die kundenspezifische Lösung', es: 'la solución a medida' },
            { t: 'die Partnerschaft', es: 'la colaboración / asociación' },
            { t: 'zusammenfassend', es: 'en resumen' }
          ],
          phrases: [
            { t: 'Gerne stelle ich Ihnen unsere neue [Produktreihe] vor.', es: 'Con gusto les presento nuestra nueva gama de productos.' },
            { t: 'Unser grösster Vorteil ist die [Langzeitstabilität].', es: 'Nuestra mayor ventaja es la estabilidad a largo plazo.' },
            { t: 'Bei einem Jahresvolumen von fünftausend Stück sinkt der [Stückpreis].', es: 'Con un volumen anual de cinco mil piezas, baja el precio unitario.' },
            { t: 'Wir können den Sensor an Ihre [Anforderungen] anpassen.', es: 'Podemos adaptar el sensor a sus requisitos.' },
            { t: 'Wenn ich Sie richtig verstehe, hat die [Zuverlässigkeit] Priorität.', es: 'Si le he entendido bien, la fiabilidad es la prioridad.' },
            { t: '[Zusammenfassend] senkt unsere Lösung Ihre Wartungskosten.', es: 'En resumen, nuestra solución reduce sus costes de mantenimiento.' }
          ]
        }
      ],
      reading: {
        title: 'Grundwasser überwachen',
        icon: '💧',
        text: "Mit dem Klimawandel werden Trockenperioden in der Schweiz häufiger. Um die Wasserressourcen zu bewirtschaften, müssen die Behörden den Stand des [Grundwassers] laufend kennen.\nDazu werden in Beobachtungsbrunnen autonome Pegelsonden installiert. Diese Sonden messen den hydrostatischen Druck und die Temperatur und speichern die Daten dank einer langlebigen Batterie über mehrere [Jahre].\nDer gemessene Druck hängt auch vom Luftdruck ab. Man verwendet deshalb entweder eine Relativdrucksonde mit Kapillare, oder man [kompensiert] die Messung mit einem Barometer an der Oberfläche.\nHeute übertragen viele Sonden ihre Daten über das Mobilfunknetz. So erhalten Hydrologinnen und Hydrologen sofort eine Warnung, wenn der Pegel unter einen [kritischen] Wert sinkt, und können Einschränkungen beim Wasserverbrauch frühzeitig planen.",
        questions: [
          { q: '¿Por qué es importante vigilar las aguas subterráneas?', options: ['Las sequías son cada vez más frecuentes', 'Hay demasiada agua', 'Por el turismo'], a: 0 },
          { q: '¿Qué miden las sondas de nivel?', options: ['La presión hidrostática y la temperatura', 'Solo la temperatura del aire', 'La velocidad del agua'], a: 0 },
          { q: '¿Cómo se corrige el efecto de la presión atmosférica?', options: ['Con un capilar (presión relativa) o un barómetro en superficie', 'Calibrando cada día', 'No hace falta corregirlo'], a: 0 },
          { q: '¿Qué ventaja tiene la transmisión por red móvil?', options: ['Alertas inmediatas si el nivel baja de un valor crítico', 'Las pilas duran más', 'Es más barata que un cable'], a: 0 }
        ]
      }
    }
  ]
};
