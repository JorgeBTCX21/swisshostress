// FRANCÉS · niveles B2 y C1 (se añaden a COURSE_FR)
window.COURSE_FR.levels.push(
  {
    id: 'b2', name: 'B2 · Intermedio alto',
    units: [
      {
        id: 'rec', icon: '📅', title: 'Recepción: reservas, overbooking y VIP',
        words: [
          { t: 'le surbooking', es: 'el overbooking' },
          { t: 'la non-présentation', es: 'el no-show (cliente que no se presenta)' },
          { t: 'la garantie par carte', es: 'la garantía con tarjeta' },
          { t: 'le tarif non remboursable', es: 'la tarifa no reembolsable' },
          { t: 'la préautorisation', es: 'la preautorización (bloqueo en tarjeta)' },
          { t: 'le client fidèle', es: 'el cliente habitual' },
          { t: "l'hôtel partenaire", es: 'el hotel asociado' },
          { t: 'la disponibilité', es: 'la disponibilidad' },
          { t: 'la demande particulière', es: 'la petición especial' },
          { t: "l'arrivée tardive", es: 'la llegada tardía' }
        ],
        phrases: [
          { t: "Nous sommes malheureusement [complets] ce soir.", es: 'Lamentablemente esta noche estamos completos.' },
          { t: 'Nous vous avons réservé une chambre dans un hôtel [partenaire], à nos frais.', es: 'Le hemos reservado una habitación en un hotel asociado, a nuestro cargo.' },
          { t: 'Le taxi et la première nuit sont bien [entendu] pris en charge.', es: 'El taxi y la primera noche corren, por supuesto, de nuestra cuenta.' },
          { t: 'Votre réservation est garantie par [carte] de crédit.', es: 'Su reserva está garantizada con tarjeta de crédito.' },
          { t: 'Ce tarif n\'est ni modifiable ni [remboursable].', es: 'Esta tarifa no es modificable ni reembolsable.' },
          { t: 'Nous allons effectuer une [préautorisation] de deux cents francs.', es: 'Vamos a hacer una preautorización de doscientos francos.' },
          { t: 'Nous avons noté votre demande d\'une chambre [calme].', es: 'Hemos anotado su petición de una habitación tranquila.' },
          { t: 'En cas d\'arrivée tardive, merci de nous [prévenir].', es: 'En caso de llegada tardía, por favor avísenos.' }
        ]
      },
      {
        id: 'res', icon: '🍾', title: 'Restaurante: banquetes y servicio del vino',
        words: [
          { t: 'le maître d\'hôtel', es: 'el maître / jefe de sala' },
          { t: 'la mise en place', es: 'el montaje de mesas (mise en place)' },
          { t: 'carafer', es: 'decantar' },
          { t: 'le bouchon', es: 'el corcho' },
          { t: 'bouchonné', es: 'con sabor a corcho (vino defectuoso)' },
          { t: 'le millésime', es: 'la añada' },
          { t: 'le menu de groupe', es: 'el menú de grupo' },
          { t: 'le dressage', es: 'el emplatado' },
          { t: 'débarrasser', es: 'retirar (los platos de la mesa)' },
          { t: 'le seau à glace', es: 'la cubitera' }
        ],
        phrases: [
          { t: 'Voulez-vous [goûter] le vin, Monsieur ?', es: '¿Desea probar el vino, señor?' },
          { t: 'Je vous propose de carafer ce vin pour qu\'il [s\'aère].', es: 'Le propongo decantar este vino para que se oxigene.' },
          { t: 'Vous avez raison, ce vin est [bouchonné]. Je vous apporte une autre bouteille.', es: 'Tiene razón, este vino tiene sabor a corcho. Le traigo otra botella.' },
          { t: 'Pour les groupes de plus de quinze personnes, nous proposons un menu [unique].', es: 'Para grupos de más de quince personas, ofrecemos un menú único.' },
          { t: 'Puis-je [débarrasser] ?', es: '¿Puedo retirar los platos?' },
          { t: 'La mise en place doit être terminée à onze heures [précises].', es: 'El montaje debe estar terminado a las once en punto.' },
          { t: 'Ce millésime est particulièrement [réussi].', es: 'Esta añada es especialmente buena.' }
        ]
      },
      {
        id: 'evt', icon: '🤝', title: 'Eventos: negociación y contratos',
        words: [
          { t: 'le contrat', es: 'el contrato' },
          { t: 'la clause', es: 'la cláusula' },
          { t: 'le minimum de consommation', es: 'el consumo mínimo' },
          { t: 'la contre-proposition', es: 'la contraoferta' },
          { t: 'le contingent de chambres', es: 'el cupo de habitaciones' },
          { t: 'la liste des chambres', es: 'la rooming list' },
          { t: 'la date limite', es: 'la fecha límite' },
          { t: 'le forfait journalier', es: 'la tarifa diaria por persona (day delegate rate)' },
          { t: 'la remise', es: 'el descuento' },
          { t: 'signer', es: 'firmar' }
        ],
        phrases: [
          { t: 'Nous pouvons vous accorder une [remise] de dix pour cent.', es: 'Podemos concederle un descuento del diez por ciento.' },
          { t: 'Le forfait journalier comprend la salle, deux pauses-café et le [déjeuner].', es: 'La tarifa diaria incluye la sala, dos pausas café y la comida.' },
          { t: 'Un minimum de consommation de cinq mille francs est [exigé].', es: 'Se exige un consumo mínimo de cinco mil francos.' },
          { t: 'Le contingent de chambres sera libéré trente jours avant l\'[événement].', es: 'El cupo de habitaciones se liberará treinta días antes del evento.' },
          { t: 'Merci de nous transmettre la liste des chambres avant la date [limite].', es: 'Por favor, envíennos la rooming list antes de la fecha límite.' },
          { t: 'Je vous fais une [contre-proposition] d\'ici demain.', es: 'Le hago una contraoferta antes de mañana.' },
          { t: 'Pourriez-vous nous renvoyer le contrat [signé] ?', es: '¿Podrían devolvernos el contrato firmado?' }
        ]
      },
      {
        id: 'ch', icon: '🇨🇭', title: 'Especial Suiza: turismo y cultura',
        note: 'Para recomendar excursiones: el Swiss Travel Pass, los trenes CFF, los viñedos de Lavaux (UNESCO), el Glacier Express y los cantones.',
        words: [
          { t: 'le canton', es: 'el cantón' },
          { t: 'les CFF', es: 'los ferrocarriles federales suizos (SBB)' },
          { t: 'le vignoble en terrasses', es: 'el viñedo en terrazas' },
          { t: 'le patrimoine mondial', es: 'el patrimonio mundial' },
          { t: 'la remontée mécanique', es: 'el remonte (telesilla, telesquí…)' },
          { t: 'le col', es: 'el puerto de montaña' },
          { t: 'la croisière sur le lac', es: 'el crucero por el lago' },
          { t: 'la vieille ville', es: 'el casco antiguo' }
        ],
        phrases: [
          { t: 'Avec le Swiss Travel Pass, les trains et les bateaux sont [inclus].', es: 'Con el Swiss Travel Pass, los trenes y barcos están incluidos.' },
          { t: 'Le vignoble de Lavaux est inscrit au patrimoine mondial de l\'[UNESCO].', es: 'El viñedo de Lavaux es patrimonio mundial de la UNESCO.' },
          { t: 'Je vous conseille une croisière sur le lac jusqu\'au château de [Chillon].', es: 'Le recomiendo un crucero por el lago hasta el castillo de Chillon.' },
          { t: 'Le col est fermé en hiver à cause de la [neige].', es: 'El puerto está cerrado en invierno por la nieve.' },
          { t: 'Les remontées mécaniques ouvrent à huit heures [trente].', es: 'Los remontes abren a las ocho y media.' },
          { t: 'Le train part toutes les demi-heures, quai [trois].', es: 'El tren sale cada media hora, andén tres.' }
        ]
      }
    ],
    reading: {
      title: 'Un avis en ligne et la réponse de l\'hôtel',
      icon: '⭐',
      text: "Avis de Martina R. – 2 étoiles sur 5\nLa vue sur le lac est magnifique, mais notre séjour a été décevant. À notre arrivée, à vingt-trois heures, on nous a annoncé que l'hôtel était [complet] et que nous serions logés ailleurs. De plus, le petit-déjeuner était cher pour la qualité proposée.\nRéponse de la direction\nChère Madame, nous vous remercions d'avoir pris le temps de partager votre [expérience]. Nous regrettons sincèrement le désagrément causé par ce surbooking. Comme vous le savez, nous avons pris en charge votre nuit dans un hôtel partenaire ainsi que le [taxi].\nVos remarques concernant le petit-déjeuner ont été transmises à notre chef, qui travaille actuellement sur une nouvelle offre avec davantage de produits [régionaux].\nNous serions ravis de vous accueillir à nouveau et de vous offrir un [surclassement] lors de votre prochaine visite.",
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
          { t: "l'évacuation", es: 'la evacuación' },
          { t: 'le point de rassemblement', es: 'el punto de encuentro' },
          { t: 'les premiers secours', es: 'los primeros auxilios' },
          { t: 'le défibrillateur', es: 'el desfibrilador' },
          { t: 'les objets trouvés', es: 'los objetos perdidos' },
          { t: 'la protection des données', es: 'la protección de datos' },
          { t: 'la discrétion', es: 'la discreción' },
          { t: 'le client indélicat', es: 'el cliente conflictivo / deshonesto' },
          { t: 'porter plainte', es: 'poner una denuncia' },
          { t: 'le gardien de nuit', es: 'el recepcionista de noche' }
        ],
        phrases: [
          { t: 'Pour des raisons de [confidentialité], je ne peux pas vous donner le numéro de chambre.', es: 'Por motivos de confidencialidad, no puedo darle el número de habitación.' },
          { t: 'Veuillez quitter le bâtiment par l\'escalier et rejoindre le point de [rassemblement].', es: 'Por favor, salgan del edificio por la escalera y vayan al punto de encuentro.' },
          { t: "J'appelle immédiatement le cent quarante-[quatre].", es: 'Llamo inmediatamente al 144 (ambulancias en Suiza).' },
          { t: 'Un défibrillateur se trouve à côté de la [réception].', es: 'Hay un desfibrilador al lado de la recepción.' },
          { t: 'Nous allons signaler le vol à la police et vous pourrez porter [plainte].', es: 'Vamos a comunicar el robo a la policía y podrá poner una denuncia.' },
          { t: 'Je me permets de vous rappeler que l\'hôtel est entièrement [non-fumeur].', es: 'Me permito recordarle que el hotel es totalmente libre de humo.' },
          { t: 'Votre objet a été retrouvé et vous attend aux objets [trouvés].', es: 'Su objeto ha aparecido y le espera en objetos perdidos.' },
          { t: 'Je comprends votre frustration, mais je vous prie de baisser le [ton].', es: 'Entiendo su frustración, pero le ruego que baje el tono.' }
        ]
      },
      {
        id: 'res', icon: '👨‍🍳', title: 'Restaurante: alta gastronomía y equipo',
        words: [
          { t: 'la brigade', es: 'la brigada (equipo de cocina)' },
          { t: 'le passe', es: 'el pase (entre cocina y sala)' },
          { t: 'le chef de rang', es: 'el jefe de rango' },
          { t: 'le commis', es: 'el ayudante (commis)' },
          { t: "l'amuse-bouche", es: 'el aperitivo de cortesía (amuse-bouche)' },
          { t: 'la mignardise', es: 'el petit four / dulce final' },
          { t: 'les points Gault&Millau', es: 'los puntos Gault&Millau' },
          { t: 'envoyer', es: 'mandar (los platos al pase)' },
          { t: 'le coup de feu', es: 'el momento de máxima actividad (servicio a tope)' },
          { t: 'le débriefing', es: 'la reunión tras el servicio' }
        ],
        phrases: [
          { t: 'La table douze attend depuis vingt minutes, on peut [envoyer] ?', es: 'La mesa doce espera desde hace veinte minutos, ¿podemos mandar?' },
          { t: 'Le chef de rang s\'occupe des vins, le commis [débarrasse].', es: 'El jefe de rango se ocupa de los vinos, el ayudante retira los platos.' },
          { t: 'Le chef vous offre un amuse-[bouche] : un velouté de courge au gruyère.', es: 'El chef le ofrece un aperitivo: una crema de calabaza con gruyère.' },
          { t: 'Notre restaurant a obtenu quinze points au [Gault&Millau].', es: 'Nuestro restaurante ha obtenido quince puntos en Gault&Millau.' },
          { t: 'Pendant le coup de feu, la communication doit rester [claire].', es: 'Durante el momento álgido del servicio, la comunicación debe seguir siendo clara.' },
          { t: 'Lors du débriefing, chacun peut faire part de ses [remarques].', es: 'En la reunión posterior, cada uno puede compartir sus comentarios.' },
          { t: 'Ce plat met en valeur les produits du [terroir].', es: 'Este plato pone en valor los productos de la tierra.' }
        ]
      },
      {
        id: 'evt', icon: '🌍', title: 'Eventos: congresos internacionales y crisis',
        words: [
          { t: 'le plan de contingence', es: 'el plan de contingencia' },
          { t: "l'interprétation simultanée", es: 'la interpretación simultánea' },
          { t: "l'intervenant", es: 'el ponente' },
          { t: 'la cabine', es: 'la cabina (de intérpretes)' },
          { t: 'le compte à rebours', es: 'la cuenta atrás' },
          { t: 'la durabilité', es: 'la sostenibilidad' },
          { t: "l'empreinte carbone", es: 'la huella de carbono' },
          { t: 'le report', es: 'el aplazamiento' },
          { t: 'la logistique', es: 'la logística' },
          { t: 'le bilan', es: 'el balance / informe final' }
        ],
        phrases: [
          { t: 'L\'intervenant a du retard : nous [inversons] les deux premières sessions.', es: 'El ponente llega tarde: invertimos las dos primeras sesiones.' },
          { t: 'Les cabines d\'interprétation doivent être installées la [veille].', es: 'Las cabinas de interpretación deben instalarse la víspera.' },
          { t: 'Notre plan de contingence prévoit une salle de [repli].', es: 'Nuestro plan de contingencia prevé una sala alternativa.' },
          { t: 'Afin de réduire l\'empreinte carbone, nous privilégions les [transports] publics.', es: 'Para reducir la huella de carbono, priorizamos el transporte público.' },
          { t: 'Le report de l\'événement entraînerait des frais [considérables].', es: 'El aplazamiento del evento conllevaría gastos considerables.' },
          { t: 'Nous vous ferons parvenir un bilan [détaillé] la semaine prochaine.', es: 'Le haremos llegar un balance detallado la semana próxima.' },
          { t: 'Tout doit être prêt une heure avant l\'[ouverture] des portes.', es: 'Todo debe estar listo una hora antes de la apertura de puertas.' }
        ]
      },
      {
        id: 'ch', icon: '🇨🇭', title: 'Especial Suiza: correspondencia formal',
        note: 'Fórmulas de cortesía del francés escrito (muy usadas en Suiza en e-mails y cartas a clientes). Son largas y fijas: apréndelas como bloques.',
        words: [
          { t: 'Madame, Monsieur', es: 'Estimado/a señor/a (encabezado)' },
          { t: 'suite à', es: 'a raíz de / tras' },
          { t: 'ci-joint', es: 'adjunto' },
          { t: 'dans l\'attente de', es: 'a la espera de' },
          { t: 'je me permets de', es: 'me permito' },
          { t: 'nous vous prions d\'agréer', es: 'le rogamos acepte (fórmula de cierre)' },
          { t: 'les meilleures salutations', es: 'los mejores saludos' },
          { t: 'à votre convenance', es: 'cuando le convenga' }
        ],
        phrases: [
          { t: 'Suite à notre entretien [téléphonique], je vous confirme votre réservation.', es: 'Tras nuestra conversación telefónica, le confirmo su reserva.' },
          { t: 'Vous trouverez ci-joint notre offre [détaillée].', es: 'Encontrará adjunta nuestra oferta detallada.' },
          { t: 'Je me permets de revenir vers vous [concernant] votre demande.', es: 'Me permito volver a contactarle respecto a su solicitud.' },
          { t: 'Nous restons à votre entière [disposition].', es: 'Quedamos a su entera disposición.' },
          { t: 'Dans l\'attente de votre [réponse], nous vous adressons nos meilleures salutations.', es: 'A la espera de su respuesta, le enviamos nuestros mejores saludos.' },
          { t: 'Nous vous prions d\'agréer, Madame, Monsieur, nos salutations [distinguées].', es: 'Reciba un cordial saludo (fórmula formal de cierre).' }
        ]
      }
    ],
    reading: {
      title: 'Tourisme durable en Valais',
      icon: '🏔️',
      text: "Ces dernières années, le Valais a accueilli un nombre record de visiteurs. Si cette affluence profite à l'économie régionale, elle soulève aussi des questions de [durabilité]. Dans certaines stations, les routes sont saturées le samedi et les logements deviennent trop chers pour les saisonniers.\nPour y répondre, plusieurs communes misent sur la mobilité douce : les hôtes qui arrivent en train reçoivent une carte d'hôte donnant accès gratuitement aux bus et à certaines remontées [mécaniques]. Les hôteliers, eux, réduisent le gaspillage alimentaire en proposant des buffets plus petits, réapprovisionnés plus [souvent].\nLe défi reste de taille : le changement climatique raccourcit la saison de ski, et les stations doivent diversifier leur offre, avec la randonnée, le vélo ou le tourisme [gastronomique].\nPour les employés du secteur, cette évolution signifie davantage de travail en été, mais aussi de nouvelles compétences : conseiller les clients sur les activités de plein air, parler plusieurs [langues] et sensibiliser les visiteurs au respect de la nature.",
      questions: [
        { q: '¿Qué problema genera la gran afluencia de turistas?', options: ['Carreteras saturadas y alojamiento caro para los temporeros', 'Falta de hoteles de lujo', 'Pocos visitantes en verano'], a: 0 },
        { q: '¿Qué reciben los clientes que llegan en tren?', options: ['Una tarjeta para usar gratis buses y algunos remontes', 'Un descuento en el hotel', 'Una cena gratis'], a: 0 },
        { q: '¿Cómo reducen los hoteleros el desperdicio de comida?', options: ['Bufés más pequeños que se reponen más a menudo', 'Eliminando el bufé', 'Cobrando la comida que sobra'], a: 0 },
        { q: '¿Por qué deben diversificar su oferta las estaciones?', options: ['El cambio climático acorta la temporada de esquí', 'Hay demasiados esquiadores', 'Los trenes son caros'], a: 0 },
        { q: '¿Qué competencia NO se menciona para los empleados?', options: ['Saber cocinar', 'Hablar varios idiomas', 'Aconsejar actividades al aire libre'], a: 0 }
      ]
    }
  }
);
