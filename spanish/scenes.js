// Real-life conversations, in Spain's Spanish. Each scene has five moments; a moment with a >> line has two versions, picked at random, so a scene changes each time.
// # id | title | who you talk to | the situation, in English
// > what they say = English      >> another version of the same moment
// + a fitting answer = English / what they say back = English      - an answer that doesn't fit = English
// Keep ids: saved progress uses them.
const SCENES = `
@ Getting around
# taxi | A taxi from the airport | Andrés | You just landed in Málaga. Get to your hotel.
> Buenas tardes. ¿Adónde vamos? = Good afternoon. Where are we going?
+ Al hotel Miramar, por favor. = To the Miramar hotel, please. / Muy bien, lo conozco. = Very good, I know it.
+ Al centro, por favor. = Downtown, please. / Perfecto, son veinte minutos. = Perfect, it’s twenty minutes.
- Son las tres y media. = It’s half past three.
>> ¡Hola! ¿Le ayudo con las maletas? = Hello! Can I help you with the suitcases?
+ Sí, por favor. Solo tengo una. = Yes, please. I only have one. / Muy bien, al maletero. = Very good, into the trunk.
+ No, gracias. No pesa mucho. = No, thank you. It isn’t heavy. / Como quiera. Suba, por favor. = As you like. Get in, please.
- Sí, con leche y sin azúcar. = Yes, with milk and no sugar.
> ¿Es su primera vez en Málaga? = Is it your first time in Málaga?
+ Sí, es mi primera vez. = Yes, it’s my first time. / Le va a gustar mucho. = You’re going to like it a lot.
+ No, ya conozco la ciudad. = No, I already know the city. / Entonces ya sabe dónde comer bien. = Then you already know where to eat well.
- No, prefiero pagar en efectivo. = No, I prefer to pay in cash.
> Hay mucho tráfico. ¿Tiene prisa? = There’s a lot of traffic. Are you in a hurry?
+ No, no tengo prisa. = No, I’m in no hurry. / Mejor así. Vamos tranquilos. = Better that way. We’ll take it easy.
+ Sí, me esperan a las cinco. = Yes, they’re expecting me at five. / Entonces voy por otra calle. = Then I’ll take another street.
- Sí, es una ciudad pequeña. = Yes, it’s a small city.
>> ¿Quiere el aire acondicionado? = Would you like the air conditioning?
+ Sí, hace mucho calor. = Yes, it’s very hot. / Ahora mismo lo pongo. = I’ll turn it on right now.
+ No, así estoy bien. = No, I’m fine like this. / Vale, abro un poco la ventana. = OK, I’ll open the window a little.
- Sí, al lado de la playa. = Yes, next to the beach.
> Ya hemos llegado. Son veinticinco euros. = We’ve arrived. It’s twenty-five euros.
+ ¿Puedo pagar con tarjeta? = Can I pay by card? / Sí, claro. Aquí la pone. = Yes, of course. You put it here.
+ Aquí tiene, treinta. = Here you are, thirty. / Gracias. Su cambio, cinco euros. = Thank you. Your change, five euros.
- No, no es mi hotel de siempre. = No, it’s not my usual hotel.
> ¿Necesita un recibo? = Do you need a receipt?
+ Sí, por favor. = Yes, please. / Aquí lo tiene. ¡Buen viaje! = Here it is. Have a good trip!
+ No hace falta, gracias. = No need, thank you. / De nada. ¡Que disfrute! = You’re welcome. Enjoy!
- Sí, vivo muy cerca. = Yes, I live very near.

# perdido | Lost in the old town | Lucía | You can’t find the cathedral and your phone is dead. Ask someone.
> Hola, ¿busca algo? = Hello, are you looking for something?
+ Sí, busco la catedral. = Yes, I’m looking for the cathedral. / Ah, no está lejos. = Ah, it’s not far.
+ Perdone, ¿dónde está la catedral? = Excuse me, where is the cathedral? / Está a diez minutos. = It’s ten minutes away.
- Sí, trabajo en un hotel. = Yes, I work in a hotel.
> Siga todo recto y gire a la derecha en el banco. = Go straight ahead and turn right at the bank.
+ ¿A la derecha en el banco? = Right at the bank? / Exacto, a la derecha. = Exactly, to the right.
+ ¿Está lejos el banco? = Is the bank far? / No, a dos calles de aquí. = No, two streets from here.
- No, no tengo dinero en el banco. = No, I have no money in the bank.
>> Cruce la plaza y coja la segunda calle a la izquierda. = Cross the square and take the second street on the left.
+ ¿La segunda a la izquierda? = The second on the left? / Eso es. Muy bien. = That’s it. Very good.
+ ¿Puede repetirlo, por favor? = Can you repeat it, please? / Sí: la plaza, y la segunda a la izquierda. = Yes: the square, and the second on the left.
- ¿La segunda planta a la derecha? = The second floor on the right?
> ¿Va a pie o quiere coger el autobús? = Are you walking or do you want to take the bus?
+ Prefiero ir a pie. = I’d rather walk. / Buena idea. El paseo es muy bonito. = Good idea. The walk is very pretty.
+ ¿Qué autobús va a la catedral? = Which bus goes to the cathedral? / El número tres, en esa parada. = Number three, at that stop.
- Voy a comer un bocadillo. = I’m going to eat a sandwich.
> La catedral cierra a las seis. = The cathedral closes at six.
+ ¿Qué hora es ahora? = What time is it now? / Son las cuatro. Tiene tiempo. = It’s four. You have time.
+ Entonces voy ahora. = Then I’ll go now. / Sí, mejor ahora. = Yes, better now.
- Yo ceno a las nueve. = I have dinner at nine.
>> ¿Tiene un mapa? = Do you have a map?
+ No, y mi móvil no tiene batería. = No, and my phone has no battery. / No se preocupe, es muy fácil. = Don’t worry, it’s very easy.
+ Sí, aquí. ¿Dónde estamos? = Yes, here. Where are we? / Estamos aquí, en la plaza. = We’re here, in the square.
- Sí, tengo un perro. = Yes, I have a dog.
> ¿Lo tiene claro? = Is that clear?
+ Sí, muchas gracias por su ayuda. = Yes, thank you very much for your help. / De nada. ¡Suerte! = You’re welcome. Good luck!
+ Creo que sí. Muy amable. = I think so. Very kind. / No hay de qué. = Don’t mention it.
- Sí, de color blanco. = Yes, white in color.

# tren | Buying a train ticket | Don Luis | You want to go from Málaga to Madrid tomorrow.
> Buenos días. ¿Adónde quiere viajar? = Good morning. Where do you want to travel?
+ A Madrid, por favor. = To Madrid, please. / Muy bien, a Madrid. = Very good, to Madrid.
+ Quiero un billete para Madrid. = I want a ticket to Madrid. / Perfecto. Vamos a ver. = Perfect. Let’s see.
- Me gusta mucho viajar. = I like traveling a lot.
> ¿Para qué día? = For what day?
+ Para mañana por la mañana. = For tomorrow morning. / Hay uno a las nueve y otro a las once. = There’s one at nine and another at eleven.
+ Para el viernes. = For Friday. / El viernes hay muchos trenes. = On Friday there are many trains.
- Para mi hermana. = For my sister.
> ¿Solo ida o ida y vuelta? = One way or round trip?
+ Solo ida, por favor. = One way, please. / De acuerdo, solo ida. = All right, one way.
+ Ida y vuelta. Vuelvo el domingo. = Round trip. I come back on Sunday. / Muy bien, vuelta el domingo. = Very good, back on Sunday.
- Solo, sin leche. = Black, without milk.
>> El tren directo es más caro. ¿Cuál prefiere? = The direct train is more expensive. Which do you prefer?
+ El directo, por favor. = The direct one, please. / Muy bien. Tarda dos horas y media. = Very good. It takes two and a half hours.
+ El más barato. = The cheapest one. / Vale. Tarda cuatro horas. = OK. It takes four hours.
- Prefiero el pescado. = I prefer the fish.
> ¿Ventana o pasillo? = Window or aisle?
+ Ventana, por favor. = Window, please. / Asiento doce, ventana. = Seat twelve, window.
+ Me da igual. = I don’t mind. / Entonces, pasillo. Asiento número siete. = Then aisle. Seat number seven.
- La ventana está cerrada. = The window is closed.
>> ¿Me deja su pasaporte? = May I have your passport?
+ Sí, aquí tiene. = Yes, here you are. / Gracias, un momento. = Thank you, one moment.
+ Un momento, está en la maleta. = One moment, it’s in the suitcase. / Tranquilo, sin prisa. = Relax, no hurry.
- No, yo no conduzco. = No, I don’t drive.
> Aquí está su billete. = Here is your ticket.
+ ¿De qué andén sale? = Which platform does it leave from? / Del andén cuatro. ¡Buen viaje! = From platform four. Have a good trip!
+ Gracias. ¿A qué hora llega? = Thank you. What time does it arrive? / Llega a las once y media. = It arrives at half past eleven.
- Aquí está mi casa. = Here is my house.

# coche | Renting a car | Mateo | You want a small car for the weekend.
> Hola, buenos días. ¿Tiene reserva? = Hello, good morning. Do you have a reservation?
+ Sí, a nombre de Sam. = Yes, under the name Sam. / Aquí está, perfecto. = Here it is, perfect.
+ No, no tengo reserva. = No, I don’t have a reservation. / No pasa nada, hay coches libres. = No problem, there are cars available.
- Sí, una mesa para dos. = Yes, a table for two.
> ¿Qué tipo de coche busca? = What kind of car are you looking for?
+ Un coche pequeño, por favor. = A small car, please. / Tengo uno muy cómodo. = I have a very comfortable one.
+ Uno automático, si es posible. = An automatic one, if possible. / Sí, me queda uno. = Yes, I have one left.
- Busco a mi hijo. = I’m looking for my son.
>> ¿Cuántas personas son? = How many people are you?
+ Somos dos. = There are two of us. / Entonces, uno pequeño. = Then, a small one.
+ Somos cuatro, con maletas. = There are four of us, with suitcases. / Necesitan uno más grande. = You need a bigger one.
- Son cuatro euros. = It’s four euros.
> ¿Hasta qué día lo necesita? = Until what day do you need it?
+ Hasta el domingo. = Until Sunday. / Muy bien, tres días. = Very good, three days.
+ Solo para hoy. = Just for today. / Entonces, antes de las ocho. = Then, before eight.
- Hasta la playa. = As far as the beach.
> Son cuarenta euros al día, con seguro. = It’s forty euros a day, with insurance.
+ ¿Qué incluye el seguro? = What does the insurance include? / Todo, menos las ruedas. = Everything except the tires.
+ De acuerdo, me lo llevo. = All right, I’ll take it. / ¡Estupendo! Firme aquí. = Great! Sign here.
- Mi hermano tiene cuarenta años. = My brother is forty.
>> ¿Me enseña su carné de conducir? = Can you show me your driver’s license?
+ Claro, aquí lo tiene. = Of course, here it is. / Gracias. Todo en orden. = Thank you. All in order.
+ ¿Vale el de Estados Unidos? = Is the one from the United States OK? / Sí, con el permiso internacional. = Yes, with the international permit.
- No, no me gusta conducir de noche. = No, I don’t like driving at night.
> Devuélvalo con el depósito lleno, por favor. = Please return it with a full tank.
+ Entendido. ¿Dónde hay una gasolinera? = Understood. Where is there a gas station? / Hay una en la esquina. = There’s one on the corner.
+ Muy bien, sin problema. = Very good, no problem. / Aquí tiene las llaves. = Here are the keys.
- El vaso está lleno. = The glass is full.

@ Food and drink
# tapas | At the tapas bar | Mateo | You’re hungry and you don’t know what to order.
> ¡Buenas! ¿Qué te pongo de beber? = Hi! What can I get you to drink?
+ Una cerveza, por favor. = A beer, please. / ¡Marchando! = Coming right up!
+ Agua con gas, por favor. = Sparkling water, please. / Muy bien, con hielo y limón. = Very good, with ice and lemon.
- Una camisa blanca, por favor. = A white shirt, please.
> ¿Vas a comer algo? = Are you going to eat something?
+ Sí. ¿Qué me recomiendas? = Yes. What do you recommend? / La tortilla está recién hecha. = The omelette is freshly made.
+ Sí, tengo mucha hambre. = Yes, I’m very hungry. / Entonces te traigo la carta. = Then I’ll bring you the menu.
- Sí, hace mucho viento. = Yes, it’s very windy.
>> Hoy tenemos gambas y boquerones. = Today we have shrimp and anchovies.
+ Las gambas, por favor. = The shrimp, please. / Buena elección. Son de aquí. = Good choice. They’re local.
+ ¿Qué son los boquerones? = What are boquerones? / Un pescado pequeño, muy rico. = A small fish, very tasty.
- Hoy tenemos clase. = We have class today.
> ¿Tienes alguna alergia? = Do you have any allergies?
+ No, como de todo. = No, I eat everything. / ¡Así me gusta! = That’s what I like!
+ Sí, a los frutos secos. = Yes, to nuts. / Gracias por avisar. = Thank you for letting me know.
- Sí, tengo dos hermanas. = Yes, I have two sisters.
>> ¿Una tapa o una ración? = A small plate or a large one?
+ Una tapa, es para mí. = A small one, it’s for me. / Vale, una tapa. = OK, a small one.
+ Una ración para compartir. = A large one to share. / Perfecto, con dos tenedores. = Perfect, with two forks.
- Una habitación para dos. = A room for two.
> ¿Qué tal todo? = How is everything?
+ Está riquísimo. = It’s delicious. / ¡Me alegro mucho! = I’m very glad!
+ Muy bien. ¿Me pones otra? = Very good. Can I have another? / ¡Claro, ahora mismo! = Of course, right away!
- Todo recto, por favor. = Straight ahead, please.
> ¿Te traigo la cuenta? = Shall I bring you the bill?
+ Sí, cuando puedas. = Yes, when you can. / Son doce euros con cincuenta. = It’s twelve fifty.
+ Todavía no. Un café solo, por favor. = Not yet. A black coffee, please. / Muy bien, un café solo. = Very good, a black coffee.
- Sí, tráeme una toalla. = Yes, bring me a towel.

# plato | The wrong dish | Carmen | You ordered fish, and something else arrived.
> Aquí tiene, el pollo con patatas. = Here you are, the chicken with potatoes.
+ Perdone, yo he pedido el pescado. = Excuse me, I ordered the fish. / ¡Ay, lo siento mucho! = Oh, I’m so sorry!
+ Creo que no es mi plato. = I think it’s not my dish. / ¿No? A ver, un momento. = No? Let’s see, one moment.
- Sí, mi primo vive en el campo. = Yes, my cousin lives in the country.
> ¿Se lo cambio ahora mismo? = Shall I change it right now?
+ Sí, por favor. = Yes, please. / Tarda diez minutos. = It takes ten minutes.
+ No se preocupe, me quedo con el pollo. = Don’t worry, I’ll keep the chicken. / Es usted muy amable. = You’re very kind.
- No, no tengo cambio. = No, I don’t have change.
>> ¿Puede esperar un poco? = Can you wait a little?
+ Sí, no hay problema. = Yes, no problem. / Gracias por su paciencia. = Thank you for your patience.
+ ¿Cuánto tiempo, más o menos? = How long, more or less? / Unos diez minutos. = About ten minutes.
- Sí, la espero en el aeropuerto. = Yes, I’ll wait for you at the airport.
> ¿Le traigo algo mientras espera? = Shall I bring you something while you wait?
+ Un poco de pan, por favor. = A little bread, please. / Y unas aceitunas. Invita la casa. = And some olives. On the house.
+ No, gracias. Estoy bien. = No, thank you. I’m fine. / Vuelvo enseguida. = I’ll be right back.
- Un billete de autobús, por favor. = A bus ticket, please.
> Ahora sí, el pescado. ¿Está bien hecho? = Now then, the fish. Is it well cooked?
+ Sí, está perfecto. = Yes, it’s perfect. / ¡Qué bien! Que aproveche. = Great! Enjoy your meal.
+ Está un poco frío. = It’s a little cold. / Se lo caliento ahora mismo. = I’ll heat it up right now.
- Sí, está a la izquierda. = Yes, it’s on the left.
>> ¿Quiere algo de postre? = Would you like something for dessert?
+ Sí, un helado de limón. = Yes, a lemon ice cream. / Muy fresco, buena idea. = Very fresh, good idea.
+ No, ya no puedo más. = No, I can’t eat any more. / ¡Ja, ja! Le entiendo. = Ha ha! I understand.
- Sí, algo de ropa. = Yes, some clothes.
> Le he quitado las bebidas de la cuenta. = I’ve taken the drinks off the bill.
+ Muchas gracias, qué detalle. = Thank you very much, how thoughtful. / Es lo mínimo. ¡Vuelva pronto! = It’s the least I can do. Come back soon!
+ No hacía falta, pero gracias. = There was no need, but thank you. / Gracias a usted por entenderlo. = Thank you for understanding.
- Mi cuenta está en otro banco. = My account is at another bank.

# panaderia | At the bakery | Carmen | Buy bread for the week. There’s a line.
> ¿Quién es el último? = Who is last in line?
+ Soy yo. = I am. / Vale, yo voy después. = OK, I’m after you.
+ Creo que es esa señora. = I think it’s that lady. / Ah, gracias. = Ah, thank you.
- Es el último día del mes. = It’s the last day of the month.
>> Siguiente. ¿Qué le pongo? = Next. What can I get you?
+ Una barra de pan, por favor. = A loaf of bread, please. / ¿Normal o integral? = Regular or whole wheat?
+ Dos barras, por favor. = Two loaves, please. / Muy bien, recién salidas. = Very good, fresh from the oven.
- Me pongo el abrigo. = I’m putting on my coat.
> Tenemos pan integral y pan blanco. = We have whole wheat bread and white bread.
+ El integral, por favor. = The whole wheat, please. / Es el más sano. = It’s the healthiest.
+ El blanco. ¿Está recién hecho? = The white one. Is it freshly made? / Sí, de hace media hora. = Yes, from half an hour ago.
- El coche blanco es mío. = The white car is mine.
> ¿Se lo corto? = Shall I slice it?
+ Sí, córtelo, por favor. = Yes, slice it, please. / Muy bien, un momento. = Very good, one moment.
+ No, entero, gracias. = No, whole, thank you. / Perfecto, entero. = Perfect, whole.
- Sí, llevo el pelo corto. = Yes, I have short hair.
> ¿Algo más? Hay cruasanes. = Anything else? There are croissants.
+ Sí, póngame dos. = Yes, give me two. / Dos cruasanes. Muy bien. = Two croissants. Very good.
+ Nada más, gracias. = Nothing else, thank you. / De acuerdo. = All right.
- Sí, hay una farmacia. = Yes, there’s a pharmacy.
>> ¿Quiere una bolsa? Son diez céntimos. = Do you want a bag? It’s ten cents.
+ No, traigo la mía. = No, I brought my own. / ¡Muy bien hecho! = Well done!
+ Sí, una grande. = Yes, a big one. / Aquí la tiene. = Here it is.
- Sí, son las diez. = Yes, it’s ten o’clock.
> Son tres euros con veinte. = It’s three twenty.
+ Aquí tiene. = Here you are. / Gracias. ¡Hasta mañana! = Thank you. See you tomorrow!
+ ¿Abren los domingos? = Are you open on Sundays? / Sí, hasta las dos. = Yes, until two.
- Tengo tres hijos. = I have three children.

# mesa | Booking a table by phone | Lucía | Call a restaurant and book dinner. It’s harder on the phone.
> Restaurante El Puerto, ¿dígame? = El Puerto restaurant, hello?
+ Hola, quiero reservar una mesa. = Hello, I want to book a table. / Claro. ¿Para qué día? = Of course. For what day?
+ Buenas tardes. ¿Tienen mesa para hoy? = Good afternoon. Do you have a table for today? / Sí, nos queda alguna. = Yes, we have a few left.
- Hola, quiero comprar una mesa de madera. = Hello, I want to buy a wooden table.
> ¿Para cuántas personas? = For how many people?
+ Para dos personas. = For two people. / Muy bien, dos. = Very good, two.
+ Somos seis. = There are six of us. / Seis, entonces una mesa grande. = Six, then a big table.
- Para tres noches. = For three nights.
> ¿A qué hora les viene bien? = What time is good for you?
+ A las nueve. = At nine. / A las nueve está perfecto. = Nine is perfect.
+ ¿Puede ser a las ocho? = Can it be at eight? / La cocina abre a las ocho y media. = The kitchen opens at half past eight.
- Hace tres horas. = Three hours ago.
>> A las nueve está completo. ¿A las diez? = Nine is full. How about ten?
+ A las diez está bien. = Ten is fine. / Perfecto, a las diez. = Perfect, at ten.
+ Es muy tarde. ¿Y mañana? = It’s very late. What about tomorrow? / Mañana a las nueve, sí. = Tomorrow at nine, yes.
- El museo está completo. = The museum is full.
> ¿A qué nombre? = Under what name?
+ A nombre de Sam. = Under the name Sam. / ¿Cómo se escribe? = How do you spell it?
+ Sam. Ese, a, eme. = Sam. S, A, M. / Muy bien, ya lo tengo. = Very good, I’ve got it.
- El nombre de mi perro es Max. = My dog’s name is Max.
>> ¿Me da un teléfono, por favor? = Can you give me a phone number, please?
+ Sí, es un número de Estados Unidos. = Yes, it’s a United States number. / No pasa nada, dígame. = No problem, go ahead.
+ Prefiero dar mi correo. = I’d rather give my email. / También vale. = That works too.
- Sí, le doy mi teléfono viejo. = Yes, I’ll give you my old phone.
> ¿Prefieren terraza o interior? = Do you prefer the terrace or inside?
+ Terraza, si hace bueno. = Terrace, if the weather is good. / Anotado. ¡Les esperamos! = Noted. We look forward to seeing you!
+ Dentro, por favor. = Inside, please. / Muy bien. ¡Hasta luego! = Very good. See you later!
- Prefiero el tren. = I prefer the train.

@ A place to stay
# hotel | Checking in | Lucía | You arrive at the hotel, tired.
> Bienvenido. ¿Tiene una reserva? = Welcome. Do you have a reservation?
+ Sí, para tres noches. = Yes, for three nights. / Aquí está. Habitación doble. = Here it is. Double room.
+ Sí, aquí tiene mi pasaporte. = Yes, here is my passport. / Gracias, un momento. = Thank you, one moment.
- Sí, tengo un resfriado. = Yes, I have a cold.
> Su habitación está en la cuarta planta. = Your room is on the fourth floor.
+ ¿Hay ascensor? = Is there an elevator? / Sí, al fondo a la derecha. = Yes, at the end on the right.
+ ¿Tiene vistas al mar? = Does it have a sea view? / Sí, y un balcón pequeño. = Yes, and a small balcony.
- Las plantas necesitan agua. = The plants need water.
>> La habitación no está lista todavía. = The room isn’t ready yet.
+ ¿Puedo dejar las maletas aquí? = Can I leave the suitcases here? / Claro, las guardamos nosotros. = Of course, we’ll keep them.
+ ¿Cuándo va a estar lista? = When will it be ready? / En media hora, más o menos. = In half an hour, more or less.
- Mi hija es muy lista. = My daughter is very clever.
> El desayuno es de siete a diez. = Breakfast is from seven to ten.
+ ¿Está incluido? = Is it included? / Sí, está incluido. = Yes, it’s included.
+ ¿Dónde se sirve? = Where is it served? / En la primera planta. = On the first floor.
- Me levanto a las siete. = I get up at seven.
>> ¿Necesita aparcamiento? = Do you need parking?
+ Sí, tengo un coche. = Yes, I have a car. / Son quince euros al día. = It’s fifteen euros a day.
+ No, he venido en taxi. = No, I came by taxi. / Muy bien. = Very good.
- Sí, necesito una tirita. = Yes, I need a bandage.
> Aquí tiene la llave y la clave del wifi. = Here’s the key and the wifi password.
+ Gracias. ¿A qué hora es la salida? = Thank you. What time is checkout? / A las doce. = At twelve.
+ ¿Puede escribir la clave? = Can you write down the password? / Sí, está en la tarjeta. = Yes, it’s on the card.
- Gracias, la sopa está rica. = Thank you, the soup is tasty.
> ¿Algo más? = Anything else?
+ ¿Hay un restaurante cerca? = Is there a restaurant nearby? / Sí, uno muy bueno enfrente. = Yes, a very good one across the street.
+ No, eso es todo. = No, that’s all. / Buenas noches y que descanse. = Good night, and rest well.
- Sí, un kilo de tomates. = Yes, a kilo of tomatoes.

# ducha | A problem in your room | Don Luis | There’s no hot water. Call reception.
> Recepción, buenas noches. = Reception, good evening.
+ Buenas noches. Tengo un problema. = Good evening. I have a problem. / Dígame, ¿qué ocurre? = Tell me, what’s happening?
+ Hola, no hay agua caliente. = Hello, there’s no hot water. / Vaya, lo siento mucho. = Oh, I’m very sorry.
- Buenas noches. El mar está tranquilo. = Good evening. The sea is calm.
> ¿En qué habitación está? = Which room are you in?
+ En la cuatrocientos dos. = In four oh two. / De acuerdo, cuarta planta. = All right, fourth floor.
+ Estoy en la habitación diez. = I’m in room ten. / Muy bien, la diez. = Very good, ten.
- Estoy en España desde enero. = I’ve been in Spain since January.
> ¿Es la ducha o el lavabo? = Is it the shower or the sink?
+ Es la ducha. = It’s the shower. / Ya veo. Voy a avisar al técnico. = I see. I’ll let the technician know.
+ Las dos cosas. = Both. / Entonces es la caldera. = Then it’s the boiler.
- Es la oficina. = It’s the office.
>> ¿Funciona bien todo lo demás? = Is everything else working well?
+ No, tampoco funciona la luz. = No, the light doesn’t work either. / Lo miramos también. = We’ll look at that too.
+ Sí, lo demás está bien. = Yes, the rest is fine. / Me alegro. = I’m glad.
- Sí, trabajo muy bien. = Yes, I work very well.
> Puede ir alguien en diez minutos. ¿Le viene bien? = Someone can go in ten minutes. Is that good for you?
+ Sí, perfecto. Aquí espero. = Yes, perfect. I’ll wait here. / Muy bien, ahora va. = Very good, they’re on their way.
+ Ahora no. Mejor mañana. = Not now. Better tomorrow. / Mañana a las nueve, entonces. = Tomorrow at nine, then.
- Sí, vengo de muy lejos. = Yes, I come from very far away.
>> Si quiere, le cambio de habitación. = If you like, I can change your room.
+ Sí, por favor. Es lo mejor. = Yes, please. That’s best. / Le subo la llave nueva. = I’ll bring up the new key.
+ No, prefiero quedarme aquí. = No, I’d rather stay here. / Entonces mando al técnico. = Then I’ll send the technician.
- No, no cambio dinero. = No, I don’t change money.
> Disculpe las molestias. = Sorry for the trouble.
+ No pasa nada. Gracias. = It’s all right. Thank you. / Gracias a usted. Buenas noches. = Thank you. Good night.
+ Gracias por la ayuda. = Thank you for the help. / Para eso estamos. = That’s what we’re here for.
- Me molesta el zapato. = My shoe bothers me.

# piso | Viewing an apartment | Rosa | You want to rent a place near the sea.
> Hola, ¿viene a ver el piso? = Hello, have you come to see the apartment?
+ Sí, tengo cita a las cinco. = Yes, I have an appointment at five. / Muy puntual. Pase, pase. = Very punctual. Come in, come in.
+ Sí, hemos hablado por teléfono. = Yes, we spoke on the phone. / ¡Ah, sí! Adelante. = Oh, yes! Come in.
- Sí, vengo a ver al médico. = Yes, I’ve come to see the doctor.
> Este es el salón. Tiene mucha luz. = This is the living room. It gets a lot of light.
+ Me gusta mucho. = I like it a lot. / Por la tarde da el sol. = It gets sun in the afternoon.
+ ¿Cuántos dormitorios hay? = How many bedrooms are there? / Hay dos, y un baño. = There are two, and a bathroom.
- No, pesa muy poco. = No, it weighs very little.
> El alquiler son novecientos euros al mes. = The rent is nine hundred euros a month.
+ ¿Están incluidos los gastos? = Are the bills included? / El agua sí, la luz no. = Water yes, electricity no.
+ Es un poco caro para mí. = It’s a little expensive for me. / Podemos hablarlo. = We can talk about it.
- Sí, novecientos gramos. = Yes, nine hundred grams.
>> Está en un tercero sin ascensor. = It’s on the third floor with no elevator.
+ No me importa, me gusta caminar. = I don’t mind, I like to walk. / ¡Así está en forma! = That keeps you fit!
+ Eso es un problema para mí. = That’s a problem for me. / Tengo otro en un bajo. = I have another on the ground floor.
- Es mi tercer café de hoy. = It’s my third coffee today.
> ¿Cuándo quiere entrar a vivir? = When do you want to move in?
+ El primer día del mes. = The first day of the month. / Perfecto, está libre. = Perfect, it’s free.
+ Lo antes posible. = As soon as possible. / Puede ser la semana que viene. = It can be next week.
- Vivo con mi perro desde siempre. = I’ve always lived with my dog.
>> ¿Tiene animales? = Do you have pets?
+ No, no tengo. = No, I don’t. / Muy bien. = Very good.
+ Sí, un perro pequeño. = Yes, a small dog. / Si es tranquilo, no hay problema. = If it’s calm, no problem.
- Sí, me gustan los museos. = Yes, I like museums.
> ¿Qué le parece? = What do you think?
+ Me lo quedo. = I’ll take it. / ¡Qué bien! Preparo el contrato. = Great! I’ll prepare the contract.
+ Necesito pensarlo un poco. = I need to think about it a little. / Claro. Llámeme mañana. = Of course. Call me tomorrow.
- Me parezco a mi padre. = I look like my father.

# vecina | Meeting a neighbor | Carmen | You just moved in. A neighbor says hello on the stairs.
> ¡Hola! ¿Eres el vecino nuevo? = Hello! Are you the new neighbor?
+ Sí, vivo en el segundo. = Yes, I live on the second floor. / ¡Yo en el tercero! Soy Carmen. = I’m on the third! I’m Carmen.
+ Sí, acabo de llegar. Mucho gusto. = Yes, I just arrived. Nice to meet you. / Encantada. Yo soy Carmen. = Delighted. I’m Carmen.
- Sí, el coche es nuevo. = Yes, the car is new.
> ¿De dónde eres? = Where are you from?
+ Soy de Estados Unidos. = I’m from the United States. / ¡Qué lejos! ¿Y te gusta España? = So far! And do you like Spain?
+ De muy lejos, de América. = From very far, from America. / Pues hablas muy bien. = Well, you speak very well.
- Voy al supermercado. = I’m going to the supermarket.
> ¿Necesitas algo para la casa? = Do you need anything for the house?
+ Sí, ¿dónde hay un supermercado? = Yes, where is there a supermarket? / En la esquina. Cierra a las nueve. = On the corner. It closes at nine.
+ No, gracias. Ya tengo todo. = No, thank you. I already have everything. / Si necesitas algo, llama a mi puerta. = If you need anything, knock on my door.
- No, mi casa es blanca. = No, my house is white.
>> La basura se baja por la noche. = The trash goes down at night.
+ ¿A partir de qué hora? = From what time? / Desde las ocho. = From eight.
+ Gracias, no lo sabía. = Thank you, I didn’t know. / Nadie lo sabe al principio. = Nobody knows at first.
- La noche es muy bonita. = The night is very pretty.
> ¿Te hace ruido mi perro? = Does my dog bother you with noise?
+ No, para nada. = No, not at all. / ¡Menos mal! = Thank goodness!
+ Un poco, por la mañana. = A little, in the morning. / Lo siento, es muy joven. = I’m sorry, he’s very young.
- Sí, mi perro come pescado. = Yes, my dog eats fish.
>> ¿Vives con tu familia? = Do you live with your family?
+ No, vivo solo. = No, I live alone. / Aquí nunca vas a estar solo. = Here you’ll never be alone.
+ Sí, somos dos en casa. = Yes, there are two of us at home. / ¡Qué bien! Quiero conocerla. = How nice! I want to meet them.
- No, mi familia cocina bien. = No, my family cooks well.
> El sábado hay una fiesta en la plaza. ¿Vienes? = On Saturday there’s a party in the square. Are you coming?
+ ¡Sí, me encantaría! = Yes, I’d love to! / ¡Genial! A las nueve. = Great! At nine.
+ El sábado no puedo, lo siento. = I can’t on Saturday, I’m sorry. / No pasa nada, otro día. = No problem, another day.
- La plaza está detrás del banco. = The square is behind the bank.

@ Health and errands
# farmacia | At the pharmacy | Lucía | You have a sore throat.
> Hola, ¿qué le pasa? = Hello, what’s wrong?
+ Me duele la garganta. = My throat hurts. / ¿Desde cuándo? = Since when?
+ Tengo mucha tos. = I have a bad cough. / ¿Es una tos seca? = Is it a dry cough?
- Me gusta la montaña. = I like the mountains.
> ¿Tiene fiebre? = Do you have a fever?
+ No, no tengo fiebre. = No, I don’t have a fever. / Entonces es un resfriado. = Then it’s a cold.
+ Un poco, por la noche. = A little, at night. / Si sube, vaya al médico. = If it goes up, go to the doctor.
- No, no tengo frío en el coche. = No, I’m not cold in the car.
>> ¿Es alérgico a algún medicamento? = Are you allergic to any medicine?
+ No, a ninguno. = No, none. / Perfecto. = Perfect.
+ Sí, a la penicilina. = Yes, to penicillin. / Muy importante. Esto no lleva. = Very important. This has none.
- Sí, a las ocho y media. = Yes, at half past eight.
> Tome una pastilla cada ocho horas. = Take one pill every eight hours.
+ ¿Antes o después de comer? = Before or after eating? / Después de comer, mejor. = After eating is better.
+ ¿Durante cuántos días? = For how many days? / Durante cinco días. = For five days.
- Tomo el autobús a las ocho. = I take the bus at eight.
> También tengo un jarabe muy bueno. = I also have a very good syrup.
+ Vale, me llevo el jarabe. = OK, I’ll take the syrup. / Dos cucharadas al día. = Two spoonfuls a day.
+ No, solo las pastillas. = No, just the pills. / Como prefiera. = As you prefer.
- El jardín es muy bonito. = The garden is very pretty.
>> Para eso necesita una receta. = For that you need a prescription.
+ ¿Dónde hay un médico cerca? = Where is there a doctor nearby? / El centro de salud está enfrente. = The health center is across the street.
+ ¿Tiene algo sin receta? = Do you have something without a prescription? / Sí, esto le va a ayudar. = Yes, this will help you.
- Mi receta lleva huevos. = My recipe has eggs.
> Son ocho euros. Que se mejore. = It’s eight euros. Get well soon.
+ Muchas gracias. Adiós. = Thank you very much. Goodbye. / Adiós, cuídese. = Goodbye, take care.
+ ¿Puedo pagar con tarjeta? = Can I pay by card? / Sí, sin problema. = Yes, no problem.
- Gracias, mejoro mi casa. = Thank you, I’m improving my house.

# medico | At the doctor | Don Luis | Your back has hurt for a few days.
> Siéntese. ¿Qué le ocurre? = Have a seat. What’s the matter?
+ Me duele mucho la espalda. = My back hurts a lot. / ¿Arriba o abajo? = High or low?
+ No me encuentro bien. = I don’t feel well. / Cuénteme, ¿qué le duele? = Tell me, what hurts?
- Me siento en la silla azul. = I sit in the blue chair.
> ¿Desde cuándo le duele? = How long has it hurt?
+ Desde hace tres días. = For three days. / ¿Ha levantado algo pesado? = Have you lifted something heavy?
+ Desde ayer por la noche. = Since last night. / Entonces es reciente. = Then it’s recent.
- Desde mi casa al hospital. = From my house to the hospital.
> ¿Le duele aquí, cuando toco? = Does it hurt here, when I touch?
+ Sí, ahí me duele mucho. = Yes, it hurts a lot there. / Es un músculo. No es grave. = It’s a muscle. It’s not serious.
+ No, un poco más abajo. = No, a little lower. / Aquí, ya veo. = Here, I see.
- No, toco la guitarra. = No, I play the guitar.
>> ¿Toma algún medicamento? = Do you take any medicine?
+ Sí, para la tensión. = Yes, for blood pressure. / Lo tengo en cuenta. = I’ll keep it in mind.
+ No, ninguno. = No, none. / Muy bien. = Very good.
- Sí, tomo el sol en verano. = Yes, I sunbathe in summer.
> Tiene que descansar unos días. = You have to rest a few days.
+ ¿Puedo trabajar? = Can I work? / Sí, pero sin levantar peso. = Yes, but without lifting weight.
+ ¿Puedo caminar? = Can I walk? / Sí, caminar es muy bueno. = Yes, walking is very good.
- La tienda cierra a mediodía. = The shop closes at noon.
>> ¿Trabaja muchas horas sentado? = Do you work sitting for many hours?
+ Sí, todo el día con el ordenador. = Yes, all day at the computer. / Levántese cada hora. = Get up every hour.
+ No, camino bastante. = No, I walk quite a lot. / Eso ayuda mucho. = That helps a lot.
- Sí, son muchas horas de avión. = Yes, it’s many hours by plane.
> Si no mejora, vuelva el lunes. = If it doesn’t get better, come back on Monday.
+ De acuerdo. Gracias, doctor. = All right. Thank you, doctor. / De nada. Cuídese. = You’re welcome. Take care.
+ ¿Necesito una cita? = Do I need an appointment? / Sí, pídala en la entrada. = Yes, ask for one at the entrance.
- El lunes vuelvo de París. = On Monday I get back from Paris.

# banco | Opening a bank account | Andrés | You need a Spanish account to pay the rent.
> Buenos días. ¿En qué puedo ayudarle? = Good morning. How can I help you?
+ Quiero abrir una cuenta. = I want to open an account. / Muy bien. Siéntese, por favor. = Very good. Have a seat, please.
+ Necesito una cuenta para el alquiler. = I need an account for the rent. / Claro, es muy fácil. = Of course, it’s very easy.
- Quiero abrir la ventana. = I want to open the window.
> ¿Es usted residente en España? = Are you a resident of Spain?
+ No, todavía no. = No, not yet. / Hay una cuenta para no residentes. = There’s an account for non-residents.
+ Sí, desde este año. = Yes, since this year. / Perfecto, necesito su NIE. = Perfect, I need your NIE number.
- No, soy vegetariano. = No, I’m a vegetarian.
> ¿Tiene el pasaporte y un justificante de domicilio? = Do you have your passport and proof of address?
+ Sí, aquí está todo. = Yes, it’s all here. / Estupendo, hago una copia. = Great, I’ll make a copy.
+ Solo tengo el pasaporte. = I only have the passport. / Puede traer el resto mañana. = You can bring the rest tomorrow.
- No, no tengo miedo. = No, I’m not afraid.
>> ¿Va a recibir dinero del extranjero? = Are you going to receive money from abroad?
+ Sí, todos los meses. = Yes, every month. / La comisión es muy baja. = The fee is very low.
+ A veces. ¿Cuánto cuesta? = Sometimes. How much does it cost? / Cinco euros cada vez. = Five euros each time.
- Sí, recibo muchas visitas. = Yes, I get a lot of visitors.
> La cuenta cuesta tres euros al mes. = The account costs three euros a month.
+ ¿Hay una cuenta gratis? = Is there a free account? / Sí, por internet. = Yes, online.
+ Está bien, de acuerdo. = That’s fine, all right. / Entonces, firme aquí. = Then sign here.
- La cuenta, por favor, camarero. = The bill, please, waiter.
>> ¿Quiere también una tarjeta? = Would you like a card too?
+ Sí, de débito. = Yes, a debit one. / Le llega en una semana. = It will arrive in a week.
+ No, por ahora no. = No, not for now. / Puede pedirla otro día. = You can ask for it another day.
- Sí, una tarjeta de cumpleaños. = Yes, a birthday card.
> Ya está. ¿Tiene alguna pregunta? = All done. Do you have any questions?
+ ¿Hay una aplicación para el móvil? = Is there an app for my phone? / Sí, y está en inglés también. = Yes, and it’s in English too.
+ No, todo está claro. Gracias. = No, everything is clear. Thank you. / A usted. Que tenga un buen día. = Thank you. Have a good day.
- Sí, una cerveza fría. = Yes, a cold beer.

# movil | A Spanish phone number | Mateo | You need a SIM card with data.
> Hola, ¿te puedo ayudar? = Hello, can I help you?
+ Sí, necesito una tarjeta SIM. = Yes, I need a SIM card. / ¿De contrato o de prepago? = Contract or prepaid?
+ Quiero un número español. = I want a Spanish number. / Muy fácil. Te explico. = Very easy. I’ll explain.
- Sí, busco un libro para mi hija. = Yes, I’m looking for a book for my daughter.
> ¿Cuántos gigas necesitas? = How many gigabytes do you need?
+ Veinte gigas está bien. = Twenty gigabytes is fine. / Son quince euros al mes. = It’s fifteen euros a month.
+ No lo sé. Uso mucho el mapa. = I don’t know. I use the map a lot. / Con veinte tienes de sobra. = Twenty is more than enough.
- Necesito veinte naranjas. = I need twenty oranges.
> ¿Vas a llamar a Estados Unidos? = Are you going to call the United States?
+ Sí, a mi familia. = Yes, my family. / Esta tarifa incluye llamadas. = This plan includes calls.
+ No, uso internet para eso. = No, I use the internet for that. / Mejor, sale más barato. = Better, it works out cheaper.
- Sí, me llamo igual que mi padre. = Yes, I have the same name as my father.
>> ¿Tu móvil está libre? = Is your phone unlocked?
+ Sí, está libre. = Yes, it’s unlocked. / Perfecto, entonces funciona. = Perfect, then it will work.
+ No estoy seguro. = I’m not sure. / Lo probamos aquí. = We’ll try it here.
- No, hoy estoy ocupado. = No, I’m busy today.
> Necesito tu pasaporte para registrarla. = I need your passport to register it.
+ Aquí lo tienes. = Here it is. / Gracias, es un minuto. = Thank you, it’s just a minute.
+ ¿Vale una foto del pasaporte? = Is a photo of the passport OK? / No, tiene que ser el original. = No, it has to be the original.
- Mi avión sale a las seis. = My plane leaves at six.
>> ¿Te la pongo yo? = Shall I put it in for you?
+ Sí, por favor. = Yes, please. / Ya está. Tienes cobertura. = Done. You have a signal.
+ No, ya lo hago yo. = No, I’ll do it myself. / Vale, el código está aquí. = OK, the code is here.
- Sí, me la como fría. = Yes, I eat it cold.
> ¿Alguna otra cosa? ¿Una funda? = Anything else? A case?
+ Sí, una negra. = Yes, a black one. / Diez euros más. = Ten euros more.
+ No, eso es todo. = No, that’s all. / ¡Pues listo! Hasta luego. = All set then! See you later.
- Sí, otra cuchara. = Yes, another spoon.

# probador | Buying clothes | Carmen | You need something for a wedding.
> Buenas tardes. ¿Le atienden? = Good afternoon. Is someone helping you?
+ No. Busco algo para una boda. = No. I’m looking for something for a wedding. / ¡Qué bonito! ¿Qué estilo le gusta? = How lovely! What style do you like?
+ Solo estoy mirando, gracias. = I’m just looking, thank you. / Muy bien, aquí estoy. = Very good, I’m right here.
- Sí, tengo dos tiendas. = Yes, I have two tents.
> ¿Qué talla usa? = What size do you wear?
+ La grande, creo. = Large, I think. / Pruebe esta, a ver. = Try this one, let’s see.
+ No sé mi talla en España. = I don’t know my size in Spain. / No se preocupe, la miramos. = Don’t worry, we’ll check it.
- Uso gafas para leer. = I use glasses to read.
> ¿Cómo le queda? = How does it fit?
+ Me queda muy bien. = It fits me very well. / Sí, está hecho para usted. = Yes, it’s made for you.
+ Me queda un poco pequeño. = It’s a little small on me. / Le traigo una talla más. = I’ll bring you a size up.
- Me quedo en casa. = I’m staying home.
>> Lo tenemos en azul y en gris. = We have it in blue and in gray.
+ Me gusta más el azul. = I like the blue one more. / El azul es muy elegante. = The blue is very elegant.
+ ¿Puedo ver el gris? = Can I see the gray one? / Claro, aquí está. = Of course, here it is.
- Mi abuela tiene el pelo gris. = My grandmother has gray hair.
> Cuesta ciento veinte euros. = It costs one hundred and twenty euros.
+ ¿Hay algún descuento? = Is there any discount? / Hoy, un diez por ciento. = Today, ten percent.
+ Es más de lo que quería gastar. = It’s more than I wanted to spend. / Tengo otro más barato. = I have a cheaper one.
- Son ciento veinte kilómetros. = It’s a hundred and twenty kilometers.
>> ¿Necesita también unos zapatos? = Do you need shoes too?
+ Sí, unos negros. = Yes, black ones. / ¿Qué número usa? = What size do you wear?
+ No, ya tengo unos en casa. = No, I already have some at home. / Perfecto, entonces. = Perfect, then.
- Sí, corro por la playa. = Yes, I run on the beach.
> ¿Se lo lleva? = Will you take it?
+ Sí, me lo llevo. = Yes, I’ll take it. / Estupendo. Pase por caja. = Great. Go to the checkout.
+ ¿Puedo devolverlo si no me gusta? = Can I return it if I don’t like it? / Sí, en treinta días, con el recibo. = Yes, within thirty days, with the receipt.
- Sí, me llevo bien con mi hermana. = Yes, I get along with my sister.

# pelo | A haircut | Carmen | You want it shorter, but not too short.
> Hola, ¿tienes cita? = Hello, do you have an appointment?
+ Sí, a las once. = Yes, at eleven. / Muy bien, siéntate aquí. = Very good, sit here.
+ No, ¿tengo que esperar mucho? = No, do I have to wait long? / Solo diez minutos. = Just ten minutes.
- Sí, tengo sueño. = Yes, I’m sleepy.
> ¿Qué te hacemos hoy? = What are we doing for you today?
+ Solo cortar, por favor. = Just a cut, please. / Vale, cortar. = OK, a cut.
+ Cortar y lavar, por favor. = A cut and a wash, please. / Perfecto, primero lavamos. = Perfect, we’ll wash first.
- Hoy hacemos una paella. = Today we’re making a paella.
> ¿Cómo lo quieres? = How do you want it?
+ Un poco más corto. = A little shorter. / ¿Así, dos dedos? = Like this, two fingers?
+ Muy corto por los lados. = Very short on the sides. / Con máquina, entonces. = With the clippers, then.
- Lo quiero sin cebolla. = I want it without onion.
>> ¿Te corto también la barba? = Shall I trim your beard too?
+ Sí, un poco. = Yes, a little. / Muy bien, con cuidado. = Very good, carefully.
+ No, así está bien. = No, it’s fine like this. / Vale, no la toco. = OK, I won’t touch it.
- No, no corto el pan. = No, I don’t cut the bread.
> ¿Está bien el agua? ¿No quema? = Is the water all right? Not too hot?
+ Está perfecta. = It’s perfect. / Muy bien, relájate. = Very good, relax.
+ Está un poco caliente. = It’s a little hot. / Perdona. ¿Ahora mejor? = Sorry. Better now?
- El agua del mar es salada. = Sea water is salty.
>> ¿Y qué te trae por aquí? = And what brings you here?
+ Estoy aprendiendo español. = I’m learning Spanish. / ¡Pues ya hablas muy bien! = Well, you already speak very well!
+ Estoy de vacaciones. = I’m on vacation. / ¡Qué envidia! = I’m so jealous!
- Me trae el camarero la sopa. = The waiter brings me the soup.
> Mírate en el espejo. ¿Te gusta? = Look in the mirror. Do you like it?
+ Me encanta, gracias. = I love it, thank you. / ¡Estás muy guapo! = You look very handsome!
+ Un poco más corto detrás. = A little shorter at the back. / Claro, un momento. = Of course, one moment.
- Me gusta el espejo del baño. = I like the bathroom mirror.

@ Papers and problems
# padron | At the town hall | Rosa | Register your address. Everyone who moves to Spain has to do it.
> Buenos días. ¿Qué trámite quiere hacer? = Good morning. What paperwork do you want to do?
+ Quiero empadronarme. = I want to register my address. / Muy bien. ¿Tiene cita previa? = Very good. Do you have an appointment?
+ Vengo a registrar mi domicilio. = I’ve come to register my address. / De acuerdo, es aquí. = All right, it’s here.
- Quiero un café con leche. = I want a coffee with milk.
> Coja número y espere, por favor. = Take a number and wait, please.
+ ¿Dónde están los números? = Where are the numbers? / En la máquina, junto a la puerta. = In the machine, by the door.
+ Ya tengo número, el treinta. = I already have a number, thirty. / Va por el veintiocho. = They’re on twenty-eight.
- Mi número de zapato es grande. = My shoe size is big.
>> Le toca a usted. Dígame. = It’s your turn. Go ahead.
+ Buenos días. Es para el padrón. = Good morning. It’s for the address register. / Perfecto, siéntese. = Perfect, have a seat.
+ Perdone, hablo poco español. = Excuse me, I speak little Spanish. / Tranquilo, vamos despacio. = Don’t worry, we’ll go slowly.
- No me toque, por favor. = Don’t touch me, please.
> Necesito el pasaporte y el contrato de alquiler. = I need the passport and the rental contract.
+ Aquí tiene las dos cosas. = Here are both. / Gracias. Voy a mirarlo. = Thank you. I’ll take a look.
+ ¿Necesita el original? = Do you need the original? / Sí, y una copia. = Yes, and a copy.
- Necesito un pasaporte para mi gato. = I need a passport for my cat.
> ¿Cuántas personas viven en la casa? = How many people live in the house?
+ Solo yo. = Just me. / Muy bien, una persona. = Very good, one person.
+ Dos, mi hermana y yo. = Two, my sister and I. / Entonces tienen que firmar los dos. = Then you both have to sign.
- La casa tiene muchas ventanas. = The house has many windows.
>> Falta una firma en esta página. = There’s a signature missing on this page.
+ ¿Dónde firmo? = Where do I sign? / Aquí abajo, por favor. = Down here, please.
+ Perdón. ¿Tiene un bolígrafo? = Sorry. Do you have a pen? / Sí, tome. = Yes, here.
- Falta sal en la comida. = The food needs salt.
> Ya está. Aquí tiene su certificado. = All done. Here is your certificate.
+ ¡Qué rápido! Muchas gracias. = That was fast! Thank you very much. / De nada. ¡Bienvenido! = You’re welcome. Welcome!
+ ¿Cuánto tiempo vale? = How long is it valid? / Tres meses. = Three months.
- Ya está. La cena está lista. = All done. Dinner is ready.

# bolso | Your bag is gone | Andrés | Someone took your bag at the beach. You go to the police.
> Buenas tardes. ¿Qué ha pasado? = Good afternoon. What happened?
+ Me han robado la mochila. = Someone stole my backpack. / Lo siento. ¿Está usted bien? = I’m sorry. Are you all right?
+ No encuentro mi mochila. = I can’t find my backpack. / ¿La ha perdido o se la han robado? = Did you lose it or was it stolen?
- No ha pasado el autobús. = The bus hasn’t come by.
> ¿Dónde estaba usted? = Where were you?
+ Estaba en la playa. = I was at the beach. / ¿En qué parte? = In which part?
+ En un bar, cerca del puerto. = In a bar, near the port. / Conozco la zona. = I know the area.
- Estaba muy rico. = It was delicious.
> ¿Cómo es la mochila? = What is the backpack like?
+ Es negra y pequeña. = It’s black and small. / Negra y pequeña. Anotado. = Black and small. Noted.
+ Es azul, casi nueva. = It’s blue, almost new. / Azul, muy bien. = Blue, very good.
- Es simpática y habla mucho. = She’s nice and talks a lot.
>> ¿Qué había dentro? = What was inside?
+ El pasaporte y el móvil. = The passport and the phone. / Llame a su embajada también. = Call your embassy too.
+ Solo una toalla y las llaves. = Just a towel and the keys. / Menos mal. = Thank goodness.
- Había mucha gente en la cena. = There were a lot of people at dinner.
> ¿A qué hora ha sido? = What time was it?
+ Hace una hora, más o menos. = An hour ago, more or less. / Entonces es muy reciente. = Then it’s very recent.
+ A las cuatro de la tarde. = At four in the afternoon. / Las cuatro. De acuerdo. = Four. All right.
- Ha sido un placer. = It’s been a pleasure.
>> ¿Ha visto a alguien? = Did you see anyone?
+ Sí, un hombre con gorra roja. = Yes, a man with a red cap. / Eso nos ayuda mucho. = That helps us a lot.
+ No, no he visto nada. = No, I didn’t see anything. / No se preocupe. Hay cámaras. = Don’t worry. There are cameras.
- Sí, he visto esa película. = Yes, I’ve seen that movie.
> Firme la denuncia, por favor. Le llamamos si aparece. = Sign the report, please. We’ll call you if it turns up.
+ ¿Me da una copia para el seguro? = Can I have a copy for the insurance? / Claro, aquí la tiene. = Of course, here it is.
+ Muchas gracias por su ayuda. = Thank you very much for your help. / Para eso estamos. = That’s what we’re here for.
- No, yo no llamo a las puertas. = No, I don’t knock on doors.

# cena | Dinner at a friend’s house | Rosa | Rosa invited you. Arrive, eat and say thank you.
> ¡Hola! Pasa, pasa. Estás en tu casa. = Hello! Come in, come in. Make yourself at home.
+ Gracias. He traído vino. = Thank you. I brought wine. / ¡No tenías que traer nada! = You didn’t have to bring anything!
+ ¡Qué casa tan bonita! = What a pretty house! / Gracias, es pequeña pero cómoda. = Thank you, it’s small but comfortable.
- No, mi casa está lejos. = No, my house is far.
> ¿Qué quieres tomar? = What would you like to drink?
+ Un vaso de vino, gracias. = A glass of wine, thank you. / ¿Tinto o blanco? = Red or white?
+ Agua está bien, gracias. = Water is fine, thank you. / Ahora te la traigo. = I’ll bring it now.
- Quiero tomar el metro. = I want to take the subway.
>> ¿Te ha costado encontrar la casa? = Was it hard to find the house?
+ No, ha sido muy fácil. = No, it was very easy. / ¡Qué bien! = Great!
+ Un poco, las calles son pequeñas. = A little, the streets are small. / Sí, todos se pierden. = Yes, everybody gets lost.
- Sí, la casa cuesta mucho dinero. = Yes, the house costs a lot of money.
> He hecho paella. ¿Te gusta? = I made paella. Do you like it?
+ Sí, me encanta. = Yes, I love it. / Pues hay mucha. Sírvete. = Well, there’s plenty. Help yourself.
+ No la he probado nunca. = I’ve never tried it. / ¡Entonces hoy es un gran día! = Then today is a great day!
- Sí, me gusta nadar. = Yes, I like to swim.
> ¿Quieres un poco más? = Would you like a little more?
+ Sí, está buenísima. = Yes, it’s really good. / ¡Así me gusta! = That’s what I like!
+ No puedo más, de verdad. = I really can’t eat any more. / Te pongo un poco para llevar. = I’ll give you some to take home.
- Sí, soy un poco más alto. = Yes, I’m a little taller.
>> ¿Y cómo va tu español? = And how is your Spanish going?
+ Practico todos los días. = I practice every day. / ¡Se nota mucho! = It really shows!
+ Entiendo más que hablo. = I understand more than I speak. / Eso es normal al principio. = That’s normal at first.
- Va por la calle de arriba. = It goes along the street above.
> Gracias por venir. = Thank you for coming.
+ Gracias a ti. Todo estaba riquísimo. = Thank you. Everything was delicious. / ¡Vuelve cuando quieras! = Come back whenever you like!
+ La próxima vez, en mi casa. = Next time, at my house. / ¡Trato hecho! = It’s a deal!
- El barco viene por la tarde. = The boat comes in the afternoon.

@ Your business
# alquilar | A customer needs a wheelchair | Carmen | It’s your shop. Her mother arrives tomorrow.
> Buenos días. Necesito una silla de ruedas para mi madre. = Good morning. I need a wheelchair for my mother.
+ Claro. ¿Para cuántos días? = Of course. For how many days? / Para una semana. = For a week.
+ ¿Quiere alquilar o comprar? = Do you want to rent or buy? / Alquilar. Viene de vacaciones. = Rent. She’s coming on vacation.
- Lo siento, no tenemos sillas de cocina. = I’m sorry, we don’t have kitchen chairs.
> ¿Cuánto cuesta alquilarla? = How much does it cost to rent?
+ Son doce euros al día. = It’s twelve euros a day. / Me parece bien. = That seems fine.
+ Una semana, sesenta euros. = One week, sixty euros. / Es un buen precio. = It’s a good price.
- Son las doce y media. = It’s half past twelve.
> Mi madre no es muy fuerte. ¿Pesa mucho? = My mother isn’t very strong. Is it heavy?
+ No, es muy ligera. = No, it’s very light. / Perfecto. = Perfect.
+ Tenemos una eléctrica. = We have an electric one. / ¿Es fácil de usar? = Is it easy to use?
- No, peso ochenta kilos. = No, I weigh eighty kilos.
>> ¿Cabe en el maletero de un coche? = Does it fit in the trunk of a car?
+ Sí, se puede plegar. = Yes, it folds. / ¡Qué práctica! = How practical!
+ Sí, mire, es muy fácil. = Yes, look, it’s very easy. / Ya veo, gracias. = I see, thank you.
- Sí, el coche es rojo. = Yes, the car is red.
> ¿La pueden llevar al hotel? = Can you take it to the hotel?
+ Sí, la llevamos gratis. = Yes, we deliver it free. / ¡Qué bien! Es el hotel Miramar. = Great! It’s the Miramar hotel.
+ Sí, mañana por la mañana. = Yes, tomorrow morning. / A las diez, si es posible. = At ten, if possible.
- No, el hotel no tiene piscina. = No, the hotel has no pool.
>> ¿Y si tenemos un problema? = And what if we have a problem?
+ Nos llama y vamos enseguida. = You call us and we come right away. / Eso me deja tranquila. = That puts my mind at ease.
+ Este es mi número, día y noche. = This is my number, day and night. / Muchas gracias. = Thank you very much.
- Sí, es un problema de matemáticas. = Yes, it’s a math problem.
> Muy bien, me la llevo. ¿Qué necesita? = Very good, I’ll take it. What do you need?
+ Su nombre y una firma aquí. = Your name and a signature here. / Aquí tiene. Muy amable. = Here you are. Very kind.
+ Un documento, por favor. = An ID, please. / Claro, mi carné. = Of course, my ID card.
- Necesito dormir la siesta. = I need to take a nap.

# andador | Helping someone choose | Don Luis | He isn’t sure what he needs. Ask good questions.
> Buenas. Me canso mucho al caminar. = Hello. I get very tired when I walk.
+ ¿Le duelen las piernas? = Do your legs hurt? / Sí, sobre todo las rodillas. = Yes, above all my knees.
+ Entiendo. Siéntese, por favor. = I understand. Have a seat, please. / Gracias, qué amable. = Thank you, how kind.
- Yo canto muy mal. = I sing very badly.
> ¿Qué es mejor, un bastón o un andador? = What’s better, a cane or a walker?
+ El andador es más seguro. = The walker is safer. / Pero es más grande, ¿no? = But it’s bigger, isn’t it?
+ ¿Camina solo o con ayuda? = Do you walk alone or with help? / Solo, pero con miedo. = Alone, but I’m scared.
- La comida es mejor en casa. = The food is better at home.
> ¿Puedo probarlo? = Can I try it?
+ Claro, pruébelo aquí. = Of course, try it here. / ¡Anda, qué bien va! = Wow, it goes really well!
+ Sí, primero ajusto la altura. = Yes, first I’ll adjust the height. / Ah, así está mejor. = Ah, that’s better.
- Sí, pruebe la sopa. = Yes, try the soup.
>> ¿Y los frenos, cómo funcionan? = And the brakes, how do they work?
+ Apriete aquí con la mano. = Squeeze here with your hand. / Ya lo tengo. = I’ve got it.
+ Se lo enseño. Mire. = I’ll show you. Look. / Muy fácil, sí. = Very easy, yes.
- El tren para en Madrid. = The train stops in Madrid.
> Es un poco caro para mí. = It’s a little expensive for me.
+ Puede pagarlo en tres meses. = You can pay for it over three months. / Eso me ayuda mucho. = That helps me a lot.
+ También tengo uno de segunda mano. = I also have a used one. / ¿Está en buen estado? = Is it in good condition?
- Yo prefiero el mar. = I prefer the sea.
>> ¿Tiene garantía? = Does it have a warranty?
+ Sí, dos años. = Yes, two years. / Me parece muy bien. = That sounds very good.
+ Sí, y la reparación es gratis. = Yes, and repairs are free. / Estupendo. = Great.
- Sí, tiene hambre. = Yes, he’s hungry.
> Me lo quedo. ¡Qué alegría volver a pasear! = I’ll take it. What a joy to go for walks again!
+ Me alegro mucho por usted. = I’m very happy for you. / Gracias por su paciencia. = Thank you for your patience.
+ Venga en un mes y lo revisamos. = Come in a month and we’ll check it. / Aquí estaré. = I’ll be here.
- Me quedo en el hotel. = I’m staying at the hotel.

# queja | An unhappy customer | Rosa | Her scooter stopped on the street. Calm her down and fix it.
> Hola, estoy muy enfadada. La scooter no funciona. = Hello, I’m very angry. The scooter doesn’t work.
+ Lo siento mucho. ¿Qué ha pasado? = I’m very sorry. What happened? / Se ha parado en la calle. = It stopped in the street.
+ Lo siento. ¿Está usted bien? = I’m sorry. Are you all right? / Sí, pero me he asustado. = Yes, but I got a scare.
- La calle está muy limpia. = The street is very clean.
> Se ha parado de repente. = It stopped suddenly.
+ ¿Ha cargado la batería? = Did you charge the battery? / Sí, toda la noche. = Yes, all night.
+ ¿Se enciende la luz verde? = Does the green light come on? / No, no se enciende nada. = No, nothing comes on.
- El café está muy caliente. = The coffee is very hot.
> ¿Y ahora qué hago? = And what do I do now?
+ Voy a buscarla ahora mismo. = I’m coming to get you right now. / Gracias. Estoy en la plaza. = Thank you. I’m in the square.
+ No se preocupe, le llevo otra. = Don’t worry, I’ll bring you another one. / ¿De verdad? ¡Qué alivio! = Really? What a relief!
- Ahora hago la cama. = Now I’m making the bed.
>> ¿Cuánto va a tardar? = How long will you take?
+ Quince minutos, como mucho. = Fifteen minutes at most. / Vale, aquí espero. = OK, I’ll wait here.
+ Ya estoy en camino. = I’m already on my way. / Muy bien, gracias. = Very good, thank you.
- Tardo mucho en la ducha. = I take a long time in the shower.
> ¿Tengo que pagar la reparación? = Do I have to pay for the repair?
+ No, no tiene que pagar nada. = No, you don’t have to pay anything. / Eso está bien. = That’s good.
+ No, está en garantía. = No, it’s under warranty. / Menos mal. = Thank goodness.
- Sí, mi hermano es muy alto. = Yes, my brother is very tall.
>> Hoy he perdido todo el día. = I’ve lost the whole day today.
+ Le devuelvo el dinero de hoy. = I’ll refund today’s money. / Es lo justo. Gracias. = That’s fair. Thank you.
+ Le regalo un día más. = I’ll give you one more day free. / Ah, pues muchas gracias. = Oh, well, thank you very much.
- Yo he perdido peso. = I’ve lost weight.
> Gracias por venir tan rápido. = Thank you for coming so fast.
+ Es mi trabajo. ¿Está mejor? = It’s my job. Are you better? / Sí, mucho mejor. = Yes, much better.
+ Gracias por su paciencia. = Thank you for your patience. / Voy a recomendarle. = I’m going to recommend you.
- Corro todos los domingos. = I run every Sunday.
`.trim().split(/\n(?=# |@ )/).reduce((all, block) => {
  const L = block.trim().split('\n').filter(Boolean);
  if (L[0][0] === '@') { all.group = L[0].slice(2); return all; }
  const [id, name, who, goal] = L[0].slice(2).split(' | '), moments = [], two = x => x.split(' = ');
  for (const l of L.slice(1)) {
    const k = l.match(/^(>>?|\+|-) /)[1], rest = l.slice(k.length + 1);
    if (k[0] === '>') { const [es, en] = two(rest), v = { es, en, opts: [] }; k === '>' ? moments.push([v]) : moments.at(-1).push(v); continue; }
    const [mine, back] = rest.split(' / '), [es, en] = two(mine), [b, bEn] = back ? two(back) : [];
    moments.at(-1).at(-1).opts.push({ es, en, ok: k === '+', ...(back && { back: b, backEn: bEn }) });
  }
  all.push({ id, name, who, goal, group: all.group, moments }); return all;
}, []);
// Each play picks one version of every moment.
if (typeof module !== 'undefined') module.exports = SCENES;
