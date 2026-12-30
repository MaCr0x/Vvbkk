// Músculos, zonas, material y ejercicios. Textos y referencias propios.
const MUSCLES={pecho:'Pecho',dorsal:'Dorsales',espalda:'Espalda alta',lumbar:'Lumbares',hombroA:'Hombro frontal',hombroL:'Hombro lateral',hombroP:'Hombro posterior',biceps:'Bíceps',triceps:'Tríceps',antebrazo:'Antebrazo',abdomen:'Abdomen',oblicuo:'Oblicuos',cuadriceps:'Cuádriceps',isquio:'Isquios',gluteo:'Glúteos',aductor:'Aductores',gemelo:'Gemelos'};
const GROUPS={Pecho:['pecho'],Espalda:['dorsal','espalda','lumbar'],Hombros:['hombroA','hombroL','hombroP'],Brazos:['biceps','triceps','antebrazo'],Core:['abdomen','oblicuo'],Piernas:['cuadriceps','isquio','gluteo','aductor','gemelo']};
const EQUIP={bb:'Barra y discos',rk:'Rack o soportes',bn:'Banco',db:'Mancuernas',cb:'Poleas',mc:'Máquinas',pu:'Barra de dominadas',dp:'Paralelas',bd:'Bandas elásticas',kb:'Kettlebell'};
const PLACES={gym:['Gimnasio completo',Object.keys(EQUIP)],small:['Gimnasio pequeño',['db','bn','cb','pu']],home:['Casa con mancuernas',['db','bn']],park:['Parque y barras',['pu','dp']],none:['Solo mi cuerpo',[]]};
// Técnica por patrón: [preparación, ejecución, errores]
const CUES={
squat:['Pies a la anchura de los hombros, puntas algo abiertas y todo el pie apoyado.','Coge aire, aprieta el abdomen y baja llevando cadera y rodillas a la vez. Sube empujando el suelo.','Talones que se levantan, rodillas que se meten hacia dentro o espalda que se redondea abajo.'],
hinge:['Pies bajo la cadera, peso pegado al cuerpo y espalda larga.','Lleva la cadera hacia atrás con las rodillas poco flexionadas. Vuelve apretando glúteos, sin echarte atrás al final.','Redondear la espalda, separar el peso de las piernas o convertirlo en una sentadilla.'],
hpush:['Omóplatos juntos y abajo, pies firmes y muñecas rectas.','Baja con control hasta el pecho, con los codos a media altura, y empuja sin perder la posición de los hombros.','Rebotar en el pecho, abrir los codos del todo o despegar la cadera.'],
incpush:['Banco entre 20 y 35 grados, omóplatos juntos.','Baja hacia la parte alta del pecho y empuja en línea vertical.','Inclinar demasiado el banco: el trabajo pasa al hombro.'],
vpush:['De pie o sentado, costillas abajo y glúteos apretados.','Empuja por delante de la cara y termina con el peso sobre la cabeza. Baja hasta la barbilla.','Arquear la zona lumbar para compensar o cortar la bajada.'],
hpull:['Torso firme y hombros lejos de las orejas.','Empieza juntando los omóplatos y lleva los codos hacia atrás. Aguanta un instante y vuelve despacio.','Tirar con impulso del cuerpo o encoger los hombros.'],
vpull:['Agarre algo más ancho que los hombros, pecho alto.','Lleva los codos hacia las costillas hasta que la barra llegue a la barbilla. Estira por completo al volver.','Balancearse, tirar solo con los brazos o hacer medio recorrido.'],
lunge:['Da un paso que te deje bajar recto y reparte el peso en el pie de delante.','Baja hasta que la rodilla trasera quede cerca del suelo y sube empujando con el talón delantero.','Paso muy corto, tronco que cae o rodilla que se va hacia dentro.'],
legcurl:['Ajusta el apoyo justo encima del talón y pega la cadera.','Flexiona las rodillas del todo y vuelve en dos o tres segundos.','Levantar la cadera o soltar el peso de golpe.'],
legext:['Rodillas alineadas con el eje y espalda apoyada.','Estira hasta arriba, aprieta un segundo y baja con control.','Dar patadas o despegarse del asiento.'],
glute:['Pies apoyados a la anchura de la cadera y barbilla recogida.','Sube la cadera hasta alinear tronco y muslos, aprieta arriba y baja sin descansar del todo.','Terminar arqueando la zona lumbar o empujar con la punta del pie.'],
calf:['Apoya la parte delantera del pie y deja libre el talón.','Baja hasta notar estiramiento, para un segundo y sube todo lo que puedas.','Rebotar o quedarse a mitad de recorrido.'],
side:['Codos algo flexionados y hombros relajados.','Eleva hacia los lados, guiando con el codo, hasta la altura del hombro. Baja despacio.','Usar impulso o subir encogiendo el trapecio.'],
rear:['Pecho estable y codos algo flexionados.','Abre los brazos hacia atrás pensando en separar las manos, no en juntar los omóplatos.','Usar demasiado peso y acabar haciendo un remo.'],
bi:['Codos pegados al cuerpo y muñecas firmes.','Flexiona sin mover los hombros y baja hasta estirar casi del todo.','Balancear el tronco o adelantar los codos.'],
tri:['Codos quietos, apuntando siempre al mismo sitio.','Estira por completo, aprieta y vuelve controlando hasta notar estiramiento.','Abrir los codos o mover los hombros para ayudarte.'],
fly:['Codos algo flexionados y pecho alto.','Abre hasta notar estiramiento cómodo y cierra como si abrazaras.','Doblar los codos y convertirlo en un press, o bajar más de lo que controlas.'],
core:['Costillas abajo y zona lumbar controlada.','Muévete despacio soltando el aire en el esfuerzo. La tensión está en el abdomen, no en el cuello.','Tirar del cuello, usar inercia o aguantar la respiración.'],
trap:['Peso a los lados y brazos largos.','Sube los hombros en vertical, para un segundo y baja despacio.','Hacer círculos con los hombros o doblar los codos.'],
adduct:['Espalda apoyada y recorrido cómodo.','Junta las piernas con control y vuelve despacio.','Abrir más de lo que controlas o rebotar.'],
fore:['Antebrazos apoyados o brazos firmes.','Mueve solo la muñeca, o sujeta el peso sin que se abra la mano.','Acortar el recorrido o usar demasiado peso.']};
// nombre|patrón|principal|secundarios|material|referencia|tipo|nombre en inglés
// tipo: w peso total, d peso por mancuerna, b0.65 fracción del peso corporal, t segundos. "!" = nivel medio o más
const EX_RAW=`
Press de banca|hpush|pecho|triceps,hombroA|bb rk bn|1.45|w|Bench Press
Press de banca con mancuernas|hpush|pecho|triceps,hombroA|db bn|0.58|d|Bench Press Dumbbell
Press de pecho en máquina|hpush|pecho|triceps,hombroA|mc|1.45|w|Chest Press
Press de suelo con mancuernas|hpush|pecho|triceps|db|0.52|d|Floor Press
Flexiones|hpush|pecho|triceps,hombroA,abdomen||1.15|b0.65|Push Up
Flexiones con rodillas apoyadas|hpush|pecho|triceps||0.85|b0.5|Knee Push Up
Flexiones con pies elevados!|hpush|pecho|hombroA,triceps||1.2|b0.75|Decline Push Up
Fondos en paralelas!|hpush|pecho|triceps,hombroA|dp|1.6|b1|Chest Dip
Press declinado!|hpush|pecho|triceps|bb rk bn|1.5|w|Decline Bench Press
Press en Smith|hpush|pecho|triceps,hombroA|mc bn|1.45|w|Bench Press Smith Machine
Press inclinado con mancuernas|incpush|pecho|hombroA,triceps|db bn|0.5|d|Incline Bench Press Dumbbell
Press inclinado con barra|incpush|pecho|hombroA,triceps|bb rk bn|1.2|w|Incline Bench Press
Press inclinado en máquina|incpush|pecho|hombroA,triceps|mc|1.25|w|Incline Chest Press
Press inclinado en Smith|incpush|pecho|hombroA,triceps|mc bn|1.25|w|Incline Bench Press Smith Machine
Cruce de poleas|fly|pecho|hombroA|cb|0.32|d|Cable Crossover
Aperturas en máquina|fly|pecho|hombroA|mc|1.05|w|Pec Deck
Aperturas con mancuernas|fly|pecho|hombroA|db bn|0.28|d|Chest Fly Dumbbell
Cruce de polea baja a alta|fly|pecho|hombroA|cb|0.26|d|Low Cable Fly Crossovers
Aperturas con banda|fly|pecho|hombroA|bd|0.35|w|Chest Fly Band
Jalón al pecho|vpull|dorsal|biceps,espalda|cb|1.15|w|Lat Pulldown
Dominadas!|vpull|dorsal|biceps,espalda|pu|1.45|b1|Pull Up
Dominadas supinas!|vpull|dorsal|biceps|pu|1.5|b1|Chin Up
Dominadas neutras!|vpull|dorsal|biceps,espalda|pu|1.48|b1|Pull Up Neutral Grip
Dominadas asistidas con banda|vpull|dorsal|biceps|pu bd|1.0|b0.7|Pull Up Assisted
Dominadas negativas|vpull|dorsal|biceps|pu|1.15|b1|Negative Pull Up
Jalón con agarre estrecho|vpull|dorsal|biceps|cb|1.2|w|Lat Pulldown Close Grip
Jalón en máquina|vpull|dorsal|biceps,espalda|mc|1.2|w|Lat Pulldown Machine
Jalón con brazos rectos|vpull|dorsal|triceps|cb|0.6|w|Straight Arm Lat Pulldown
Pulóver con mancuerna|vpull|dorsal|pecho|db bn|0.55|w|Pullover Dumbbell
Jalón con banda|vpull|dorsal|biceps|bd|0.7|w|Lat Pulldown Band
Remo con barra|hpull|espalda|dorsal,biceps,lumbar|bb|1.2|w|Bent Over Row
Remo con mancuerna a una mano|hpull|dorsal|espalda,biceps|db|0.6|w|Dumbbell Row
Remo sentado en polea|hpull|espalda|dorsal,biceps|cb|1.2|w|Seated Cable Row
Remo en máquina|hpull|espalda|dorsal,biceps|mc|1.25|w|Seated Row Machine
Remo con pecho apoyado|hpull|espalda|dorsal,hombroP|db bn|0.48|d|Chest Supported Incline Row
Remo en barra T|hpull|espalda|dorsal,biceps|bb|1.1|w|T Bar Row
Remo Pendlay!|hpull|espalda|dorsal,lumbar|bb|1.15|w|Pendlay Row
Remo invertido|hpull|espalda|dorsal,biceps|pu|1.05|b0.6|Inverted Row
Remo con banda|hpull|espalda|dorsal,biceps|bd|0.7|w|Seated Row Band
Remo con toalla en puerta|hpull|espalda|biceps,dorsal||0.75|b0.4|Towel Row
Press militar|vpush|hombroA|triceps,hombroL|bb|0.88|w|Overhead Press
Press de hombro con mancuernas|vpush|hombroA|triceps,hombroL|db|0.37|d|Shoulder Press Dumbbell
Press de hombro en máquina|vpush|hombroA|triceps,hombroL|mc|0.95|w|Shoulder Press Machine
Press Arnold|vpush|hombroA|hombroL,triceps|db|0.32|d|Arnold Press
Press con kettlebell|vpush|hombroA|triceps|kb|0.38|w|Kettlebell Shoulder Press
Flexiones en pica|vpush|hombroA|triceps||0.95|b0.55|Pike Pushup
Flexiones haciendo el pino!|vpush|hombroA|triceps||1.15|b0.95|Handstand Push Up
Press de hombro con banda|vpush|hombroA|triceps|bd|0.5|w|Shoulder Press Band
Elevaciones laterales|side|hombroL|hombroP|db|0.18|d|Lateral Raise
Elevación lateral en polea|side|hombroL||cb|0.17|w|Lateral Raise Cable
Elevación lateral en máquina|side|hombroL||mc|0.65|w|Lateral Raise Machine
Elevación lateral con banda|side|hombroL||bd|0.2|w|Lateral Raise Band
Remo al mentón en polea|side|hombroL|espalda|cb|0.65|w|Upright Row Cable
Elevación frontal|side|hombroA||db|0.2|d|Front Raise
Pájaros con mancuernas|rear|hombroP|espalda|db|0.18|d|Rear Delt Reverse Fly
Pájaros en máquina|rear|hombroP|espalda|mc|0.8|w|Rear Delt Reverse Fly Machine
Tirón a la cara|rear|hombroP|espalda|cb|0.55|w|Face Pull
Separación de banda|rear|hombroP|espalda|bd|0.3|w|Band Pullaparts
Ángeles boca abajo|rear|hombroP|espalda,lumbar||0.5|b0.25|Reverse Snow Angel
Encogimientos con mancuernas|trap|espalda|antebrazo|db|0.65|d|Shrug Dumbbell
Encogimientos con barra|trap|espalda|antebrazo|bb|1.8|w|Shrug
Curl con barra|bi|biceps|antebrazo|bb|0.65|w|Bicep Curl Barbell
Curl con mancuernas|bi|biceps|antebrazo|db|0.28|d|Bicep Curl Dumbbell
Curl inclinado|bi|biceps||db bn|0.23|d|Seated Incline Curl
Curl martillo|bi|biceps|antebrazo|db|0.3|d|Hammer Curl
Curl en polea|bi|biceps|antebrazo|cb|0.62|w|Bicep Curl Cable
Curl predicador|bi|biceps||bb bn|0.55|w|Preacher Curl
Curl en máquina|bi|biceps||mc|0.6|w|Bicep Curl Machine
Curl concentrado|bi|biceps||db|0.25|w|Concentration Curl
Curl con banda|bi|biceps|antebrazo|bd|0.4|w|Bicep Curl Band
Curl isométrico con toalla|bi|biceps|antebrazo||60|t|Towel Curl Hold
Extensión de tríceps en polea|tri|triceps||cb|0.6|w|Triceps Pushdown
Extensión con cuerda|tri|triceps||cb|0.5|w|Triceps Rope Pushdown
Extensión sobre la cabeza en polea|tri|triceps||cb|0.5|w|Overhead Triceps Extension Cable
Extensión sobre la cabeza con mancuerna|tri|triceps||db|0.42|w|Triceps Extension Dumbbell
Press francés|tri|triceps||bb bn|0.6|w|Skullcrusher
Press de banca cerrado|tri|triceps|pecho|bb rk bn|1.25|w|Bench Press Close Grip
Extensión de tríceps en máquina|tri|triceps||mc|0.75|w|Triceps Extension Machine
Flexiones diamante|tri|triceps|pecho||1.1|b0.65|Diamond Push Up
Fondos entre bancos|tri|triceps|pecho|bn|1.0|b0.5|Bench Dip
Extensión de tríceps con banda|tri|triceps||bd|0.4|w|Triceps Extension Band
Sentadilla|squat|cuadriceps|gluteo,aductor,lumbar|bb rk|1.9|w|Squat
Sentadilla frontal!|squat|cuadriceps|gluteo,abdomen|bb rk|1.5|w|Front Squat
Prensa de piernas|squat|cuadriceps|gluteo,aductor|mc|3.4|w|Leg Press
Sentadilla hack|squat|cuadriceps|gluteo|mc|2.2|w|Hack Squat
Sentadilla en Smith|squat|cuadriceps|gluteo|mc|1.8|w|Squat Smith Machine
Sentadilla goblet|squat|cuadriceps|gluteo,abdomen|db|0.65|w|Goblet Squat
Sentadilla goblet con kettlebell|squat|cuadriceps|gluteo|kb|0.62|w|Kettlebell Goblet Squat
Sentadilla con peso corporal|squat|cuadriceps|gluteo||1.25|b0.7|Squat Bodyweight
Sentadilla a una pierna!|squat|cuadriceps|gluteo||1.1|b0.85|Pistol Squat
Sentadilla isométrica en pared|squat|cuadriceps|gluteo||150|t|Wall Sit
Sentadilla búlgara|lunge|cuadriceps|gluteo,aductor|db bn|0.42|d|Bulgarian Split Squat
Zancadas con mancuernas|lunge|cuadriceps|gluteo|db|0.42|d|Lunge Dumbbell
Zancadas con barra|lunge|cuadriceps|gluteo|bb|1.1|w|Lunge Barbell
Zancadas hacia atrás|lunge|gluteo|cuadriceps||1.2|b0.7|Reverse Lunge
Subidas al cajón|lunge|cuadriceps|gluteo|db bn|0.38|d|Step Up
Peso muerto rumano|hinge|isquio|gluteo,lumbar|bb|1.8|w|Romanian Deadlift
Peso muerto!|hinge|isquio|gluteo,lumbar,espalda|bb|2.3|w|Deadlift
Peso muerto sumo!|hinge|gluteo|aductor,isquio,cuadriceps|bb|2.3|w|Sumo Deadlift
Peso muerto rumano con mancuernas|hinge|isquio|gluteo,lumbar|db|0.72|d|Romanian Deadlift Dumbbell
Peso muerto a una pierna|hinge|isquio|gluteo|db|0.5|w|Single Leg Romanian Deadlift
Balanceo con kettlebell|hinge|gluteo|isquio,lumbar|kb|0.75|w|Kettlebell Swing
Tirón de polea entre piernas|hinge|gluteo|isquio|cb|1.0|w|Cable Pull Through
Hiperextensiones|hinge|lumbar|gluteo,isquio|mc|0.95|b0.55|Back Extension
Buenos días sin peso|hinge|isquio|lumbar||0.9|b0.5|Good Morning Bodyweight
Superman|hinge|lumbar|gluteo||120|t|Superman
Empuje de cadera con barra|glute|gluteo|isquio|bb bn|2.3|w|Hip Thrust
Empuje de cadera en máquina|glute|gluteo|isquio|mc|2.4|w|Hip Thrust Machine
Empuje de cadera con mancuerna|glute|gluteo|isquio|db|0.9|w|Hip Thrust Dumbbell
Puente de glúteos|glute|gluteo|isquio||1.0|b0.55|Glute Bridge
Puente a una pierna|glute|gluteo|isquio||1.15|b0.7|Single Leg Glute Bridge
Patada de glúteo en polea|glute|gluteo||cb|0.4|w|Cable Glute Kickback
Abducción de cadera en máquina|glute|gluteo||mc|1.3|w|Hip Abduction
Curl femoral tumbado|legcurl|isquio|gemelo|mc|0.85|w|Lying Leg Curl
Curl femoral sentado|legcurl|isquio|gemelo|mc|1.0|w|Seated Leg Curl
Curl femoral con mancuerna|legcurl|isquio||db bn|0.4|w|Leg Curl Dumbbell
Curl nórdico!|legcurl|isquio|gluteo||1.0|b0.65|Nordic Hamstrings Curls
Curl femoral deslizante|legcurl|isquio|gluteo||0.95|b0.45|Sliding Leg Curl
Extensión de cuádriceps|legext|cuadriceps||mc|1.25|w|Leg Extension
Extensión nórdica inversa!|legext|cuadriceps||1.05|b0.6|Reverse Nordic
Aducción en máquina|adduct|aductor||mc|1.3|w|Hip Adduction
Plancha Copenhague!|adduct|aductor|oblicuo|bn|60|t|Copenhagen Plank
Sentadilla cosaca|adduct|aductor|cuadriceps||1.0|b0.6|Cossack Squat
Gemelo de pie en máquina|calf|gemelo||mc|1.9|w|Standing Calf Raise Machine
Gemelo sentado|calf|gemelo||mc|1.2|w|Seated Calf Raise
Gemelo en prensa|calf|gemelo||mc|2.8|w|Calf Press
Gemelo con mancuernas|calf|gemelo||db|0.6|d|Standing Calf Raise Dumbbell
Gemelo a una pierna|calf|gemelo||1.6|b1|Single Leg Standing Calf Raise
Encogimiento abdominal en polea|core|abdomen||cb|0.95|w|Cable Crunch
Elevación de piernas colgado!|core|abdomen|oblicuo|pu|0.75|b0.4|Hanging Leg Raise
Elevación de rodillas colgado|core|abdomen||pu|0.6|b0.3|Hanging Knee Raise
Encogimiento abdominal|core|abdomen|||0.6|b0.3|Crunch
Encogimiento en máquina|core|abdomen||mc|0.9|w|Crunch Machine
Plancha|core|abdomen|oblicuo,lumbar||180|t|Plank
Plancha lateral|core|oblicuo|abdomen||110|t|Side Plank
Bicho muerto|core|abdomen|||0.55|b0.25|Dead Bug
Elevación de piernas tumbado|core|abdomen|||0.65|b0.32|Lying Leg Raise
Giro ruso|core|oblicuo|abdomen|db|0.35|w|Russian Twist
Leñador en polea|core|oblicuo|abdomen|cb|0.5|w|Cable Woodchopper
Curl de muñeca|fore|antebrazo||db|0.28|d|Wrist Curl
Paseo del granjero|fore|antebrazo|espalda,abdomen|db|90|t|Farmers Walk
Colgarse de la barra|fore|antebrazo|dorsal|pu|120|t|Dead Hang`;
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const BASE_EX=EX_RAW.trim().split('\n').map(l=>{
  const p=l.split('|');let n=p[0],adv=n.endsWith('!');if(adv)n=n.slice(0,-1);
  const en=p.pop(),t=p.pop(),std=+p.pop();
  return {id:slug(n),name:n,adv,slot:p[1],main:p[2],sec:(p[3]||'').split(',').filter(Boolean),need:(p[4]||'').split(' ').filter(Boolean),std,type:t[0],bw:t[0]==='b'?+t.slice(1):0,en};
});
// Ocho rangos propios, con los colores de los discos de halterofilia
const RANKS=[['Barra',0,'#8A979F'],['Blanco',25,'#DDE3E6'],['Verde',40,'#2E9E5B'],['Amarillo',55,'#F2C230'],['Azul',70,'#2F6FD0'],['Rojo',85,'#D8343F'],['Negro',100,'#262D33'],['Oro',118,'#C9962B']];
const SLOTS_ES={squat:'Sentadilla',hinge:'Bisagra de cadera',hpush:'Empuje horizontal',incpush:'Empuje inclinado',vpush:'Empuje vertical',hpull:'Remo',vpull:'Tirón vertical',lunge:'Zancada',legcurl:'Curl femoral',legext:'Extensión de rodilla',glute:'Glúteo',calf:'Gemelo',side:'Hombro lateral',rear:'Hombro posterior',bi:'Bíceps',tri:'Tríceps',fly:'Apertura',core:'Core',trap:'Trapecio',adduct:'Aductor',fore:'Antebrazo'};
const DAYS={
fullA:['Cuerpo entero A','squat hpush hpull hinge side core bi tri'],fullB:['Cuerpo entero B','hinge vpull incpush lunge rear calf tri bi'],fullC:['Cuerpo entero C','lunge vpush hpull glute fly core bi calf'],
upA:['Torso A','hpush hpull vpush vpull side tri bi fly'],upB:['Torso B','vpull incpush hpull fly rear bi tri side'],
lowA:['Pierna A','squat hinge legext legcurl calf core adduct'],lowB:['Pierna B','hinge lunge glute legcurl calf core legext'],
push:['Empujes','hpush vpush incpush side tri fly tri'],pushB:['Empujes B','incpush hpush side fly tri vpush side'],pull:['Tirones','vpull hpull rear bi hpull bi trap'],pullB:['Tirones B','hpull vpull rear bi vpull fore bi'],
legG:['Glúteo y pierna','glute squat hinge lunge glute calf core']};
const SPLITS={2:['fullA','fullB'],3:['fullA','fullB','fullC'],4:['upA','lowA','upB','lowB'],5:['upA','lowA','push','pull','lowB'],6:['push','pull','lowA','pushB','pullB','lowB']};
const PROGRAMS=[
['Primeras semanas','Tres sesiones cortas para aprender los movimientos sin prisa.',{days:3,goal:'musculo',level:1,minutes:45,place:'gym'}],
['Dos días bien hechos','Todo el cuerpo en dos sesiones, para semanas con poco tiempo.',{days:2,goal:'musculo',level:1,minutes:60,place:'gym'}],
['Torso y pierna','Cuatro días. Cada músculo trabaja dos veces por semana.',{days:4,goal:'musculo',level:2,minutes:75,place:'gym'}],
['Cinco días variados','Mezcla torso, pierna, empujes y tirones.',{days:5,goal:'musculo',level:2,minutes:75,place:'gym'}],
['Empuje, tirón y pierna','Seis días para quien ya entrena con constancia.',{days:6,goal:'musculo',level:3,minutes:75,place:'gym'}],
['Fuerza en básicos','Pocas repeticiones y descansos largos en los ejercicios grandes.',{days:4,goal:'fuerza',level:2,minutes:75,place:'gym'}],
['Glúteo y pierna','Cuatro días con más trabajo de tren inferior.',{days:4,goal:'musculo',level:2,minutes:60,place:'gym',split:['legG','upA','lowB','legG']}],
['Gimnasio pequeño','Mancuernas, polea y barra de dominadas.',{days:4,goal:'musculo',level:2,minutes:60,place:'small'}],
['Mancuernas en casa','Un banco y dos mancuernas bastan.',{days:3,goal:'musculo',level:1,minutes:45,place:'home'}],
['Parque de barras','Dominadas, fondos y peso corporal.',{days:3,goal:'musculo',level:2,minutes:60,place:'park'}],
['Sin material','Para la habitación, un viaje o una semana sin gimnasio.',{days:3,goal:'salud',level:1,minutes:30,place:'none'}]];
