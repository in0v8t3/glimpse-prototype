// Everything the game teaches. Each word: [id, Spanish, English, picture?, note?]. Keep ids: saved progress uses them.
// Each talk turn: [what they say, its English, [right answer, its English], wrong answers...]
const PLACES = [
 {id:'hola', name:'Hola', en:'Meeting people', who:'Rosa', tip:['Buenos, buenas','Morning is buenos días. Afternoon and night are buenas.'],
  words:[[
   ['hola','Hola','Hello'],['dias','Buenos días','Good morning'],['tardes','Buenas tardes','Good afternoon'],['noches','Buenas noches','Good evening, good night'],['gracias','Gracias','Thank you'],['luego','Hasta luego','See you later']],[
   ['como','¿Cómo está?','How are you?'],['bien','Muy bien, gracias','Very well, thank you'],['usted','¿Y usted?','And you?'],['llamo','Me llamo…','My name is…'],['gusto','Mucho gusto','Nice to meet you']]],
  talk:[
   ['¡Hola! Buenos días.','Hello! Good morning.',['Buenos días.','Good morning.'],'Buenas noches.','Hasta luego.'],
   ['¿Cómo está?','How are you?',['Muy bien, gracias. ¿Y usted?','Very well, thank you. And you?'],'Mucho gusto.','Me llamo Rosa.'],
   ['Muy bien. Me llamo Rosa.','Very well. My name is Rosa.',['Mucho gusto, Rosa.','Nice to meet you, Rosa.'],'¿Cómo está?','Buenas noches, gracias.'],
   ['Mucho gusto. Hasta luego.','Nice to meet you. See you later.',['Hasta luego.','See you later.'],'Hola.','Quiero pan.']]},
 {id:'cafe', name:'Café', en:'Ordering a drink', who:'Mateo', tip:['Quiero + a thing','Quiero means I want. Put anything after it.'],
  words:[[
   ['cafe','un café','a coffee','cafe'],['agua','agua','water','agua'],['jugo','un jugo','a juice','jugo','In Spain, say un zumo.'],['leche','leche','milk','leche'],['pan','pan','bread','pan'],['favor','por favor','please']],[
   ['quiero','Quiero un café','I want a coffee'],['conleche','con leche','with milk'],['sinazucar','sin azúcar','without sugar'],['algomas','¿Algo más?','Anything else?'],['nada','Nada más','Nothing else'],['cuenta','La cuenta, por favor','The bill, please']]],
  talk:[
   ['Buenas tardes. ¿Qué quiere?','Good afternoon. What would you like?',['Quiero un café, por favor.','I want a coffee, please.'],'Muy bien, gracias.','Hasta luego.'],
   ['¿Con leche?','With milk?',['Sí, con leche y sin azúcar.','Yes, with milk and without sugar.'],'Sí, me llamo leche.','La cuenta, por favor.'],
   ['¿Algo más?','Anything else?',['Sí, quiero pan.','Yes, I want bread.'],'Mucho gusto.','¿Cómo está?'],
   ['Aquí está. ¿Algo más?','Here it is. Anything else?',['Nada más. La cuenta, por favor.','Nothing else. The bill, please.'],'Buenos días.','Sin pan, con cuenta.']]},
 {id:'ayuda', name:'Ayuda', en:'Getting help', who:'Lucía', tip:['No goes first','Put no before the word: entiendo, no entiendo.'],
  words:[[
   ['necesito','Necesito ayuda','I need help'],['noent','No entiendo','I don’t understand'],['ingles','¿Habla inglés?','Do you speak English?'],['despacio','Más despacio, por favor','Slower, please'],['poco','Hablo un poco de español','I speak a little Spanish'],['siento','Lo siento','I’m sorry']],[
   ['medico','un médico','a doctor','medico'],['farmacia','la farmacia','the pharmacy','farmacia'],['telefono','el teléfono','the phone','telefono'],['duele','Me duele aquí','It hurts here'],['llame','Llame a un médico','Call a doctor']]],
  talk:[
   ['Hola. ¿Necesita ayuda?','Hello. Do you need help?',['Sí, necesito ayuda.','Yes, I need help.'],'Sí, quiero pan.','Buenas noches.'],
   ['¿Qué le pasa? ¿Le duele algo?','What’s wrong? Does something hurt?',['No entiendo. Más despacio, por favor.','I don’t understand. Slower, please.'],'La cuenta, por favor.','Sin azúcar.'],
   ['Lo siento. ¿Le duele?','I’m sorry. Does it hurt?',['Sí, me duele aquí.','Yes, it hurts here.'],'Sí, hablo un poco de español.','Con leche.'],
   ['Llamo a un médico.','I’m calling a doctor.',['Muchas gracias.','Thank you very much.'],'Mucho gusto.','Lo siento, nada más.']]},
 {id:'calle', name:'Calle', en:'Finding your way', who:'Andrés', tip:['¿Dónde está…?','Where is…? Put any place after it.'],
  words:[[
   ['bano','el baño','the bathroom','bano'],['playa','la playa','the beach','playa'],['hotel','el hotel','the hotel','hotel'],['taxi','un taxi','a taxi','taxi'],['bus','el autobús','the bus','bus'],['donde','¿Dónde está el baño?','Where is the bathroom?']],[
   ['derecha','a la derecha','to the right','derecha'],['izquierda','a la izquierda','to the left','izquierda'],['aqui','aquí','here'],['cerca','Está cerca','It’s near'],['lejos','Está lejos','It’s far'],['voy','Voy a la playa','I’m going to the beach']]],
  talk:[
   ['Buenos días. ¿Adónde va?','Good morning. Where are you going?',['Voy a la playa. ¿Dónde está?','I’m going to the beach. Where is it?'],'Quiero un jugo de playa.','Está muy bien.'],
   ['Está cerca. A la derecha.','It’s near. To the right.',['¿A la derecha? Gracias.','To the right? Thank you.'],'¿A la izquierda? Gracias.','¿Está lejos? Lo siento.'],
   ['¿Necesita un taxi?','Do you need a taxi?',['No, gracias. Está cerca.','No, thank you. It’s near.'],'Sí, está cerca y a la izquierda.','No, me llamo taxi.'],
   ['¿Algo más?','Anything else?',['Sí. ¿Dónde está el baño?','Yes. Where is the bathroom?'],'Sí. ¿Dónde está el jugo de baño?','Buenas noches, playa.']]},
 {id:'mercado', name:'Mercado', en:'Numbers and prices', who:'Carmen', tip:['Cuánto','How much. ¿Cuánto cuesta? works in any shop.'],
  words:[[
   ['uno','uno','one','n1'],['dos','dos','two','n2'],['tres','tres','three','n3'],['cuatro','cuatro','four','n4'],['cinco','cinco','five','n5']],[
   ['seis','seis','six','n6'],['siete','siete','seven','n7'],['ocho','ocho','eight','n8'],['nueve','nueve','nine','n9'],['diez','diez','ten','n10'],['veinte','veinte','twenty','n20']],[
   ['naranja','una naranja','an orange','naranja'],['cuesta','¿Cuánto cuesta?','How much is it?'],['cuestad','Cuesta diez','It costs ten'],['caro','Es muy caro','It’s very expensive'],['quierodos','Quiero dos naranjas','I want two oranges'],['tarjeta','¿Puedo pagar con tarjeta?','Can I pay by card?']]],
  talk:[
   ['Buenas tardes. ¿Qué quiere?','Good afternoon. What would you like?',['Quiero dos naranjas, por favor.','I want two oranges, please.'],'Quiero dos playas, por favor.','Está a la derecha.'],
   ['Muy bien. ¿Algo más?','Very good. Anything else?',['Nada más. ¿Cuánto cuesta?','Nothing else. How much is it?'],'Nada más. ¿Dónde está?','Me duele aquí.'],
   ['Cuesta veinte.','It costs twenty.',['¿Veinte? Es muy caro.','Twenty? It’s very expensive.'],'¿Dos? Es muy caro.','Veinte naranjas, buenas noches.'],
   ['Está bien, diez.','All right, ten.',['Gracias. ¿Puedo pagar con tarjeta?','Thank you. Can I pay by card?'],'Lo siento, no hablo diez.','Está lejos, gracias.']]},
 {id:'comida', name:'Comida', en:'Eating out', who:'Mateo', tip:['Tengo hambre','In Spanish you have hunger: tengo hambre.'],
  words:[[
   ['pescado','el pescado','the fish','pescado'],['pollo','el pollo','the chicken','pollo'],['arroz','el arroz','the rice','arroz'],['ensalada','la ensalada','the salad','ensalada'],['huevos','los huevos','the eggs','huevos'],['hambre','Tengo hambre','I’m hungry']],[
   ['mesa','Una mesa para dos','A table for two'],['menu','El menú, por favor','The menu, please'],['parami','Para mí, el pescado','For me, the fish'],['rico','Está muy rico','It’s delicious'],['nocomo','No como carne','I don’t eat meat']]],
  talk:[
   ['Buenas noches. ¿Una mesa?','Good evening. A table?',['Sí, una mesa para dos, por favor.','Yes, a table for two, please.'],'Sí, un taxi para dos, por favor.','No, es muy caro.'],
   ['Aquí está el menú. Hay pollo y pescado.','Here is the menu. There is chicken and fish.',['No como carne. Para mí, el pescado.','I don’t eat meat. For me, the fish.'],'Para mí, la farmacia.','No como carne. Para mí, el pollo.'],
   ['¿Con arroz o con ensalada?','With rice or with salad?',['Con arroz, por favor.','With rice, please.'],'Con tarjeta, por favor.','A la izquierda, por favor.'],
   ['¿Está bien el pescado?','Is the fish all right?',['Sí, está muy rico.','Yes, it’s delicious.'],'Sí, está muy lejos.','Sí, me duele aquí.']]},
 {id:'familia', name:'Familia', en:'Home and family', who:'Rosa', tip:['-o and -a','Hijo is a son, hija is a daughter. Many words pair up this way.'],
  words:[[
   ['casa','la casa','the house','casa'],['familia','mi familia','my family','familia'],['madre','mi madre','my mother'],['padre','mi padre','my father'],['hijo','mi hijo','my son'],['hija','mi hija','my daughter']],[
   ['soy','Soy de Estados Unidos','I’m from the United States'],['vivo','Vivo aquí','I live here'],['esta','Esta es mi familia','This is my family'],['hijos','¿Tiene hijos?','Do you have children?'],['tengo','Tengo dos hijos','I have two children']]],
  talk:[
   ['¡Buenas tardes! ¿De dónde es usted?','Good afternoon! Where are you from?',['Soy de Estados Unidos.','I’m from the United States.'],'Soy un café con leche.','Está a la derecha.'],
   ['¿Vive aquí?','Do you live here?',['Sí, vivo aquí, cerca de la playa.','Yes, I live here, near the beach.'],'Sí, cuesta diez.','No, no como carne.'],
   ['¡Qué bien! ¿Tiene hijos?','How nice! Do you have children?',['Sí, tengo dos hijos.','Yes, I have two children.'],'Sí, tengo hambre.','Sí, dos naranjas.'],
   ['¿Esta es su familia?','Is this your family?',['Sí, esta es mi familia.','Yes, this is my family.'],'Sí, este es mi autobús.','No, gracias. Nada más.']]},
 {id:'trabajo', name:'Trabajo', en:'Helping a customer', who:'Don Luis', tip:['Necesito, necesita','Necesito is I need. Necesita is you need. The ending says who.'],
  words:[[
   ['silla','una silla de ruedas','a wheelchair','silla'],['andador','un andador','a walker','andador'],['baston','un bastón','a cane','baston'],['ayudarle','¿En qué puedo ayudarle?','How can I help you?'],['necesita','¿Qué necesita?','What do you need?'],['quien','¿Para quién es?','Who is it for?']],[
   ['alquilar','alquilar','to rent'],['comprar','comprar','to buy'],['cdias','¿Para cuántos días?','For how many days?'],['aldia','Cuesta veinte al día','It costs twenty a day'],['probar','¿Quiere probarlo?','Do you want to try it?'],['llevamos','Lo llevamos a su hotel','We take it to your hotel']]],
  talk:[
   ['Buenos días.','Good morning.',['Buenos días. ¿En qué puedo ayudarle?','Good morning. How can I help you?'],'Hasta luego. La cuenta, por favor.','Buenos días. Tengo hambre.'],
   ['Necesito una silla de ruedas.','I need a wheelchair.',['Muy bien. ¿Para quién es?','Very good. Who is it for?'],'Muy bien. ¿Con azúcar?','Lo siento, no como carne.'],
   ['Es para mi madre. Quiero alquilar.','It’s for my mother. I want to rent.',['¿Para cuántos días?','For how many days?'],'¿Para cuántas naranjas?','¿Dónde está el baño?'],
   ['Cinco días. ¿Cuánto cuesta?','Five days. How much is it?',['Cuesta veinte al día.','It costs twenty a day.'],'Cuesta a la izquierda.','Está muy rico.'],
   ['Muy bien. Estoy en el hotel.','Very good. I’m at the hotel.',['Lo llevamos a su hotel.','We take it to your hotel.'],'Llame a un médico.','Mi madre es un hotel.']]}
];
// The few lines that differ in Spain. The rest is the same Spanish with a different accent.
const inSpain = t => t.replace(/\bjugo\b/g, 'zumo').replace('El menú', 'La carta').replace('el menú', 'la carta');
if (typeof module !== 'undefined') { module.exports = PLACES; PLACES.inSpain = inSpain; }
