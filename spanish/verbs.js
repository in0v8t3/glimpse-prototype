// Build your own sentences. Each verb has seven beginnings and eight endings, and every beginning goes with every ending.
// Beginnings, always in this order: I, you?, not I, she, we, you all?, they. Keep ids and orders: saved progress uses them.
const VERBS = [
 {id:'quiero', name:'Quiero', en:'I want', who:'Mateo', tip:['Quiero, ¿quieres?','The ending says who, so Spanish leaves out I and you. For no, put no in front.'],
  say:[['Quiero','I want'],['¿Quieres','Do you want'],['No quiero','I don’t want'],['Rosa quiere','Rosa wants'],['Queremos','We want'],['¿Queréis','Do you all want'],['Mis hijos quieren','My children want']],
  end:[['un bocadillo','a sandwich'],['una cerveza','a beer'],['descansar','to rest'],['salir','to go out'],['otra cosa','something else'],['el desayuno','breakfast'],['comer fuera','to eat out'],['ir a casa','to go home']]},
 {id:'tengo', name:'Tengo', en:'I have', who:'Carmen', tip:['Tengo, ¿tienes?','A few common verbs change in the middle too. You will hear these so often that they stick.'],
  say:[['Tengo','I have'],['¿Tienes','Do you have'],['No tengo','I don’t have'],['Rosa tiene','Rosa has'],['Tenemos','We have'],['¿Tenéis','Do you all have'],['Mis hijos tienen','My children have']],
  end:[['tiempo','time'],['dinero','money'],['cambio','change'],['las llaves','the keys'],['una reserva','a reservation'],['una cita','an appointment'],['el pasaporte','the passport'],['un perro','a dog']]},
 {id:'voy', name:'Voy', en:'I’m going', who:'Andrés', tip:['Voy, ¿vas?','Voy means I go and I’m going. A and el join into al: al banco.'],
  say:[['Voy','I’m going'],['¿Vas','Are you going'],['No voy','I’m not going'],['Rosa va','Rosa is going'],['Vamos','We’re going'],['¿Vais','Are you all going'],['Mis hijos van','My children are going']],
  end:[['a casa','home'],['al supermercado','to the supermarket'],['al banco','to the bank'],['a la estación','to the station'],['al aeropuerto','to the airport'],['al médico','to the doctor'],['a la iglesia','to church'],['a pie','on foot']]},
 {id:'puedo', name:'Puedo', en:'I can', who:'Lucía', tip:['¿Puedes ayudar?','Can, then the plain verb: puedo pagar, puedes entrar.'],
  say:[['Puedo','I can'],['¿Puedes','Can you'],['No puedo','I can’t'],['Rosa puede','Rosa can'],['Podemos','We can'],['¿Podéis','Can you all'],['Mis hijos pueden','My children can']],
  end:[['ayudar','help'],['esperar','wait'],['pagar ahora','pay now'],['entrar','go in'],['venir mañana','come tomorrow'],['conducir','drive'],['abrir la ventana','open the window'],['llegar a las ocho','arrive at eight']]},
 {id:'necesito', name:'Necesito', en:'I need', who:'Don Luis', tip:['Necesito, ¿necesitas?','The regular pattern: -o for I, -as for you, -a for she or he.'],
  say:[['Necesito','I need'],['¿Necesitas','Do you need'],['No necesito','I don’t need'],['Rosa necesita','Rosa needs'],['Necesitamos','We need'],['¿Necesitáis','Do you all need'],['Mis hijos necesitan','My children need']],
  end:[['una habitación','a room'],['una toalla','a towel'],['más tiempo','more time'],['dormir','to sleep'],['cambiar dinero','to change money'],['comprar un billete','to buy a ticket'],['ir al baño','to go to the bathroom'],['un abrigo','a coat']]},
 {id:'estoy', name:'Estoy', en:'I am (where)', who:'Andrés', tip:['Estoy en…','Estoy is for where you are. En means in, on and at.'],
  say:[['Estoy','I’m'],['¿Estás','Are you'],['No estoy','I’m not'],['Rosa está','Rosa is'],['Estamos','We’re'],['¿Estáis','Are you all'],['Mis hijos están','My children are']],
  end:[['en casa','at home'],['en el centro','downtown'],['en la calle','on the street'],['en el trabajo','at work'],['de vacaciones','on vacation'],['cerca del mar','near the sea'],['con unos amigos','with some friends'],['en el coche','in the car']]},
 {id:'como', name:'Como', en:'I eat', who:'Mateo', tip:['Como, ¿comes?','Verbs in -er: -o, -es, -e. In Spain people eat lunch at two and dinner at nine.'],
  say:[['Como','I eat'],['¿Comes','Do you eat'],['No como','I don’t eat'],['Rosa come','Rosa eats'],['Comemos','We eat'],['¿Coméis','Do you all eat'],['Mis hijos comen','My children eat']],
  end:[['fruta','fruit'],['queso','cheese'],['mucho','a lot'],['a las dos','at two'],['verdura','vegetables'],['en un restaurante','in a restaurant'],['muy tarde','very late'],['con la familia','with the family']]},
 {id:'hablo', name:'Hablo', en:'I speak', who:'Lucía', tip:['Hablo, ¿hablas?','The same -o, -as, -a you know from necesito. Hundreds of verbs work this way.'],
  say:[['Hablo','I speak'],['¿Hablas','Do you speak'],['No hablo','I don’t speak'],['Rosa habla','Rosa speaks'],['Hablamos','We speak'],['¿Habláis','Do you all speak'],['Mis hijos hablan','My children speak']],
  end:[['español','Spanish'],['por teléfono','on the phone'],['muy rápido','very fast'],['con los vecinos','with the neighbors'],['despacio','slowly'],['con el camarero','with the waiter'],['todos los días','every day'],['en voz baja','quietly']]},
 {id:'trabajo', name:'Trabajo', en:'I work', who:'Don Luis', tip:['Por la mañana','Mañana is tomorrow. Por la mañana is in the morning.'],
  say:[['Trabajo','I work'],['¿Trabajas','Do you work'],['No trabajo','I don’t work'],['Rosa trabaja','Rosa works'],['Trabajamos','We work'],['¿Trabajáis','Do you all work'],['Mis hijos trabajan','My children work']],
  end:[['en una tienda','in a shop'],['mañana','tomorrow'],['los lunes','on Mondays'],['por la mañana','in the morning'],['por la noche','at night'],['los fines de semana','on weekends'],['en una oficina','in an office'],['con mi hermano','with my brother']]},
 {id:'vivo', name:'Vivo', en:'I live', who:'Rosa', tip:['Vivo, ¿vives?','Verbs in -ir match -er, except for we and you all: vivimos, vivís.'],
  say:[['Vivo','I live'],['¿Vives','Do you live'],['No vivo','I don’t live'],['Rosa vive','Rosa lives'],['Vivimos','We live'],['¿Vivís','Do you all live'],['Mis hijos viven','My children live']],
  end:[['en España','in Spain'],['en un piso','in an apartment'],['en un pueblo','in a small town'],['en esta calle','on this street'],['cerca del parque','near the park'],['lejos de aquí','far from here'],['con mi hermana','with my sister'],['al lado del mercado','next to the market']]},
 {id:'gusta', name:'Me gusta', en:'I like', who:'Carmen', tip:['Me gusta','Spanish says it pleases me. The verb stays gusta; the little word before it says who.'],
  say:[['Me gusta','I like'],['¿Te gusta','Do you like'],['No me gusta','I don’t like'],['A Rosa le gusta','Rosa likes'],['Nos gusta','We like'],['¿Os gusta','Do you all like'],['A mis hijos les gusta','My children like']],
  end:[['la música','music'],['el vino','wine'],['cocinar','to cook'],['viajar','to travel'],['el mar','the sea'],['leer','to read'],['caminar','to walk'],['este barrio','this neighborhood']]},
 {id:'voya', name:'Voy a…', en:'I’m going to…', who:'Rosa', tip:['Voy a comer','Voy a and a plain verb is the easy way to talk about the future.'],
  say:[['Voy a','I’m going to'],['¿Vas a','Are you going to'],['No voy a','I’m not going to'],['Rosa va a','Rosa is going to'],['Vamos a','We’re going to'],['¿Vais a','Are you all going to'],['Mis hijos van a','My children are going to']],
  end:[['cenar en casa','have dinner at home'],['ver una película','see a movie'],['llamar al hotel','call the hotel'],['volver mañana','come back tomorrow'],['alquilar un coche','rent a car'],['aprender español','learn Spanish'],['visitar a la familia','visit the family'],['lavar la ropa','wash the clothes']]}
];
// A whole sentence from beginning b and ending e: [Spanish, English].
const sentence = (v, b, e) => { const q = v.say[b][0][0] === '¿'; return [v.say[b][0] + ' ' + v.end[e][0] + (q ? '?' : '.'), v.say[b][1] + ' ' + v.end[e][1] + (q ? '?' : '.')]; };
if (typeof module !== 'undefined') module.exports = { VERBS, sentence };
