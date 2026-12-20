// FRANCÉS · INGENIERÍA (medición de presión, sensores y transmisores)
// Mismo formato que fr.js. "audio: 'fr'" hace que use los audios de francés.
window.COURSE_FR_ENG = {
  id: 'fr_eng',
  audio: 'fr',
  section: 'eng',
  name: 'Français',
  subtitle: 'Francés · Ingeniería y medición de presión',
  flag: '🇫🇷',
  lang: 'fr-CH',
  fallbackLangs: ['fr-FR', 'fr'],
  chars: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'û', 'ù', 'î', 'ï', 'ë', 'œ'],
  levels: [
    {
      id: 'a1', name: 'A1 · Principiante',
      units: [
        {
          id: 'team', icon: '👋', title: 'Primer día: equipo y departamentos',
          words: [
            { t: "l'ingénieur", es: 'el ingeniero' },
            { t: "l'ingénieure", es: 'la ingeniera' },
            { t: 'le collègue', es: 'el compañero' },
            { t: 'le département', es: 'el departamento' },
            { t: 'la production', es: 'la producción' },
            { t: 'le développement', es: 'el desarrollo' },
            { t: 'le bureau', es: 'la oficina' },
            { t: 'le badge', es: 'la tarjeta de acceso' },
            { t: 'la pause de midi', es: 'la pausa del mediodía' },
            { t: 'le responsable', es: 'el responsable / el jefe' }
          ],
          phrases: [
            { t: 'Bonjour, je suis la nouvelle [ingénieure].', es: 'Hola, soy la nueva ingeniera.' },
            { t: 'Je travaille au département [développement].', es: 'Trabajo en el departamento de desarrollo.' },
            { t: 'Où se trouve la [production] ?', es: '¿Dónde está la producción?' },
            { t: 'Voici votre [badge] d\'accès.', es: 'Aquí tiene su tarjeta de acceso.' },
            { t: 'Mon responsable s\'appelle Monsieur [Keller].', es: 'Mi responsable se llama señor Keller.' },
            { t: 'On mange ensemble à [midi] ?', es: '¿Comemos juntos a mediodía?' }
          ]
        },
        {
          id: 'parts', icon: '🔩', title: 'Piezas y herramientas básicas',
          words: [
            { t: 'le capteur', es: 'el sensor' },
            { t: 'le câble', es: 'el cable' },
            { t: 'la vis', es: 'el tornillo' },
            { t: "l'écrou", es: 'la tuerca' },
            { t: 'le joint', es: 'la junta' },
            { t: 'le boîtier', es: 'la carcasa' },
            { t: "l'écran", es: 'la pantalla' },
            { t: 'le tournevis', es: 'el destornillador' },
            { t: 'la clé plate', es: 'la llave fija' },
            { t: 'le filetage', es: 'la rosca' }
          ],
          phrases: [
            { t: 'Le [capteur] est dans le boîtier.', es: 'El sensor está dentro de la carcasa.' },
            { t: 'Il me faut un [tournevis], s\'il te plaît.', es: 'Necesito un destornillador, por favor.' },
            { t: 'Le [joint] n\'est pas étanche.', es: 'La junta no es estanca.' },
            { t: 'Branche le [câble] ici.', es: 'Conecta el cable aquí.' },
            { t: 'Quel est le type de [filetage] ?', es: '¿Qué tipo de rosca es?' },
            { t: 'Serre la vis avec la clé [plate].', es: 'Aprieta el tornillo con la llave fija.' }
          ]
        },
        {
          id: 'units', icon: '📏', title: 'Números y unidades de medida',
          note: 'En Suiza romanda: septante (70), huitante (80) y nonante (90). La presión se mide en bar, pascal o psi.',
          words: [
            { t: 'la pression', es: 'la presión' },
            { t: 'le bar', es: 'el bar' },
            { t: 'le pascal', es: 'el pascal' },
            { t: 'la température', es: 'la temperatura' },
            { t: 'le degré Celsius', es: 'el grado Celsius' },
            { t: 'le millimètre', es: 'el milímetro' },
            { t: 'le volt', es: 'el voltio' },
            { t: 'la valeur', es: 'el valor' }
          ],
          phrases: [
            { t: 'La pression est de dix [bars].', es: 'La presión es de diez bares.' },
            { t: 'La température est de vingt-cinq [degrés].', es: 'La temperatura es de veinticinco grados.' },
            { t: 'Le diamètre est de [septante] millimètres.', es: 'El diámetro es de setenta milímetros.' },
            { t: 'Quelle est la [valeur] mesurée ?', es: '¿Cuál es el valor medido?' },
            { t: 'Un bar correspond à cent mille [pascals].', es: 'Un bar equivale a cien mil pascales.' },
            { t: 'L\'alimentation est de vingt-quatre [volts].', es: 'La alimentación es de veinticuatro voltios.' }
          ]
        }
      ],
      reading: {
        title: 'Bienvenue dans l\'équipe',
        icon: '👋',
        text: "Bonjour et bienvenue ! Je m'appelle Nathalie et je suis responsable du département développement. Notre entreprise fabrique des capteurs de [pression] pour l'industrie, l'eau et l'automobile.\nAujourd'hui, tu vas visiter la production et le laboratoire. Ton bureau est au deuxième [étage], à côté de la salle de réunion.\nLa pause de midi est de midi à treize heures. La cantine se trouve au [rez-de-chaussée]. Si tu as une question, demande à ton collègue Marco : il travaille ici depuis dix [ans].",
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
            { t: 'la pression absolue', es: 'la presión absoluta' },
            { t: 'la pression relative', es: 'la presión relativa (manométrica)' },
            { t: 'la pression différentielle', es: 'la presión diferencial' },
            { t: 'la plage de mesure', es: 'el rango de medida' },
            { t: 'le transmetteur', es: 'el transmisor' },
            { t: 'le manomètre', es: 'el manómetro' },
            { t: 'le raccord', es: 'el racor / la conexión' },
            { t: 'le niveau', es: 'el nivel' },
            { t: 'la surpression', es: 'la sobrepresión' },
            { t: 'la précision', es: 'la precisión' }
          ],
          phrases: [
            { t: 'La plage de mesure va de zéro à dix [bars].', es: 'El rango de medida va de cero a diez bares.' },
            { t: 'Ce capteur mesure la pression [absolue].', es: 'Este sensor mide la presión absoluta.' },
            { t: 'Le transmetteur mesure le [niveau] d\'eau.', es: 'El transmisor mide el nivel del agua.' },
            { t: 'La précision est de zéro virgule un [pour cent].', es: 'La precisión es del cero coma uno por ciento.' },
            { t: 'Attention à la [surpression] !', es: '¡Cuidado con la sobrepresión!' },
            { t: 'Le manomètre affiche trois [bars].', es: 'El manómetro marca tres bares.' }
          ]
        },
        {
          id: 'lab', icon: '🧪', title: 'Taller y laboratorio',
          words: [
            { t: 'le banc d\'essai', es: 'el banco de pruebas' },
            { t: 'étalonner', es: 'calibrar' },
            { t: "l'étalonnage", es: 'la calibración' },
            { t: 'la fuite', es: 'la fuga' },
            { t: 'étanche', es: 'estanco' },
            { t: 'mesurer', es: 'medir' },
            { t: 'le résultat', es: 'el resultado' },
            { t: 'le prototype', es: 'el prototipo' },
            { t: 'souder', es: 'soldar' },
            { t: 'les lunettes de protection', es: 'las gafas de protección' }
          ],
          phrases: [
            { t: 'Il faut [étalonner] ce capteur.', es: 'Hay que calibrar este sensor.' },
            { t: 'Il y a une [fuite] au niveau du raccord.', es: 'Hay una fuga en el racor.' },
            { t: 'Le prototype est sur le banc d\'[essai].', es: 'El prototipo está en el banco de pruebas.' },
            { t: 'Mets tes lunettes de [protection].', es: 'Ponte las gafas de protección.' },
            { t: 'Les [résultats] sont bons.', es: 'Los resultados son buenos.' },
            { t: 'Le boîtier est [étanche] jusqu\'à dix mètres.', es: 'La carcasa es estanca hasta diez metros.' }
          ]
        },
        {
          id: 'meet', icon: '📅', title: 'Reuniones y correos',
          words: [
            { t: 'la réunion', es: 'la reunión' },
            { t: "l'ordre du jour", es: 'el orden del día' },
            { t: 'le délai', es: 'el plazo' },
            { t: 'le rapport', es: 'el informe' },
            { t: 'la pièce jointe', es: 'el archivo adjunto' },
            { t: 'reporter', es: 'aplazar' },
            { t: 'le procès-verbal', es: 'el acta' },
            { t: 'la visioconférence', es: 'la videoconferencia' }
          ],
          phrases: [
            { t: 'La [réunion] commence à neuf heures.', es: 'La reunión empieza a las nueve.' },
            { t: 'Je t\'envoie le rapport en pièce [jointe].', es: 'Te envío el informe como adjunto.' },
            { t: 'Le [délai] est vendredi.', es: 'El plazo es el viernes.' },
            { t: 'Peut-on [reporter] la réunion à demain ?', es: '¿Podemos aplazar la reunión a mañana?' },
            { t: 'Qui rédige le procès-[verbal] ?', es: '¿Quién redacta el acta?' },
            { t: 'Je participe en [visioconférence].', es: 'Participo por videoconferencia.' }
          ]
        }
      ],
      reading: {
        title: 'E-mail: étalonnage urgent',
        icon: '📧',
        text: "Salut Marco,\nLe client de Bâle a besoin de vingt transmetteurs pour lundi. Ils doivent mesurer la pression [relative] de zéro à seize bars.\nPeux-tu les [étalonner] demain matin sur le banc d'essai numéro deux ? Le banc numéro un a une petite [fuite] et le technicien vient seulement jeudi.\nMerci de m'envoyer les certificats d'étalonnage en pièce [jointe] avant vendredi midi.\nBonne journée,\nNathalie",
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
            { t: 'la membrane', es: 'la membrana' },
            { t: 'la puce en silicium', es: 'el chip de silicio' },
            { t: 'piézorésistif', es: 'piezorresistivo' },
            { t: 'le pont de Wheatstone', es: 'el puente de Wheatstone' },
            { t: "l'huile de remplissage", es: 'el aceite de llenado' },
            { t: 'le signal de sortie', es: 'la señal de salida' },
            { t: 'la déformation', es: 'la deformación' },
            { t: 'la compensation en température', es: 'la compensación de temperatura' },
            { t: "l'acier inoxydable", es: 'el acero inoxidable' },
            { t: 'la sensibilité', es: 'la sensibilidad' }
          ],
          phrases: [
            { t: 'La pression déforme la [membrane].', es: 'La presión deforma la membrana.' },
            { t: 'La puce en silicium est protégée par de l\'huile de [remplissage].', es: 'El chip de silicio está protegido por aceite de llenado.' },
            { t: 'Les résistances forment un pont de [Wheatstone].', es: 'Las resistencias forman un puente de Wheatstone.' },
            { t: 'Le signal de sortie est proportionnel à la [pression].', es: 'La señal de salida es proporcional a la presión.' },
            { t: 'Sans compensation en [température], la mesure dérive.', es: 'Sin compensación de temperatura, la medida deriva.' },
            { t: 'La membrane est en acier [inoxydable].', es: 'La membrana es de acero inoxidable.' }
          ]
        },
        {
          id: 'qa', icon: '✅', title: 'Calidad y ensayos',
          words: [
            { t: 'la tolérance', es: 'la tolerancia' },
            { t: "l'écart", es: 'la desviación' },
            { t: 'le certificat d\'étalonnage', es: 'el certificado de calibración' },
            { t: 'conforme', es: 'conforme' },
            { t: 'non conforme', es: 'no conforme' },
            { t: 'le contrôle qualité', es: 'el control de calidad' },
            { t: "l'échantillon", es: 'la muestra' },
            { t: 'le taux de rebut', es: 'la tasa de rechazo' },
            { t: "l'essai de vieillissement", es: 'el ensayo de envejecimiento' },
            { t: 'la traçabilité', es: 'la trazabilidad' }
          ],
          phrases: [
            { t: 'L\'écart est hors [tolérance].', es: 'La desviación está fuera de tolerancia.' },
            { t: 'Cette pièce n\'est pas [conforme].', es: 'Esta pieza no es conforme.' },
            { t: 'Nous testons un [échantillon] de chaque lot.', es: 'Probamos una muestra de cada lote.' },
            { t: 'Le taux de rebut a [augmenté] ce mois-ci.', es: 'La tasa de rechazo ha aumentado este mes.' },
            { t: 'Chaque capteur est livré avec un certificat d\'[étalonnage].', es: 'Cada sensor se entrega con un certificado de calibración.' },
            { t: 'La [traçabilité] est garantie par le numéro de série.', es: 'La trazabilidad está garantizada por el número de serie.' }
          ]
        },
        {
          id: 'support', icon: '🎧', title: 'Clientes y soporte técnico',
          words: [
            { t: 'la fiche technique', es: 'la ficha técnica (datasheet)' },
            { t: 'le raccordement électrique', es: 'la conexión eléctrica' },
            { t: 'le connecteur', es: 'el conector' },
            { t: 'le numéro de série', es: 'el número de serie' },
            { t: 'la panne', es: 'la avería' },
            { t: 'le mode d\'emploi', es: 'el manual de instrucciones' },
            { t: 'la garantie', es: 'la garantía' },
            { t: 'le renvoi', es: 'la devolución' }
          ],
          phrases: [
            { t: 'Pouvez-vous me donner le numéro de [série] ?', es: '¿Me puede dar el número de serie?' },
            { t: 'Vous trouverez le schéma dans la fiche [technique].', es: 'Encontrará el esquema en la ficha técnica.' },
            { t: 'Le [connecteur] est mal branché.', es: 'El conector está mal conectado.' },
            { t: 'L\'appareil est encore sous [garantie].', es: 'El aparato todavía está en garantía.' },
            { t: 'Merci de nous [renvoyer] le capteur pour analyse.', es: 'Por favor, devuélvanos el sensor para analizarlo.' },
            { t: 'Avez-vous lu le mode d\'[emploi] ?', es: '¿Ha leído el manual de instrucciones?' }
          ]
        }
      ],
      reading: {
        title: 'Comment fonctionne un capteur piézorésistif ?',
        icon: '🔬',
        text: "Un capteur de pression piézorésistif transforme une pression en signal électrique. Au cœur du capteur se trouve une petite puce en [silicium].\nLa pression agit sur une membrane en acier inoxydable. Entre la membrane et la puce, une huile de remplissage transmet la pression sans [contact] direct avec le fluide.\nSur la puce, quatre résistances forment un pont de Wheatstone. Quand la membrane se déforme, la valeur des résistances change et le pont produit une petite [tension].\nCe signal dépend aussi de la température. C'est pourquoi chaque capteur est mesuré à plusieurs températures puis [compensé] électroniquement. Le résultat : une mesure précise et stable pendant de nombreuses années.",
        questions: [
          { q: '¿Qué hace un sensor piezorresistivo?', options: ['Transforma una presión en una señal eléctrica', 'Mide la temperatura del aire', 'Aumenta la presión'], a: 0 },
          { q: '¿Para qué sirve el aceite de llenado?', options: ['Transmite la presión sin contacto directo con el fluido', 'Enfría el chip', 'Lubrica el racor'], a: 0 },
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
            { t: 'la sortie analogique', es: 'la salida analógica' },
            { t: "l'interface numérique", es: 'la interfaz digital' },
            { t: 'la boucle de courant', es: 'el lazo de corriente' },
            { t: "l'alimentation", es: 'la alimentación' },
            { t: 'la résolution', es: 'la resolución' },
            { t: 'le temps de réponse', es: 'el tiempo de respuesta' },
            { t: 'le microcontrôleur', es: 'el microcontrolador' },
            { t: 'le firmware', es: 'el firmware' },
            { t: "l'enregistreur de données", es: 'el registrador de datos (data logger)' },
            { t: 'la consommation', es: 'el consumo' }
          ],
          phrases: [
            { t: 'Le transmetteur dispose d\'une sortie quatre à vingt [milliampères].', es: 'El transmisor tiene una salida de 4 a 20 miliamperios.' },
            { t: 'L\'interface numérique utilise le protocole [Modbus].', es: 'La interfaz digital usa el protocolo Modbus.' },
            { t: 'Le firmware doit être mis à [jour].', es: 'Hay que actualizar el firmware.' },
            { t: 'Le temps de réponse est inférieur à une [milliseconde].', es: 'El tiempo de respuesta es inferior a un milisegundo.' },
            { t: 'L\'enregistreur fonctionne dix ans sur [pile].', es: 'El registrador funciona diez años con pila.' },
            { t: 'Il faut réduire la [consommation] électrique.', es: 'Hay que reducir el consumo eléctrico.' }
          ]
        },
        {
          id: 'prod', icon: '🏭', title: 'Producción y procesos',
          words: [
            { t: 'la salle blanche', es: 'la sala blanca' },
            { t: 'le soudage laser', es: 'la soldadura láser' },
            { t: 'le lot', es: 'el lote' },
            { t: 'la cadence', es: 'el ritmo de producción' },
            { t: 'le goulot d\'étranglement', es: 'el cuello de botella' },
            { t: 'la gamme de fabrication', es: 'la hoja de ruta de fabricación' },
            { t: "l'automatisation", es: 'la automatización' },
            { t: 'la maintenance préventive', es: 'el mantenimiento preventivo' },
            { t: 'le délai de livraison', es: 'el plazo de entrega' },
            { t: 'le stock', es: 'el stock / inventario' }
          ],
          phrases: [
            { t: 'Les puces sont montées en salle [blanche].', es: 'Los chips se montan en sala blanca.' },
            { t: 'La membrane est fixée par soudage [laser].', es: 'La membrana se fija mediante soldadura láser.' },
            { t: 'Le banc d\'étalonnage est notre goulot d\'[étranglement].', es: 'El banco de calibración es nuestro cuello de botella.' },
            { t: 'Nous devons augmenter la [cadence] de production.', es: 'Tenemos que aumentar el ritmo de producción.' },
            { t: 'Le délai de livraison est de quatre [semaines].', es: 'El plazo de entrega es de cuatro semanas.' },
            { t: 'La maintenance [préventive] est prévue samedi.', es: 'El mantenimiento preventivo está previsto el sábado.' }
          ]
        },
        {
          id: 'proj', icon: '📊', title: 'Proyectos y gestión',
          words: [
            { t: 'le cahier des charges', es: 'el pliego de condiciones' },
            { t: "l'exigence", es: 'el requisito' },
            { t: 'le jalon', es: 'el hito' },
            { t: 'le chef de projet', es: 'el jefe de proyecto' },
            { t: "l'analyse des risques", es: 'el análisis de riesgos' },
            { t: 'le budget', es: 'el presupuesto' },
            { t: 'le retard', es: 'el retraso' },
            { t: 'la validation', es: 'la validación' }
          ],
          phrases: [
            { t: 'Le cahier des [charges] fixe toutes les exigences du client.', es: 'El pliego de condiciones fija todos los requisitos del cliente.' },
            { t: 'Nous avons atteint le premier [jalon].', es: 'Hemos alcanzado el primer hito.' },
            { t: 'Le projet a deux semaines de [retard].', es: 'El proyecto lleva dos semanas de retraso.' },
            { t: 'Il faut faire une analyse des [risques].', es: 'Hay que hacer un análisis de riesgos.' },
            { t: 'La [validation] du prototype est prévue en mars.', es: 'La validación del prototipo está prevista en marzo.' },
            { t: 'Nous restons dans le [budget].', es: 'Nos mantenemos dentro del presupuesto.' }
          ]
        }
      ],
      reading: {
        title: 'Réclamation client : dérive du signal',
        icon: '📉',
        text: "Message du client\nNous avons installé quarante transmetteurs dans notre réseau d'eau potable. Après six mois, trois appareils affichent une pression trop élevée d'environ deux [pour cent]. Pouvez-vous nous aider ?\nRéponse du support technique\nMerci pour votre message. Nous avons analysé les numéros de série : les trois capteurs proviennent du même [lot]. Une dérive de cette taille n'est pas normale.\nNous vous proposons de nous renvoyer les trois appareils. Notre laboratoire va vérifier l'étanchéité et refaire un [étalonnage] complet. En attendant, nous vous envoyons gratuitement trois transmetteurs de remplacement.\nVous recevrez notre rapport d'analyse dans un délai de dix jours [ouvrables].",
        questions: [
          { q: '¿Cuál es el problema del cliente?', options: ['Tres transmisores marcan una presión un 2 % demasiado alta', 'Los transmisores no se encienden', 'Faltan transmisores'], a: 0 },
          { q: '¿Qué descubre el soporte con los números de serie?', options: ['Los tres sensores son del mismo lote', 'Son modelos falsificados', 'Están fuera de garantía'], a: 0 },
          { q: '¿Qué hará el laboratorio?', options: ['Comprobar la estanqueidad y recalibrar', 'Tirar los sensores', 'Cambiar el cable'], a: 0 },
          { q: '¿Qué recibe el cliente mientras tanto?', options: ['Tres transmisores de sustitución gratis', 'Un descuento', 'Nada'], a: 0 }
        ]
      }
    },
    {
      id: 'c1', name: 'C1 · Avanzado',
      units: [
        {
          id: 'norms', icon: '📜', title: 'Normas y certificaciones',
          words: [
            { t: 'la protection contre les explosions', es: 'la protección contra explosiones' },
            { t: "l'atmosphère explosible", es: 'la atmósfera explosiva' },
            { t: 'la sécurité intrinsèque', es: 'la seguridad intrínseca' },
            { t: "l'indice de protection", es: 'el grado de protección (IP)' },
            { t: 'la compatibilité électromagnétique', es: 'la compatibilidad electromagnética' },
            { t: 'le marquage CE', es: 'el marcado CE' },
            { t: 'la déclaration de conformité', es: 'la declaración de conformidad' },
            { t: "l'organisme notifié", es: 'el organismo notificado' },
            { t: "l'audit", es: 'la auditoría' },
            { t: 'la norme', es: 'la norma' }
          ],
          phrases: [
            { t: 'Ce transmetteur est certifié pour les atmosphères [explosibles].', es: 'Este transmisor está certificado para atmósferas explosivas.' },
            { t: 'Le boîtier atteint l\'indice de protection IP [soixante-huit].', es: 'La carcasa alcanza el grado de protección IP68.' },
            { t: 'Les essais de compatibilité [électromagnétique] ont été réussis.', es: 'Los ensayos de compatibilidad electromagnética se han superado.' },
            { t: 'L\'audit ISO neuf mille un aura lieu en [novembre].', es: 'La auditoría ISO 9001 tendrá lugar en noviembre.' },
            { t: 'La déclaration de [conformité] doit accompagner chaque livraison.', es: 'La declaración de conformidad debe acompañar cada entrega.' },
            { t: 'Le circuit est conçu en sécurité [intrinsèque].', es: 'El circuito está diseñado con seguridad intrínseca.' }
          ]
        },
        {
          id: 'rd', icon: '💡', title: 'I+D: rendimiento y caracterización',
          words: [
            { t: 'la dérive à long terme', es: 'la deriva a largo plazo' },
            { t: "l'hystérésis", es: 'la histéresis' },
            { t: 'la non-linéarité', es: 'la no linealidad' },
            { t: 'la répétabilité', es: 'la repetibilidad' },
            { t: "l'erreur totale", es: 'el error total (total error band)' },
            { t: 'la simulation', es: 'la simulación' },
            { t: 'le brevet', es: 'la patente' },
            { t: 'la fiabilité', es: 'la fiabilidad' },
            { t: 'caractériser', es: 'caracterizar' },
            { t: 'le compromis', es: 'el compromiso (trade-off)' }
          ],
          phrases: [
            { t: 'La dérive à long terme reste inférieure à zéro virgule un pour cent par [an].', es: 'La deriva a largo plazo es inferior al 0,1 % anual.' },
            { t: 'Nous devons [caractériser] l\'hystérésis entre moins vingt et quatre-vingts degrés.', es: 'Debemos caracterizar la histéresis entre −20 y 80 grados.' },
            { t: 'La simulation par éléments finis confirme nos [hypothèses].', es: 'La simulación por elementos finitos confirma nuestras hipótesis.' },
            { t: 'Il s\'agit d\'un compromis entre précision et [coût].', es: 'Se trata de un compromiso entre precisión y coste.' },
            { t: 'Nous allons déposer un [brevet] pour ce procédé.', es: 'Vamos a registrar una patente para este procedimiento.' },
            { t: 'La [répétabilité] des mesures est excellente.', es: 'La repetibilidad de las medidas es excelente.' }
          ]
        },
        {
          id: 'present', icon: '🎤', title: 'Presentaciones y negociación técnica',
          words: [
            { t: 'la présentation', es: 'la presentación' },
            { t: "l'argument", es: 'el argumento' },
            { t: 'la valeur ajoutée', es: 'el valor añadido' },
            { t: 'le volume annuel', es: 'el volumen anual' },
            { t: 'le prix unitaire', es: 'el precio unitario' },
            { t: 'la personnalisation', es: 'la personalización' },
            { t: 'le partenariat', es: 'la colaboración / asociación' },
            { t: 'en résumé', es: 'en resumen' }
          ],
          phrases: [
            { t: 'Permettez-moi de vous présenter notre nouvelle [gamme].', es: 'Permítanme presentarles nuestra nueva gama.' },
            { t: 'Notre principal atout, c\'est la stabilité à long [terme].', es: 'Nuestra principal ventaja es la estabilidad a largo plazo.' },
            { t: 'Pour un volume annuel de cinq mille pièces, le prix unitaire [baisse].', es: 'Para un volumen anual de cinco mil piezas, el precio unitario baja.' },
            { t: 'Nous pouvons adapter le capteur à vos [exigences].', es: 'Podemos adaptar el sensor a sus requisitos.' },
            { t: 'Si je comprends bien, votre priorité est la [fiabilité].', es: 'Si lo he entendido bien, su prioridad es la fiabilidad.' },
            { t: 'En [résumé], notre solution réduit vos coûts de maintenance.', es: 'En resumen, nuestra solución reduce sus costes de mantenimiento.' }
          ]
        }
      ],
      reading: {
        title: 'Surveiller les nappes phréatiques',
        icon: '💧',
        text: "Avec le changement climatique, les périodes de sécheresse deviennent plus fréquentes en Suisse. Pour gérer les ressources en eau, les autorités doivent connaître en permanence le niveau des nappes [phréatiques].\nPour cela, on installe dans des puits d'observation des sondes de niveau autonomes. Ces sondes mesurent la pression hydrostatique et la température, puis enregistrent les données pendant plusieurs [années] grâce à une pile longue durée.\nLa pression mesurée dépend aussi de la pression atmosphérique. Il faut donc soit utiliser une sonde à pression relative avec un capillaire, soit [compenser] la mesure avec un baromètre installé en surface.\nAujourd'hui, de nombreuses sondes transmettent leurs données par réseau mobile. Les hydrologues reçoivent ainsi des alertes dès que le niveau descend sous un seuil [critique], ce qui permet d'anticiper les restrictions d'eau.",
        questions: [
          { q: '¿Por qué es importante vigilar las aguas subterráneas?', options: ['Las sequías son cada vez más frecuentes', 'Hay demasiada agua', 'Por el turismo'], a: 0 },
          { q: '¿Qué miden las sondas de nivel?', options: ['La presión hidrostática y la temperatura', 'Solo la temperatura del aire', 'La velocidad del agua'], a: 0 },
          { q: '¿Cómo se corrige el efecto de la presión atmosférica?', options: ['Con un capilar (presión relativa) o un barómetro en superficie', 'Calibrando cada día', 'No hace falta corregirlo'], a: 0 },
          { q: '¿Qué ventaja tiene la transmisión por red móvil?', options: ['Alertas inmediatas si el nivel baja de un umbral crítico', 'Las pilas duran más', 'Es más barata que un cable'], a: 0 }
        ]
      }
    }
  ]
};
