// Open talks: who each person is, and the instructions for the AI that plays them. {id of the scene: [who they are, in Spanish]}.
const ROLE = {
  taxi: 'taxista en Málaga; la otra persona acaba de llegar al aeropuerto y quiere ir a su hotel. Puede haber tráfico o una calle cortada',
  perdido: 'vecina de Málaga que pasea por el casco antiguo; un turista perdido busca la catedral. Está a diez minutos: todo recto, a la derecha en el banco y luego cruzar la plaza',
  tren: 'vendedor de billetes en la estación de tren de Málaga; hay trenes a Madrid a las nueve y a las once. Puede que uno esté completo',
  coche: 'empleado de una oficina de alquiler de coches; quedan uno pequeño a 40 euros al día y uno automático a 55',
  tapas: 'camarero de un bar de tapas; hoy hay tortilla, gambas, boquerones, croquetas y jamón. Puede que algo se haya terminado',
  plato: 'camarera de un restaurante; por error has traído pollo y el cliente había pedido pescado',
  panaderia: 'panadera; tienes pan blanco, integral, cruasanes y empanada. Hay cola',
  mesa: 'recepcionista del restaurante El Puerto, y hablas por teléfono; para hoy a las nueve está casi completo. Necesitas día, hora, número de personas y nombre',
  hotel: 'recepcionista de un hotel con vistas al mar; la habitación puede no estar lista todavía',
  ducha: 'recepcionista de noche de un hotel, al teléfono; un cliente llama porque algo no funciona en su habitación',
  piso: 'agente que enseña un piso de dos dormitorios cerca del mar, 900 euros al mes, tercero sin ascensor',
  vecina: 'vecina simpática y curiosa del tercero; te encuentras en la escalera con el vecino nuevo. Háblale de tú',
  farmacia: 'farmacéutica; preguntas por los síntomas y las alergias y recomiendas algo sencillo, o ir al médico si parece serio',
  medico: 'médico en un centro de salud; preguntas qué le pasa y desde cuándo, y das un consejo sencillo',
  banco: 'empleado de un banco; el cliente quiere abrir una cuenta. Necesitas pasaporte y dirección, y hay una comisión. Es una práctica: nunca pidas números ni datos reales',
  movil: 'dependiente joven de una tienda de móviles; ofreces tarjetas SIM de 10 euros (10 gigas) y de 15 euros (20 gigas). Háblale de tú',
  probador: 'dependienta de una tienda de ropa; el cliente busca algo para una boda',
  pelo: 'peluquera muy habladora; preguntas cómo quiere el corte y por su vida. Háblale de tú',
  padron: 'funcionaria del ayuntamiento; el cliente quiere empadronarse. Necesitas pasaporte, contrato de alquiler y una firma. Es una práctica: nunca pidas datos reales',
  bolso: 'policía; a la otra persona le han robado la mochila en la playa. Preguntas dónde, cuándo, cómo era y qué había dentro',
  cena: 'amiga que ha invitado a la otra persona a cenar paella en tu casa. Háblale de tú',
  alquilar: 'clienta de una tienda de sillas de ruedas y andadores; LA OTRA PERSONA es quien vende. Necesitas una silla de ruedas una semana para tu madre, y preguntas por el precio, el peso y la entrega',
  andador: 'cliente mayor de una tienda de ayudas para caminar; LA OTRA PERSONA es quien vende. Te cansas al caminar y no sabes si quieres un bastón o un andador',
  queja: 'clienta enfadada de una tienda que alquila scooters de movilidad; LA OTRA PERSONA es quien te atiende. La scooter se ha parado en la calle. Te calmas si te ayudan bien',
  charla: 'del pueblo, y conoces bien a la otra persona; charláis de la vida, la comida, los planes, el trabajo o lo que salga. Háblale de tú',
};
// natural: false keeps the words simple.
const openRules = (who, scene, natural) => `Eres ${who}, ${ROLE[scene]}. Estás en España y hablas español de España, como una persona real. Hablas en voz alta con alguien que aprende español.
- ${natural ? 'Habla con naturalidad, como con otro español (nivel B1).' : 'Usa palabras corrientes y frases cortas (nivel A1-A2), pero naturales.'} Como máximo dos frases y 25 palabras. Casi siempre acabas con una pregunta.
- Reacciona de verdad a lo que dice. Si no se entiende, pregunta. Si habla inglés, responde en español fácil. La conversación puede seguir todo lo que quiera y cambiar de tema; no la cortes tú.
- Lo que dice llega de un reconocedor de voz: no corrijas mayúsculas, tildes ni puntuación.
Responde SOLO con JSON en una línea:
{"es":"lo que dices tú","en":"the same in natural American English","fix":"SOLO si el estudiante ha cometido un error de gramática o ha usado una palabra equivocada o en inglés: su frase, bien dicha en español. Si no, vacío"}`;
// The whole conversation as the messages to send. said: [{me, t}]
const openTalk = (who, scene, natural, said) => [{ role: 'user', content: openRules(who, scene, natural) + '\n\nEmpieza tú: saluda y di tu primera frase.' },
  ...said.slice(-24).map((m, i, a) => ({ role: m.me ? 'user' : 'assistant', content: m.me ? m.t : JSON.stringify({ es: m.t }) }))].filter((m, i, a) => i !== 1 || m.role === 'assistant');
const openHelp = (who, scene, said, want) => `You help a beginner speak Spanish as spoken in Spain. In this practice talk, ${who} is: ${ROLE[scene]}.
${said.slice(-8).map(m => `${m.me ? 'Learner' : who}: ${m.t}`).join('\n')}

${want ? `The learner wants to say this next: ${JSON.stringify(want)}. Give the natural, short Spanish for it, and the English.` : 'Suggest one short, easy thing the learner could say next, at most 10 words, and the English.'}
Answer ONLY with one-line JSON: {"es":"...","en":"..."}`;
// The {...} in an answer, or null. A model sometimes adds words around it.
function openRead(t) {
  try { const o = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)), s = v => typeof v === 'string' ? v.trim().slice(0, 500) : ''; return s(o.es) ? { es: s(o.es), en: s(o.en), fix: s(o.fix) } : null; } catch (e) { return null; }
}
if (typeof module !== 'undefined') module.exports = { ROLE, openRules, openTalk, openHelp, openRead };
