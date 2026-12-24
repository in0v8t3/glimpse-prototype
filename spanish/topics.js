// Everyday words by topic, in Spain's Spanish: 18 topics of three lessons, six words each.
// Each word: 'Spanish = English' with a picture (an emoji) after | and a note after a second |. Saved progress uses the Spanish text.
const TOPICS = [
 {id:'tiempo', name:'El tiempo', en:'Weather', who:'Andrés', tip:['Hace calor','For the weather, Spanish says it makes heat: hace calor, hace frío, hace sol.'], words:`
hace sol = it’s sunny | ☀️
hace calor = it’s hot | 🥵
hace frío = it’s cold | 🥶
hace viento = it’s windy | 🌬️
está lloviendo = it’s raining | 🌧️
la tormenta = the storm | ⛈️

la primavera = spring | 🌷
el verano = summer | 🏖️
el otoño = fall | 🍂
el invierno = winter | ⛄
la nieve = the snow | ❄️
las nubes = the clouds | ☁️

el paraguas = the umbrella | ☂️
la luna = the moon | 🌙
la estrella = the star | ⭐
la niebla = the fog | 🌫️
el cielo = the sky
hace buen tiempo = the weather is nice`},
 {id:'dias', name:'Los días', en:'Days', who:'Rosa', tip:['Lunes, martes…','Days have no capital letter in Spanish. El lunes means on Monday.'], words:`
lunes = Monday
martes = Tuesday
miércoles = Wednesday
jueves = Thursday
viernes = Friday
sábado = Saturday

domingo = Sunday
hoy = today
ayer = yesterday
la semana = the week
el mes = the month
el año = the year

ahora = now
temprano = early
tarde = late
siempre = always
nunca = never
a veces = sometimes`},
 {id:'numeros', name:'Más números', en:'Bigger numbers', who:'Carmen', tip:['Treinta y dos','From thirty on, join tens and ones with y: treinta y dos is thirty-two.'], words:`
once = eleven
doce = twelve
trece = thirteen
catorce = fourteen
quince = fifteen
dieciséis = sixteen

treinta = thirty
cuarenta = forty
cincuenta = fifty
sesenta = sixty
setenta = seventy
ochenta = eighty

noventa = ninety
cien = a hundred
mil = a thousand
la mitad = half
medio kilo = half a kilo
un par = a pair`},
 {id:'hora', name:'La hora', en:'Telling time', who:'Don Luis', tip:['Son las dos','One o’clock is es la una. Every other hour is son las…'], words:`
¿Qué hora es? = What time is it?
es la una = it’s one o’clock
son las dos = it’s two o’clock
son las tres y media = it’s half past three
son las cuatro y cuarto = it’s a quarter past four
son las cinco menos diez = it’s ten to five

el reloj = the watch | ⌚
el despertador = the alarm clock | ⏰
el minuto = the minute
la hora = the hour
a mediodía = at noon
a medianoche = at midnight

la mañana = the morning
la tarde = the afternoon
la noche = the night
antes = before
después = after
pronto = soon`},
 {id:'meses', name:'Los meses', en:'Months', who:'Lucía', words:`
enero = January
febrero = February
marzo = March
abril = April
mayo = May
junio = June

julio = July
agosto = August
septiembre = September
octubre = October
noviembre = November
diciembre = December

el cumpleaños = the birthday | 🎂
la fiesta = the party | 🎉
la Navidad = Christmas | 🎄
el Año Nuevo = New Year | 🎆
la fecha = the date | 📅
las vacaciones = the vacation | 🏝️`},
 {id:'fruta', name:'La fruta', en:'Fruit and vegetables', who:'Carmen', words:`
la manzana = the apple | 🍎
el plátano = the banana | 🍌
la fresa = the strawberry | 🍓
las uvas = the grapes | 🍇
el limón = the lemon | 🍋
la sandía = the watermelon | 🍉

el tomate = the tomato | 🍅
la cebolla = the onion | 🧅
el ajo = the garlic | 🧄
la patata = the potato | 🥔 | In Latin America, say la papa.
la zanahoria = the carrot | 🥕
la lechuga = the lettuce | 🥬

el pepino = the cucumber | 🥒
el pimiento = the pepper | 🫑
el maíz = the corn | 🌽
las aceitunas = the olives | 🫒
la piña = the pineapple | 🍍
el melocotón = the peach | 🍑 | In Latin America, say el durazno.`},
 {id:'mesa', name:'En la mesa', en:'At the table', who:'Mateo', words:`
la sopa = the soup | 🍲
la carne = the meat | 🥩
el marisco = the seafood | 🦐
la tortilla = the Spanish omelette | 🍳 | In Mexico, a tortilla is a flat corn bread.
las patatas fritas = the French fries | 🍟
el jamón = the ham

la sal = the salt | 🧂
la mantequilla = the butter | 🧈
la miel = the honey | 🍯
el helado = the ice cream | 🍦
el azúcar = the sugar
el aceite = the oil

el cuchillo = the knife | 🔪
la cuchara = the spoon | 🥄
el plato = the plate | 🍽️
el vaso = the glass | 🥛
el tenedor = the fork
la servilleta = the napkin`},
 {id:'ropa', name:'La ropa', en:'Clothes', who:'Lucía', words:`
la camisa = the shirt | 👔
la camiseta = the T-shirt | 👕
los pantalones = the pants | 👖
los zapatos = the shoes | 👞
los calcetines = the socks | 🧦
el vestido = the dress | 👗

la chaqueta = the jacket | 🧥
la gorra = the cap | 🧢
el sombrero = the hat | 👒
las gafas = the glasses | 👓 | In Latin America, say los lentes.
las gafas de sol = the sunglasses | 🕶️
el bañador = the swimsuit | 🩱 | In Latin America, say el traje de baño.

el bolso = the handbag | 👜
la falda = the skirt
el cinturón = the belt
la talla = the size
grande = big
pequeño = small`},
 {id:'compras', name:'Las compras', en:'Shopping', who:'Carmen', words:`
la tienda = the shop | 🏪
el precio = the price | 🏷️
el recibo = the receipt | 🧾
la bolsa = the bag | 🛍️
la oferta = the special offer
barato = cheap

el regalo = the gift | 🎁
las monedas = the coins | 🪙
el cajero = the ATM | 🏧
la caja = the checkout
abierto = open
cerrado = closed

Solo estoy mirando = I’m just looking
¿Puedo probármelo? = Can I try it on?
¿Tiene otro color? = Do you have another color?
¿Hay descuento? = Is there a discount?
Me lo llevo = I’ll take it
Quiero devolverlo = I want to return it`},
 {id:'cuerpo', name:'El cuerpo', en:'The body', who:'Lucía', tip:['Me duele la cabeza','Spanish says the head hurts me. Put any part after me duele.'], words:`
la mano = the hand | ✋
el pie = the foot | 🦶
la pierna = the leg | 🦵
el brazo = the arm | 💪
la cabeza = the head
la espalda = the back

el ojo = the eye | 👁️
la nariz = the nose | 👃
la boca = the mouth | 👄
la oreja = the ear | 👂
los dientes = the teeth | 🦷
el pelo = the hair

el corazón = the heart | ❤️
el dedo = the finger | ☝️
la rodilla = the knee
el estómago = the stomach
el cuello = the neck
la garganta = the throat`},
 {id:'salud', name:'La salud', en:'Health', who:'Lucía', words:`
la fiebre = the fever | 🤒
el resfriado = the cold | 🤧
la pastilla = the pill | 💊
la tos = the cough
el dolor = the pain
la alergia = the allergy

el hospital = the hospital | 🏥
la ambulancia = the ambulance | 🚑
la enfermera = the nurse | 👩‍⚕️
la tirita = the bandage | 🩹 | In Latin America, say la curita.
la receta = the prescription
urgencias = the emergency room

Me siento mal = I feel sick
Estoy mejor = I’m better
Tengo fiebre = I have a fever
Necesito descansar = I need to rest
No puedo respirar = I can’t breathe
Me he caído = I’ve fallen`},
 {id:'hogar', name:'El piso', en:'Around the house', who:'Rosa', words:`
la puerta = the door | 🚪
la cama = the bed | 🛏️
el sofá = the sofa | 🛋️
la cocina = the kitchen
el dormitorio = the bedroom
el salón = the living room

la silla = the chair | 🪑
la llave = the key | 🔑
la ducha = the shower | 🚿
la luz = the light | 💡
la mesa = the table
la nevera = the fridge

el jabón = the soap | 🧼
la basura = the trash | 🗑️
el espejo = the mirror | 🪞
el ascensor = the elevator | 🛗
la escalera = the stairs
la ventana = the window`},
 {id:'ciudad', name:'La ciudad', en:'Around town', who:'Andrés', words:`
el parque = the park | 🌳
el museo = the museum | 🏛️
el puente = the bridge | 🌉
la iglesia = the church | ⛪
la biblioteca = the library | 📚
la plaza = the square

la panadería = the bakery | 🥖
la peluquería = the hair salon | 💈
la gasolinera = the gas station | ⛽
la comisaría = the police station | 🚓
el aparcamiento = the parking lot | 🅿️ | In Latin America, say el estacionamiento.
el ayuntamiento = the town hall

el semáforo = the traffic light | 🚦
la esquina = the corner
la acera = the sidewalk
todo recto = straight ahead
enfrente = across the street
al final de la calle = at the end of the street`},
 {id:'viaje', name:'De viaje', en:'Travel', who:'Andrés', words:`
el avión = the plane | ✈️
el tren = the train | 🚆
el barco = the boat | ⛴️
la bicicleta = the bicycle | 🚲
la maleta = the suitcase | 🧳
el mapa = the map | 🗺️

el billete = the ticket | 🎫 | In Latin America, say el boleto.
la entrada = the entrance
la salida = the exit
la llegada = the arrival
el retraso = the delay
la puerta de embarque = the boarding gate

el asiento = the seat | 💺
el andén = the platform
la aduana = customs
ida y vuelta = round trip
solo ida = one way
¿A qué hora sale? = What time does it leave?`},
 {id:'gente', name:'La gente', en:'People', who:'Rosa', words:`
el abuelo = the grandfather | 👴
la abuela = the grandmother | 👵
el hermano = the brother
la hermana = the sister
el primo = the cousin
los padres = the parents

el hombre = the man | 👨
la mujer = the woman | 👩
el niño = the boy | 👦
la niña = the girl | 👧
el bebé = the baby | 👶
el amigo = the friend

la esposa = the wife
el marido = the husband
el vecino = the neighbor
la gente = the people
joven = young
mayor = older`},
 {id:'describir', name:'¿Cómo es?', en:'Describing', who:'Mateo', tip:['Cansado, cansada','Words ending in -o change to -a for a woman or a la word: un coche nuevo, una casa nueva.'], words:`
feliz = happy | 😀
triste = sad | 😢
cansado = tired | 😴
enfadado = angry | 😠 | In Latin America, say enojado.
nervioso = nervous | 😬
aburrido = bored | 🥱

alto = tall
bajo = short
bonito = pretty
feo = ugly
nuevo = new
viejo = old

rápido = fast | 🐇
lento = slow | 🐢
fácil = easy
difícil = difficult
limpio = clean
sucio = dirty`},
 {id:'colores', name:'Los colores', en:'Colors and animals', who:'Mateo', words:`
rojo = red | 🔴
azul = blue | 🔵
verde = green | 🟢
amarillo = yellow | 🟡
negro = black | ⚫
blanco = white | ⚪

marrón = brown | 🟤
morado = purple | 🟣
rosa = pink
gris = gray
claro = light in color
oscuro = dark

el perro = the dog | 🐶
el gato = the cat | 🐱
el pájaro = the bird | 🐦
el caballo = the horse | 🐴
la vaca = the cow | 🐮
el pez = the fish (alive) | 🐟`},
 {id:'negocio', name:'El negocio', en:'Your own business', who:'Don Luis', words:`
el cliente = the customer
el pedido = the order
la entrega = the delivery
el pago = the payment
la factura = the invoice
el contrato = the contract

la batería = the battery | 🔋
la rueda = the wheel
el freno = the brake
la rampa = the ramp
la reparación = the repair
la garantía = the warranty

Es muy ligero = It’s very light
Se puede plegar = It folds up
Se lo explico = I’ll explain it to you
Lo entregamos mañana = We deliver it tomorrow
Tiene un año de garantía = It has a one-year warranty
¿Quiere sentarse? = Would you like to sit down?`}
].map(t => ({ ...t, id: 't_' + t.id, words: t.words.trim().split('\n\n').map(l => l.split('\n').map(x => {
  const [both, pc, note] = x.split('|').map(y => y.trim()), [es, en] = both.split(' = ');
  return { id: es.toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''), es, en, pc, note };
})) }));
if (typeof module !== 'undefined') module.exports = TOPICS;
