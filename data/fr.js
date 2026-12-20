// Contenido de FRANCÉS (Suiza romanda) para hostelería y turismo.
// Formato:
//   words:   { t: texto en francés, es: traducción }
//   phrases: { t: frase con [palabra] que se oculta en el dictado, es: traducción }
//   reading: texto largo; las [palabras] entre corchetes son los huecos del ejercicio "Escucha y completa".
window.COURSE_FR = {
  id: 'fr',
  name: 'Français',
  subtitle: 'Francés · Suiza romanda',
  flag: '🇫🇷',
  lang: 'fr-CH',
  fallbackLangs: ['fr-FR', 'fr'],
  chars: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'û', 'ù', 'î', 'ï', 'ë', 'œ'],
  levels: [
    {
      id: 'a1', name: 'A1 · Principiante',
      units: [
        {
          id: 'rec', icon: '🛎️', title: 'Recepción: bienvenida y check-in',
          words: [
            { t: 'la réception', es: 'la recepción' },
            { t: 'la réservation', es: 'la reserva' },
            { t: 'la chambre', es: 'la habitación' },
            { t: 'la clé', es: 'la llave' },
            { t: 'le passeport', es: 'el pasaporte' },
            { t: "l'ascenseur", es: 'el ascensor' },
            { t: 'le petit-déjeuner', es: 'el desayuno' },
            { t: 'la nuit', es: 'la noche' },
            { t: 'le nom de famille', es: 'el apellido' },
            { t: "l'étage", es: 'la planta / el piso' }
          ],
          phrases: [
            { t: "Bonjour, bienvenue à l'[hôtel] !", es: '¡Buenos días, bienvenido al hotel!' },
            { t: 'Avez-vous une [réservation] ?', es: '¿Tiene una reserva?' },
            { t: 'À quel [nom], s\'il vous plaît ?', es: '¿A nombre de quién, por favor?' },
            { t: 'Votre chambre est au troisième [étage].', es: 'Su habitación está en la tercera planta.' },
            { t: 'Voici votre [clé].', es: 'Aquí tiene su llave.' },
            { t: 'Le petit-déjeuner est servi de sept heures à [dix] heures.', es: 'El desayuno se sirve de siete a diez.' },
            { t: 'Puis-je voir votre [passeport], s\'il vous plaît ?', es: '¿Puedo ver su pasaporte, por favor?' },
            { t: 'Je vous souhaite un bon [séjour].', es: 'Le deseo una buena estancia.' }
          ]
        },
        {
          id: 'res', icon: '🍽️', title: 'Restaurante: saludar y bebidas',
          words: [
            { t: 'la serveuse', es: 'la camarera' },
            { t: 'le serveur', es: 'el camarero' },
            { t: 'la table', es: 'la mesa' },
            { t: 'la carte', es: 'la carta' },
            { t: "l'eau minérale", es: 'el agua mineral' },
            { t: 'un verre de vin', es: 'una copa de vino' },
            { t: 'la bière', es: 'la cerveza' },
            { t: 'le café', es: 'el café' },
            { t: "l'addition", es: 'la cuenta' },
            { t: 'la boisson', es: 'la bebida' }
          ],
          phrases: [
            { t: 'Bonsoir, vous êtes [combien] ?', es: 'Buenas noches, ¿cuántos son?' },
            { t: 'Une table pour [deux] personnes ?', es: '¿Una mesa para dos personas?' },
            { t: 'Voici la [carte].', es: 'Aquí tiene la carta.' },
            { t: "Qu'est-ce que je vous sers à [boire] ?", es: '¿Qué le sirvo de beber?' },
            { t: 'De l\'eau plate ou [gazeuse] ?', es: '¿Agua sin gas o con gas?' },
            { t: 'Vous avez [choisi] ?', es: '¿Han elegido?' },
            { t: 'Bon [appétit] !', es: '¡Buen provecho!' },
            { t: "Je vous apporte l'[addition].", es: 'Le traigo la cuenta.' }
          ]
        },
        {
          id: 'evt', icon: '🎉', title: 'Eventos: orientar a los invitados',
          words: [
            { t: 'la salle', es: 'la sala' },
            { t: "l'entrée", es: 'la entrada' },
            { t: 'le vestiaire', es: 'el guardarropa' },
            { t: 'les toilettes', es: 'los aseos' },
            { t: "l'invité", es: 'el invitado' },
            { t: 'le programme', es: 'el programa' },
            { t: 'le badge', es: 'la acreditación' },
            { t: 'à gauche', es: 'a la izquierda' },
            { t: 'à droite', es: 'a la derecha' },
            { t: 'tout droit', es: 'todo recto' }
          ],
          phrases: [
            { t: 'La salle de conférence est à [gauche].', es: 'La sala de conferencias está a la izquierda.' },
            { t: 'Les toilettes sont au fond, à [droite].', es: 'Los aseos están al fondo, a la derecha.' },
            { t: 'Voici votre [badge].', es: 'Aquí tiene su acreditación.' },
            { t: "Le vestiaire est à côté de l'[entrée].", es: 'El guardarropa está al lado de la entrada.' },
            { t: "L'apéritif commence à dix-huit [heures].", es: 'El aperitivo empieza a las seis de la tarde.' },
            { t: "Suivez-moi, s'il vous [plaît].", es: 'Sígame, por favor.' }
          ]
        },
        {
          id: 'ch', icon: '🇨🇭', title: 'Especial Suiza: números y comidas',
          note: 'En Suiza romanda se dice septante (70), huitante (80, en Vaud, Friburgo y Valais) y nonante (90). Y las comidas cambian de nombre: déjeuner = desayuno, dîner = comida, souper = cena.',
          words: [
            { t: 'septante', es: 'setenta' },
            { t: 'huitante', es: 'ochenta' },
            { t: 'nonante', es: 'noventa' },
            { t: 'le natel', es: 'el móvil' },
            { t: 'le déjeuner', es: 'el desayuno (en Suiza)' },
            { t: 'le dîner', es: 'la comida de mediodía (en Suiza)' },
            { t: 'le souper', es: 'la cena (en Suiza)' },
            { t: 'le franc suisse', es: 'el franco suizo' }
          ],
          phrases: [
            { t: 'Ça fait septante-cinq [francs].', es: 'Son setenta y cinco francos.' },
            { t: 'Le souper est servi à dix-neuf [heures].', es: 'La cena se sirve a las siete de la tarde.' },
            { t: 'Vous pouvez me laisser votre numéro de [natel] ?', es: '¿Me puede dejar su número de móvil?' },
            { t: 'Le dîner est servi à [midi].', es: 'La comida se sirve a mediodía.' },
            { t: 'À tout [bientôt] !', es: '¡Hasta pronto!' },
            { t: 'Le service est [compris].', es: 'El servicio está incluido.' }
          ]
        }
      ],
      reading: {
        title: "Bienvenue à l'Hôtel du Lac",
        icon: '🏨',
        text: "Bienvenue à l'Hôtel du Lac ! Notre hôtel se trouve au bord du lac Léman, à cinq minutes de la [gare] de Montreux. La réception est ouverte [vingt-quatre] heures sur vingt-quatre.\nLe petit-déjeuner est servi au restaurant, au rez-de-chaussée, de sept heures à dix heures. Le wifi est [gratuit] dans tout l'hôtel. Le mot de passe est sur votre carte-clé.\nLe check-out est à onze [heures]. Vous pouvez laisser vos [bagages] à la réception. Nous vous souhaitons un excellent séjour !",
        questions: [
          { q: '¿Dónde está el hotel?', options: ['Junto al lago Lemán, cerca de la estación', 'En el centro de Ginebra', 'En la montaña, lejos de la estación'], a: 0 },
          { q: '¿Hasta qué hora se sirve el desayuno?', options: ['Hasta las 10:00', 'Hasta las 11:00', 'Hasta las 9:00'], a: 0 },
          { q: '¿Cuánto cuesta el wifi?', options: ['Es gratis', '5 francos al día', '10 francos al día'], a: 0 },
          { q: '¿Dónde se pueden dejar las maletas?', options: ['En recepción', 'En la habitación', 'En la estación'], a: 0 }
        ]
      }
    },
    {
      id: 'a2', name: 'A2 · Básico',
      units: [
        {
          id: 'rec', icon: '🔑', title: 'Recepción: servicios e incidencias',
          words: [
            { t: 'la chambre double', es: 'la habitación doble' },
            { t: 'la chambre individuelle', es: 'la habitación individual' },
            { t: 'la climatisation', es: 'el aire acondicionado' },
            { t: 'le chauffage', es: 'la calefacción' },
            { t: 'la serviette', es: 'la toalla' },
            { t: "l'oreiller", es: 'la almohada' },
            { t: 'le coffre-fort', es: 'la caja fuerte' },
            { t: 'le parking', es: 'el aparcamiento' },
            { t: 'la femme de chambre', es: 'la camarera de pisos' },
            { t: 'en panne', es: 'averiado' }
          ],
          phrases: [
            { t: 'Le chauffage ne marche [pas].', es: 'La calefacción no funciona.' },
            { t: 'Je vous envoie quelqu\'un tout de [suite].', es: 'Le envío a alguien enseguida.' },
            { t: 'Désirez-vous des serviettes [supplémentaires] ?', es: '¿Desea toallas adicionales?' },
            { t: 'Le parking coûte vingt francs par [nuit].', es: 'El aparcamiento cuesta veinte francos por noche.' },
            { t: "Le coffre-fort se trouve dans l'[armoire].", es: 'La caja fuerte está en el armario.' },
            { t: 'Nous sommes vraiment [désolés] pour ce désagrément.', es: 'Sentimos mucho las molestias.' },
            { t: 'Voulez-vous [changer] de chambre ?', es: '¿Quiere cambiar de habitación?' },
            { t: 'Le spa est ouvert jusqu\'à vingt et une [heures].', es: 'El spa está abierto hasta las nueve de la noche.' }
          ]
        },
        {
          id: 'res', icon: '🧀', title: 'Restaurante: menú, alergias y cuenta',
          words: [
            { t: "l'entrée", es: 'el entrante' },
            { t: 'le plat principal', es: 'el plato principal' },
            { t: 'le dessert', es: 'el postre' },
            { t: 'le plat du jour', es: 'el plato del día' },
            { t: "l'allergie", es: 'la alergia' },
            { t: 'sans gluten', es: 'sin gluten' },
            { t: 'végétarien', es: 'vegetariano' },
            { t: 'les noix', es: 'los frutos secos / las nueces' },
            { t: 'en espèces', es: 'en efectivo' },
            { t: 'le pourboire', es: 'la propina' }
          ],
          phrases: [
            { t: "Le plat du jour, c'est une perche du [lac].", es: 'El plato del día es perca del lago.' },
            { t: 'Avez-vous des [allergies] ?', es: '¿Tiene alergias?' },
            { t: 'Ce plat contient des [noix].', es: 'Este plato contiene frutos secos.' },
            { t: 'Nous avons aussi une option [végétarienne].', es: 'También tenemos una opción vegetariana.' },
            { t: 'Saignant, à point ou bien [cuit] ?', es: '¿Poco hecha, al punto o muy hecha?' },
            { t: 'Vous désirez un [dessert] ?', es: '¿Desean un postre?' },
            { t: 'Vous payez [ensemble] ou séparément ?', es: '¿Pagan juntos o por separado?' },
            { t: 'Vous payez par carte ou en [espèces] ?', es: '¿Paga con tarjeta o en efectivo?' }
          ]
        },
        {
          id: 'evt', icon: '📋', title: 'Eventos: montaje de sala y horarios',
          words: [
            { t: 'le séminaire', es: 'el seminario' },
            { t: 'le projecteur', es: 'el proyector' },
            { t: 'le micro', es: 'el micrófono' },
            { t: 'la pause-café', es: 'la pausa para el café' },
            { t: 'le buffet', es: 'el bufé' },
            { t: 'le traiteur', es: 'el catering' },
            { t: 'la nappe', es: 'el mantel' },
            { t: 'le devis', es: 'el presupuesto' },
            { t: 'les participants', es: 'los participantes' },
            { t: "l'horaire", es: 'el horario' }
          ],
          phrases: [
            { t: 'Combien de participants [attendez]-vous ?', es: '¿Cuántos participantes esperan?' },
            { t: "La salle est équipée d'un projecteur et d'un [micro].", es: 'La sala está equipada con proyector y micrófono.' },
            { t: 'La pause-café est prévue à dix heures [trente].', es: 'La pausa para el café está prevista a las diez y media.' },
            { t: 'Le buffet sera servi dans le [jardin].', es: 'El bufé se servirá en el jardín.' },
            { t: 'Préférez-vous une disposition en U ou en [théâtre] ?', es: '¿Prefiere disposición en U o tipo teatro?' },
            { t: 'Je vous envoie le [devis] par e-mail.', es: 'Le envío el presupuesto por correo electrónico.' }
          ]
        },
        {
          id: 'ch', icon: '🇨🇭', title: 'Especial Suiza: expresiones',
          note: 'Expresiones típicas de la Suiza romanda: cornet (bolsa), panosse (fregona), déci (un decilitro de vino), ça joue (va bien / está bien).',
          words: [
            { t: 'la panosse', es: 'la fregona' },
            { t: 'le cornet', es: 'la bolsa' },
            { t: 'un déci', es: 'un decilitro (de vino)' },
            { t: 'la cheffe', es: 'la jefa' },
            { t: 'bonne journée', es: 'que tenga un buen día' },
            { t: 'ça joue', es: 'va bien / está bien' },
            { t: 'la raclette', es: 'la raclette (queso fundido)' },
            { t: 'le fendant', es: 'el fendant (vino blanco del Valais)' }
          ],
          phrases: [
            { t: 'Vous voulez un [cornet] ?', es: '¿Quiere una bolsa?' },
            { t: "Un déci de [blanc], s'il vous plaît.", es: 'Un decilitro de blanco, por favor.' },
            { t: 'Il faut passer la [panosse] dans le hall.', es: 'Hay que pasar la fregona en el vestíbulo.' },
            { t: 'Je vous souhaite une bonne [journée] !', es: '¡Que tenga un buen día!' },
            { t: "Ça fait [nonante] francs, s'il vous plaît.", es: 'Son noventa francos, por favor.' },
            { t: 'Ça [joue] pour vous ?', es: '¿Le va bien así?' }
          ]
        }
      ],
      reading: {
        title: 'Au restaurant (diálogo)',
        icon: '🍷',
        text: "Serveuse : Bonsoir Madame, bonsoir Monsieur. Vous avez réservé ?\nClient : Oui, au nom de Favre, pour deux personnes.\nServeuse : Très bien, suivez-moi. Voici votre table, près de la [fenêtre]. Je vous apporte la carte.\nCliente : Merci. Qu'est-ce que vous nous conseillez ?\nServeuse : Ce soir, le plat du jour, ce sont des filets de perche avec des [frites]. Nous avons aussi une fondue moitié-moitié.\nCliente : Je suis allergique aux noix. Est-ce que le dessert en contient ?\nServeuse : La tarte aux pommes, non, mais le gâteau au chocolat contient des [noisettes].\nClient : Alors deux plats du jour et un demi de [fendant], s'il vous plaît.\nServeuse : Parfait. Et de l'eau ?\nClient : Une [carafe] d'eau, merci.",
        questions: [
          { q: '¿A nombre de quién está la reserva?', options: ['Favre', 'Dupont', 'Müller'], a: 0 },
          { q: '¿Qué es el plato del día?', options: ['Filetes de perca con patatas fritas', 'Fondue de queso', 'Raclette'], a: 0 },
          { q: '¿Qué postre puede tomar la clienta alérgica?', options: ['La tarta de manzana', 'El pastel de chocolate', 'Ninguno'], a: 0 },
          { q: '¿Qué piden para beber?', options: ['Medio litro de vino blanco y una jarra de agua', 'Dos cervezas', 'Vino tinto y agua con gas'], a: 0 }
        ]
      }
    },
    {
      id: 'b1', name: 'B1 · Intermedio',
      units: [
        {
          id: 'rec', icon: '🧾', title: 'Recepción: quejas, check-out y factura',
          words: [
            { t: 'la facture', es: 'la factura' },
            { t: 'la taxe de séjour', es: 'la tasa turística' },
            { t: 'le minibar', es: 'el minibar' },
            { t: 'la réclamation', es: 'la reclamación' },
            { t: 'le surclassement', es: 'la mejora de categoría (upgrade)' },
            { t: 'le départ tardif', es: 'la salida tardía (late check-out)' },
            { t: 'rembourser', es: 'reembolsar' },
            { t: 'le bruit', es: 'el ruido' },
            { t: 'le geste commercial', es: 'la compensación / el detalle comercial' },
            { t: 'le supplément', es: 'el suplemento' }
          ],
          phrases: [
            { t: 'Je comprends tout à fait votre [mécontentement].', es: 'Entiendo perfectamente su descontento.' },
            { t: 'Nous allons vous proposer un [surclassement] sans frais.', es: 'Le vamos a ofrecer una mejora de categoría sin coste.' },
            { t: "La taxe de séjour n'est pas [incluse] dans le prix.", es: 'La tasa turística no está incluida en el precio.' },
            { t: 'Avez-vous consommé quelque chose du [minibar] ?', es: '¿Ha consumido algo del minibar?' },
            { t: 'Souhaitez-vous recevoir la [facture] par e-mail ?', es: '¿Desea recibir la factura por correo electrónico?' },
            { t: "Un départ tardif est possible jusqu'à quatorze heures, avec un [supplément].", es: 'La salida tardía es posible hasta las 14 h, con suplemento.' },
            { t: 'Je vais en informer immédiatement le [responsable].', es: 'Voy a informar de inmediato al responsable.' },
            { t: 'En guise de geste commercial, nous vous offrons le [petit-déjeuner].', es: 'Como compensación, le invitamos al desayuno.' }
          ]
        },
        {
          id: 'res', icon: '🍷', title: 'Restaurante: recomendar y reclamaciones',
          words: [
            { t: "l'accord mets-vins", es: 'el maridaje' },
            { t: 'le sommelier', es: 'el sumiller' },
            { t: "le fromage d'alpage", es: 'el queso de alpe' },
            { t: 'de saison', es: 'de temporada' },
            { t: 'le produit local', es: 'el producto local' },
            { t: 'la cuisson', es: 'el punto de cocción' },
            { t: 'froid', es: 'frío' },
            { t: 'remplacer', es: 'sustituir' },
            { t: "l'attente", es: 'la espera' },
            { t: 'le conseil', es: 'el consejo / la recomendación' }
          ],
          phrases: [
            { t: 'Je vous recommande un chasselas de [Lavaux] avec le poisson.', es: 'Le recomiendo un chasselas de Lavaux con el pescado.' },
            { t: 'Tous nos produits sont [locaux] et de saison.', es: 'Todos nuestros productos son locales y de temporada.' },
            { t: 'Votre plat est [froid] ? Je le fais réchauffer tout de suite.', es: '¿Su plato está frío? Hago que lo calienten enseguida.' },
            { t: 'Je peux vous le [remplacer] par autre chose.', es: 'Se lo puedo cambiar por otra cosa.' },
            { t: 'Le chef vous propose un menu [dégustation] en cinq plats.', es: 'El chef le propone un menú degustación de cinco platos.' },
            { t: 'Le dessert vous est [offert] par la maison.', es: 'El postre corre a cuenta de la casa.' },
            { t: "Il y a environ vingt minutes d'[attente] pour la fondue.", es: 'Hay unos veinte minutos de espera para la fondue.' }
          ]
        },
        {
          id: 'evt', icon: '💍', title: 'Eventos: bodas, congresos y proveedores',
          words: [
            { t: 'le mariage', es: 'la boda' },
            { t: 'le congrès', es: 'el congreso' },
            { t: 'le prestataire', es: 'el proveedor' },
            { t: 'le devis', es: 'el presupuesto' },
            { t: "l'acompte", es: 'el anticipo / la señal' },
            { t: 'le plan de table', es: 'el plano de mesas' },
            { t: 'le déroulement', es: 'el desarrollo / el programa' },
            { t: "l'annulation", es: 'la cancelación' },
            { t: 'la capacité', es: 'el aforo' },
            { t: 'la régie technique', es: 'el control técnico (audiovisual)' }
          ],
          phrases: [
            { t: 'La salle a une capacité de deux cents [personnes].', es: 'La sala tiene un aforo de doscientas personas.' },
            { t: 'Un acompte de trente pour cent est demandé à la [réservation].', es: 'Se pide un anticipo del 30 % al reservar.' },
            { t: "Pourriez-vous nous envoyer le plan de [table] d'ici vendredi ?", es: '¿Podrían enviarnos el plano de mesas antes del viernes?' },
            { t: 'Le traiteur arrivera deux heures avant le [début].', es: 'El catering llegará dos horas antes del inicio.' },
            { t: "En cas d'annulation tardive, l'acompte n'est pas [remboursé].", es: 'En caso de cancelación tardía, el anticipo no se reembolsa.' },
            { t: 'Je reste à votre disposition pour toute [question].', es: 'Quedo a su disposición para cualquier pregunta.' },
            { t: 'Nous avons prévu un plan B en cas de [pluie].', es: 'Hemos previsto un plan B en caso de lluvia.' }
          ]
        },
        {
          id: 'ch', icon: '🇨🇭', title: 'Especial Suiza: trabajar en Suiza',
          note: 'Vocabulario laboral útil en Suiza: el 13.º salario (paga extra), el horario partido, el permiso de trabajo y la AVS (pensiones).',
          words: [
            { t: 'le permis de travail', es: 'el permiso de trabajo' },
            { t: 'le salaire brut', es: 'el salario bruto' },
            { t: "l'horaire coupé", es: 'el horario partido' },
            { t: "la saison d'hiver", es: 'la temporada de invierno' },
            { t: 'le jour de congé', es: 'el día libre' },
            { t: 'le treizième salaire', es: 'la paga extra (13.º salario)' },
            { t: "l'hôtellerie", es: 'la hostelería' },
            { t: 'le poste', es: 'el puesto de trabajo' }
          ],
          phrases: [
            { t: 'Je travaille en horaire [coupé].', es: 'Trabajo con horario partido.' },
            { t: "Mon jour de [congé], c'est le mercredi.", es: 'Mi día libre es el miércoles.' },
            { t: 'Le treizième [salaire] est versé en décembre.', es: 'El decimotercer salario se paga en diciembre.' },
            { t: 'Le briefing a lieu à quinze [heures] trente.', es: 'La reunión informativa es a las 15:30.' },
            { t: "Je cherche un poste pour la saison d'[hiver].", es: 'Busco un puesto para la temporada de invierno.' },
            { t: "J'ai de l'expérience dans l'[hôtellerie].", es: 'Tengo experiencia en hostelería.' }
          ]
        }
      ],
      reading: {
        title: 'E-mail: demande de devis pour un mariage',
        icon: '💌',
        text: "Objet : Demande de devis – mariage du 14 juin\nMadame, Monsieur,\nNous souhaitons organiser notre mariage dans votre établissement le samedi 14 juin. Nous attendons environ cent vingt [invités]. La cérémonie aura lieu à seize heures dans le jardin, si la météo le permet. En cas de [pluie], nous aimerions utiliser la grande salle.\nPour l'apéritif, nous souhaitons des produits locaux et des vins de la région. Le repas devrait commencer vers dix-neuf heures trente. Plusieurs invités sont végétariens et deux personnes sont allergiques au [gluten].\nPourriez-vous nous envoyer un [devis] détaillé ainsi que vos conditions d'annulation ? Nous aimerions également savoir si un DJ peut jouer jusqu'à deux heures du [matin].\nDans l'attente de votre réponse, nous vous adressons nos meilleures salutations.\nClaire Morel et Lukas Baumann",
        questions: [
          { q: '¿Cuántos invitados esperan?', options: ['Unos 120', 'Unos 200', 'Unos 50'], a: 0 },
          { q: '¿Dónde será la ceremonia si hace buen tiempo?', options: ['En el jardín', 'En la gran sala', 'En una iglesia'], a: 0 },
          { q: '¿Qué necesidades alimentarias mencionan?', options: ['Vegetarianos y alergia al gluten', 'Veganos y alergia a los frutos secos', 'Ninguna'], a: 0 },
          { q: '¿Qué piden además del presupuesto?', options: ['Las condiciones de cancelación', 'Un plano de mesas', 'Habitaciones gratis'], a: 0 },
          { q: '¿Hasta qué hora querrían música?', options: ['Hasta las 2 de la madrugada', 'Hasta medianoche', 'Hasta las 4 de la madrugada'], a: 0 }
        ]
      }
    }
  ]
};
