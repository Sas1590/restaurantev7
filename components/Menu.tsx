import React, { useState } from 'react';

const FoodMenuData = [
  {
    category: "ENTRANTS · ENTRANTES",
    items: [
      { name: "Amanida verda de l'horta / Ensalada verde de la huerta.", price: "12.00" },
      { name: "Amanida de formatge de cabra amb pasta brick, préssec al forn i vinagreta de mel. / Ensalada de queso de cabra con pasta brick, melocotón al horno y vinagreta de miel.", price: "16.00" },
      { name: "Coca de carxofa confitada, foie i pernil ibèric / Coca de alcachofa confitada, foie y jamón ibérico.", price: "18.00" },
      { name: "Tartar de bacallà amb taronja i vinagreta d'olives negres. / Tartar de bacalao con naranja y vinagreta de olivas negras.", price: "16.00" },
      { name: "Canelons de carn casolans, gratinats / Canelones caseros de carne, gratinados.", price: "14.00" },
      { name: "Canelons de bolets silvestres gratinats amb parmesà / Canelones de setas silvestres gratinados con parmesano.", price: "13.00" },
      { name: "Carpaccio de xuleta de vaca madurada Okelan / Carpaccio de chuleta de ternera madurada Okelan.", price: "18.00" },
      { name: "Cargols a la llauna fets a la brasa / Caracoles a la \"llauna\" hechos a la brasa.", price: "19.00" },
      { name: "Ració de pa de vidre i tomacons / Ración de pan de cristal y tomates.", price: "4.00" },
      { name: "Ració de pa torrat, alls i tomacons / Ración de pan tostado, ajos y tomates.", price: "5.00" },
      { name: "Ració de panet de 65 gr. / Ración de panecillo de 65gr.", price: "0.60" },
    ]
  },
  {
    category: "TAPES · TAPAS",
    items: [
      { name: "Patates braves / Patatas bravas.", price: "8.00" },
      { name: "Croquetes de carn d'olla, 6 unitats / Croquetas de cocido, 6 unidades.", price: "10.00" },
      { name: "Cassoleta de xistorra de Navarra amb mel i sèsam / Cazuela de chisttorra de Navarra con miel y sésamo.", price: "10.00" },
      { name: "Camembert al forn amb raïm, nous i melmelada de pebrot escalivat / Camembert al horno con uvas, nueces y mermelada de pimiento escalivado.", price: "16.00" },
      { name: "Ous estrellats sobre niu de patates i pernil ibèric / Huevos estrellados sobre nido de patatas y jamón ibérico.", price: "16.00" },
      { name: "Calamars a l'andalusa amb ceba caramelitzada / Calamares a la andaluza con cebolla caramelizada.", price: "12.00" },
      { name: "Albergínia fregida a la mel i pebrot del padró / Berenjena frita con miel y pimiento del padrón.", price: "12.00" },
      { name: "Sépia amb all i oli / Sepia con alioli.", price: "15.00" },
    ]
  },
  {
    category: "PLATS CUINATS · PLATOS COCINADOS",
    items: [
      { name: "Galta de vedella amb caramel de vi i patata gratinada / Carrillera de ternera con caramelo de vino y patata gratinada.", price: "18.00" },
      { name: "Filets de cérvol adobat a la planxa / Filetes de ciervo adobado a la plancha.", price: "20.00" },
      { name: "Cabrit arrebossat (mitjanes i costelletes) / Cabrito rebozado (medianas y costillitas).", price: "22.00" },
      { name: "Cassola de peus de porc amb escamarlans / Cazuela de pies de cerdo con cigalas.", price: "19.00" },
      { name: "Espatlla de cabrit al forn / Paletilla de cabrito al horno.", price: "28.00" },
    ]
  },
  {
    category: "CARNS A LA BRASA · CARNES A LA BRASA",
    items: [
      { name: "Llonganissa de la Selva / Longaniza de la Selva.", price: "14.00" },
      { name: "Cuixa de pollastre / Muslo de pollo.", price: "12.00" },
      { name: "Llodrigó a la brasa amb all i oli / Gazapo a la brasa con ali oli.", price: "19.00" },
      { name: "Peus de porc de Can Pistraques / Pies de cerdo de Can Pistraques.", price: "16.00" },
      { name: "Costelles de xai. / Costillas de cordero.", price: "20.00" },
      { name: "Entrecot de vedella de 300 gr. / Entrecot de ternera de 300 gr.", price: "24.00" },
      { name: "Filet de vedella de 280 gr. / Solomillo de ternera de 280 gr.", price: "26.00" },
      { name: "Graellada de carn (llonganissa, cansalada, butifarra negra i xai) / Parrillada de carne (longaniza, panceta, morcilla negra y cordero).", price: "25.00" },
      { name: "Lagarto de porc gallec alimentat amb castanyes / Lagarto de cerdo gallego alimentado con castañas.", price: "19.00" },
      { name: "Tarrina d'allioli / Tarrina de \"alioli\".", price: "2.50" },
      { name: "Tarrina de romesco / Tarrina de \"romesco\".", price: "2.50" },
      { name: "Salsa de pebre verd o roquefort / Salsa de pimienta verde o roquefort.", price: "2.50" },
      { name: "Plat patates fregides / Plato patatas fritas.", price: "4.50" },
    ]
  },
  {
    category: "PEIX · PESCADO",
    items: [
      { name: "Pota de pop a la brasa amb patata confitada / Pata de pulpo a la brasa con patata confitada.", price: "25.00" },
      { name: "Bacallà al forn amb crema d'alls tendres i xerris / Bacalao al horno con crema de ajos tiernos y cherrys.", price: "19.00" },
      { name: "Llenguado a la brasa regat amb oli a l'Orio / Lenguado a la brasa regado con aceite al Orio.", price: "20.00" },
    ]
  },
  {
    category: "VEGETARIANS · VEGANS",
    items: [
      { name: "Timbal d'escalivada amb patata i bolets / Timbal de escalivada con patata y setas.", price: "14.00" },
      { name: "Amanida amb fruita i vinagreta de cítrics / Ensalada con fruta y vinagreta de cítricos.", price: "14.00" },
      { name: "Parrillada de verdures / Parrillada de verduras.", price: "15.00" },
      { name: "Hummus amb albergínia i pebrot escalivat / Hummus con berenjena y pimientos escalivados.", price: "15.00" },
    ]
  },
  {
    category: "LLESQUES I HAMBURGUESES · LLESCAS Y HAMBURGUESAS",
    items: [
      { name: "Esperdenya de llonganissa amb salsa de tomaquet escalivat / Llesca de longaniza con salsa de tomate escalivado.", price: "15.00" },
      { name: "Esperdenya amb anxoves i olives / Llesca con anchoas y aceitunas.", price: "13.00" },
      { name: "Torrada amb sobrassada, formatge de cabra i mel / Tostada con sobrasada, queso de cabra y miel.", price: "14.00" },
      { name: "Hamburguesa amb formatge gouda, enciam i tomàquet / Hamburguesa con queso gouda, lechuga y tomate.", price: "12.00" },
      { name: "Hamburguesa amb formatge gouda, melmelada, beicon, ceba encurtida, cogombrets i mahonesa de chimichurri / Hamburguesa con queso gouda, mermelada, beicon, cebolla encurtida, pepinillos y mayonesa de chimichurri.", price: "15.00" },
    ]
  },
  {
    category: "PLATS INFANTILS · PLATOS INFANTILES",
    items: [
      { name: "Macarrons a la bolonyesa / Macarrones a la boloñesa.", price: "10.00" },
      { name: "Combinat amb escalopa de pollastre, macarrons i patates / Combinado con escalopa de pollo, macarrones y patatas.", price: "15.00" },
      { name: "Combinat amb hamburguesa de vedella, macarrons i patates / Combinado con hamburguesa de ternera, macarrones y patatas.", price: "16.00" },
      { name: "Escalopa de pollastre amb patates / Escalopa de pollo con patatas.", price: "10.00" },
      { name: "Hamburguesa de vedella amb patates / Hamburguesa de ternera con patatas.", price: "10.00" },
    ],
    footer: "MÀXIM FINS A 12 ANYS I NO ES POT COMPARTIR / MÁXIMO HASTA 12 AÑOS Y NO SE PUEDE COMPARTIR."
  },
  {
    category: "POSTRES · POSTRES",
    items: [
      { name: "Crema catalana / Crema catalana.", price: "6.00" },
      { name: "Torrija d'orxata amb gelat de canyella / Torrija de horchata con helado de canela.", price: "6.50" },
      { name: "Coulant de xocolata sense gluten amb gelat de vainilla / Coulant de chocolate sin gluten con helado de vainilla.", price: "7.50" },
      { name: "Coulant de xocolata amb gelat de vainilla / Coulant de chocolate con helado de vainilla.", price: "6.00" },
      { name: "Pastís de formatge amb fruits del bosc / Tarta de queso con frutos del bosque.", price: "7.00" },
      { name: "Lioneses farcides de nata amb xocolata calenta / Lionesas rellenas de nata con chocolate caliente.", price: "6.50" },
      { name: "Postre de músic amb fruits secs i porró de moscatell / Postre de músico con frutos secos y porrón de moscatel.", price: "10.50" },
      { name: "Cafè irlandes / Café irlandes.", price: "7.00" },
    ]
  },
  {
    category: "BOLES DE GELAT · BOLAS DE HELADO",
    items: [
      { name: "Vainilla / Vainilla.", price: "6.00" },
      { name: "Xocolata / Chocolate.", price: "6.00" },
      { name: "Avellana /Avellana.", price: "7.00" },
      { name: "Sorbet de llimona / Sorbete de limón.", price: "7.00" },
      { name: "Sorbet de mandarina / Sorbete de mandarina.", price: "7.00" },
    ]
  }
];

const WineMenuData = [
  {
    category: "Negres",
    groups: [
      {
        sub: "D.O. Terra Alta",
        items: [
          { name: "Portal Negra (Afruitat)", desc: "12 mesos garnatxa, carinyena, syrah, merlot.", price: "17.50" },
          { name: "Llàgrimes de Tardor (Afruitat)", desc: "12 mesos garnatxa, carinyena, syrah i cabernet sauvignon.", price: "16.50" },
        ]
      },
      {
        sub: "D.O.Q Priorat",
        items: [
          { name: "Els Pics (Afruitat)", desc: "14 mesos garnatxa, carinyena, merlot i syrah.", price: "22.00" },
          { name: "Brùixola (Afruitat)", desc: "5 mesos garnatxa, carinyena, syrah.", price: "21.00" },
          { name: "Artigas (Madur)", desc: "16 mesos garnatxa, carinyena, cabernet sauvignon.", price: "26.00" },
        ]
      },
      {
        sub: "D.O. Montsant",
        items: [
          { name: "Blau (Afruitat)", desc: "4 mesos Garnatxa, Sansó, Syrah.", price: "16.00" },
          { name: "Sileo (Afruitat)", desc: "9 mesos Garnatxa, Carinyena.", price: "17.00" },
          { name: "Volador (Afruitat)", desc: "9 mesos Garnatxa, Carinyena.", price: "18.00" },
          { name: "Bona Nit (Afruitat)", desc: "4 mesos Garnatxa, Carinyena, Syrah.", price: "18.50" },
          { name: "Perlat Syrach (Lleuger)", desc: "Syrah.", price: "15.00" },
        ]
      },
      {
        sub: "D.O. Ribera del Duero",
        items: [
          { name: "Figuero 12 (Afruitat)", desc: "12/24 mesos Tempranillo", price: "25.00" },
        ]
      },
      {
        sub: "D.O. Rioja",
        items: [
          { name: "Marqués de Riscal Reserva", desc: "25 mesos Tempranillo, Graciano, Mazuelo", price: "23.00" },
          { name: "Muriel Crianza", desc: "12 mesos", price: "13.00" },
        ]
      },
      {
        sub: "D. O. Conca de Barberà",
        items: [
          { name: "Josep Foraster Trepat (Especiat)", desc: "7 mesos trepat", price: "20.00" },
        ]
      },
    ]
  },
  {
    category: "Vins Ecològics",
    groups: [
      {
        sub: "D.O. Tarragona",
        items: [
          { name: "Pilanot Negre", desc: "45 dies de maceració amb pells, 6 mesos en bota de roure...", price: "15.00" },
          { name: "Pilanot Rosat", desc: "Passat per bota.", price: "13.00" },
          { name: "Pilanot Blanc", desc: "Passat per bota.", price: "13.00" },
        ]
      },
      {
        sub: "Mas de la Basserola",
        items: [
          { name: "Vi Negre L'Origen", desc: "Garnatxa, Merlot, Sumoll.", price: "13.00" },
          { name: "Vi Blanc L'Essència", desc: "Parellada, Macabeu, Sauvignon.", price: "12.00" },
        ]
      }
    ]
  },
  {
    category: "Blancs",
    groups: [
      {
        sub: "D.O. Montsant",
        items: [
          { name: "Cairats Frescal (Afruitat)", desc: "4 mesos, Garnatxa.", price: "17.50" },
          { name: "Perlat (Lleuger)", desc: "Macabeu, Garnatxa.", price: "15.00" },
        ]
      },
      {
        sub: "D.O. Terra Alta",
        items: [
          { name: "Petites Estones (Lleuger)", desc: "Garnatxa.", price: "16.50" },
          { name: "Ennat (Afruitat)", desc: "Garnatxa, Macabeu.", price: "16.00" },
        ]
      },
      {
        sub: "D.O. Penedès",
        items: [
          { name: "La Volada (Afruitat)", desc: "Variats florals i aromàtiques.", price: "19.50" },
        ]
      },
      {
        sub: "D.O. Rueda",
        items: [
          { name: "Palomo Cojo (Afruitat)", desc: "Verdejo.", price: "16.50" },
        ]
      }
    ]
  },
  {
    category: "Rosats",
    groups: [
      {
        sub: "D.O. Terra Alta",
        items: [
          { name: "Flor de Nit (Lleuger)", desc: "Garnatxa.", price: "17.50" },
        ]
      },
      {
        sub: "D.O. Conca de Barberà",
        items: [
          { name: "Els Nanos Rosats (Lleuger)", desc: "Trepat.", price: "14.50" },
        ]
      }
    ]
  },
  {
    category: "Cava",
    groups: [
      {
        sub: "",
        items: [
          { name: "Rimat 24 Brut Natura Reserva (Eco)", desc: "madur 30 mesos, Macabeu, Perellada, Xarel·lo", price: "18.50" },
          { name: "Clos la Soleya Brut Natura (Lleuger)", desc: "Macabeu, Xarel·lo, Parellada.", price: "14.00" },
        ]
      },
      {
        sub: "",
        items: [
          { name: "Sangria de Vi de la casa", price: "9.50" }
        ]
      }
    ]
  }
];

// New Data Structure for Group Menu
const GroupMenuData = {
  title: "MENÚ DE GRUP",
  price: "39 EUROS",
  vat: "IVA INCLÒS",
  sections: [
    {
      title: "PER PICAR AL MIG DE LA TAULA",
      items: [
        "Amanida de fumats amb vinagreta d'avellana.",
        "Caneló cruixent de confit d'ànec i bolets.",
        "Assortiment de formatges i embotits.",
        "Patates braves de l'Ermita."
      ]
    },
    {
      title: "SEGONS A TRIAR",
      items: [
        "Llobarro farcit de verdures fetes a la brasa amb orio de tomaquets xerrys.",
        "Espatlla de xai al forn al estil tradicional.",
        "Timbal d'escalivada amb patata confitada i ceps.",
        "Presa duroc a la brasa amb guarnició."
      ]
    },
    {
      title: "POSTRES",
      items: [
        "Torrija d'orxata amb xocolata calenta i gelat de canyella.",
        "Caneló amb trufa i salsa toffe.",
        "Pannacotta amb fruits vermells.",
        "Sorbet de llimona amb coulis de menta."
      ]
    }
  ],
  drinks: [
    "Vi negre o Vi blanc, 1 ampolla per cada 4 persones",
    "Aigua d'un litre, 1 ampolla per cada 2 persones",
    "Pa, cafè i infusió."
  ],
  disclaimer: "*Qualsevol beguda no inclosa al menú es cobrarà a part.",
  infoNote: {
    intro: "A l’Ermita t’oferim un menú especial per a grups, una selecció de les nostres millors receptes a preus per a qualsevol pressupost.",
    allergy: "En el cas que algun comensal tingués algun tipus d’intolerància alimentària, no dubtis a dir-nos, el nostre equip de cuina s’encarregarà d’oferir les millors alternatives perquè pugui gaudir del menjar.",
    conditions: [
      "Recorda que, en el cas de triar el menú de grup, no podràs gaudir d’altres descomptes o promocions.",
      "No s’accepten tiquets restaurant ni xecs gurmet en els menús per a grups."
    ],
    contact: "Per a qualsevol informació, poden posar-se en contacte amb nosaltres, estarem encantats d’atendre’ls."
  }
};


interface MenuProps {
  activeTab: 'food' | 'wine' | 'group' | null;
  onToggleTab: (tab: 'food' | 'wine' | 'group' | null) => void;
}

const Menu: React.FC<MenuProps> = ({ activeTab, onToggleTab }) => {
  const [showGroupInfo, setShowGroupInfo] = useState(true);

  const toggleTab = (tab: 'food' | 'wine' | 'group') => {
    if (activeTab === tab) {
      onToggleTab(null);
    } else {
      onToggleTab(tab);
      
      // FIX: Forzar el scroll al inicio de la sección 'Carta' cuando cambiamos de pestaña.
      // Esto previene el efecto de "hundimiento" cuando una sección de arriba se cierra
      // y la página se encoge, dejando al usuario mirando el footer.
      setTimeout(() => {
        const section = document.getElementById('carta');
        if (section) {
           // 100px de offset para la barra de navegación fija
           const offset = 100;
           // Calculamos la posición absoluta de la sección
           const elementPosition = section.getBoundingClientRect().top + window.scrollY;
           const offsetPosition = elementPosition - offset;

           window.scrollTo({
             top: offsetPosition,
             behavior: 'smooth'
           });
        }
      }, 100);
    }
  };

  return (
    <section id="carta" className="relative py-24 min-h-screen flex items-center bg-[#1d1a15] bg-dark-texture">
      {/* Background Image: Stone Wall / Masia Texture */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1596230529625-7ee541366532?q=80&w=2070&auto=format&fit=crop" 
          alt="Rustic Stone Wall" 
          className="w-full h-full object-cover opacity-40 brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1d1a15] via-transparent to-[#1d1a15]"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 w-full">
        {/* Header - Styled like the black banner provided */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-7xl text-white font-bold tracking-[0.2em] uppercase drop-shadow-lg">
            La Carta
          </h2>
          <div className="w-full max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-primary to-transparent mt-6 mb-2"></div>
          <span className="font-hand text-primary/80 text-2xl tracking-wider">Sabors de la nostra terra</span>
        </div>

        <div className="space-y-8">
          {/* FOOD ACCORDION */}
          <div 
            id="accordion-food"
            className="bg-[#fdfbf7] bg-paper-texture shadow-2xl rounded-sm overflow-hidden border border-white/10 scroll-mt-32"
          >
            <button 
              onClick={() => toggleTab('food')}
              className={`w-full text-left px-8 py-8 flex justify-between items-center transition-colors duration-300 ${activeTab === 'food' ? 'bg-[#1a1816] text-primary' : 'bg-[#e8e4d9] hover:bg-[#dcd6c8] text-[#2c241b]'}`}
            >
              <div className="flex items-center gap-4">
                 <span className={`material-symbols-outlined text-4xl ${activeTab === 'food' ? 'text-primary' : 'text-[#8b5a2b]'}`}>restaurant_menu</span>
                 <h3 className="font-serif text-2xl md:text-4xl font-bold tracking-widest uppercase">Carta</h3>
              </div>
              <span className="material-symbols-outlined text-4xl transition-transform duration-500" style={{ transform: activeTab === 'food' ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                keyboard_arrow_down
              </span>
            </button>
            
            {/* GRID ANIMATION: Solves 'blank' issues and creates smooth height transitions */}
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${activeTab === 'food' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden min-h-0">
                  <div className="p-8 md:p-16 space-y-16 bg-[#F9F7F2] relative">
                    
                    {/* Decorative Inner Border */}
                    <div className="absolute inset-4 md:inset-6 border-4 border-double border-[#d0bb95] pointer-events-none opacity-50"></div>

                    {FoodMenuData.map((section, idx) => (
                      <div key={idx} className="relative z-10">
                        
                        {/* Centered Diamond Header Style */}
                        <div className="text-center mb-10">
                          <div className="flex items-center justify-center gap-4 mb-3">
                                <div className="h-px bg-[#8b5a2b] w-12 md:w-24 opacity-30"></div>
                                <div className="w-2 h-2 rotate-45 bg-[#8b5a2b]"></div>
                                <div className="h-px bg-[#8b5a2b] w-12 md:w-24 opacity-30"></div>
                          </div>
                          <h4 className="font-serif text-3xl font-bold text-[#2c241b] uppercase tracking-[0.2em]">{section.category}</h4>
                        </div>

                        <ul className="space-y-6">
                          {section.items.map((item, i) => (
                            <li key={i} className="group">
                              <div className="flex justify-between items-baseline gap-4 relative">
                                {/* Improved Typography: Serif for Name */}
                                <span className="font-serif font-bold text-[#2c241b] text-lg md:text-xl relative z-10 bg-[#F9F7F2] pr-4">
                                    {item.name}
                                </span>
                                
                                {/* Dotted Line - Slightly Darker */}
                                <div className="grow border-b-2 border-dotted border-[#8b5a2b] relative -top-1.5 opacity-30"></div>
                                
                                {/* Price */}
                                <span className="font-sans font-bold text-[#8b5a2b] text-xl relative z-10 bg-[#F9F7F2] pl-4">
                                    {item.price}
                                </span>
                              </div>
                            </li>
                          ))}
                        </ul>
                        {/* Disclaimer Footer for specific sections like Children's menu */}
                        {section.footer && (
                          <div className="mt-8 text-center border-t border-[#d0bb95] pt-4 mx-12">
                            <p className="font-sans font-bold text-[#8b5a2b] text-xs md:text-sm tracking-widest uppercase">{section.footer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {/* Footer deco inside accordion */}
                  <div className="bg-[#e8e4d9] p-4 text-center text-[#5c544d] text-xs font-serif italic tracking-wider">
                    Bon Profit
                  </div>
              </div>
            </div>
          </div>

          {/* GROUP MENU ACCORDION (NEW) */}
          <div 
            id="accordion-group"
            className="bg-[#fdfbf7] bg-paper-texture shadow-2xl rounded-sm overflow-hidden border border-white/10 scroll-mt-32"
          >
            <button 
              onClick={() => toggleTab('group')}
              className={`w-full text-left px-8 py-8 flex justify-between items-center transition-colors duration-300 ${activeTab === 'group' ? 'bg-[#1a1816] text-primary' : 'bg-[#e8e4d9] hover:bg-[#dcd6c8] text-[#2c241b]'}`}
            >
              <div className="flex items-center gap-4">
                 <span className={`material-symbols-outlined text-4xl ${activeTab === 'group' ? 'text-primary' : 'text-[#8b5a2b]'}`}>diversity_3</span>
                 <h3 className="font-serif text-2xl md:text-4xl font-bold tracking-widest uppercase">{GroupMenuData.title}</h3>
              </div>
              <span className="material-symbols-outlined text-4xl transition-transform duration-500" style={{ transform: activeTab === 'group' ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                keyboard_arrow_down
              </span>
            </button>
            
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${activeTab === 'group' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden min-h-0">
                  <div className="p-8 md:p-16 flex flex-col items-center bg-[#F9F7F2]">
                    
                    {/* Title Decoration */}
                    <div className="text-center mb-12">
                      <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2c241b] uppercase tracking-widest mb-2">Menú de Grup</h2>
                      <div className="w-24 h-1 bg-[#8b5a2b] mx-auto rounded-full"></div>
                    </div>

                    {/* Sections */}
                    <div className="space-y-12 w-full max-w-3xl">
                      {GroupMenuData.sections.map((section, idx) => (
                          <div key={idx} className="text-center relative">
                            {/* Diamond Separator */}
                            <div className="flex items-center justify-center gap-4 mb-6">
                                <div className="h-px bg-gray-400 w-full opacity-30"></div>
                                <div className="w-2 h-2 rotate-45 bg-[#8b5a2b]"></div>
                                <div className="h-px bg-gray-400 w-full opacity-30"></div>
                            </div>
                            
                            <h4 className="font-serif text-2xl font-bold text-[#556b2f] uppercase tracking-widest mb-6">{section.title}</h4>
                            
                            <ul className="space-y-3">
                                {section.items.map((item, i) => (
                                  <li key={i} className="font-sans text-lg text-[#2c241b] leading-relaxed">
                                    {item}
                                  </li>
                                ))}
                            </ul>
                          </div>
                      ))}
                    </div>

                    {/* Drinks & Extra Info */}
                    <div className="mt-16 text-center space-y-2 font-serif text-[#2c241b] italic text-lg">
                      {GroupMenuData.drinks.map((drink, idx) => (
                          <p key={idx}>{drink}</p>
                      ))}
                    </div>

                    <div className="mt-6 text-red-600 font-hand text-lg font-bold">
                      {GroupMenuData.disclaimer}
                    </div>

                    {/* Price */}
                    <div className="mt-12 text-center border-t-2 border-b-2 border-[#2c241b] py-6 px-12 inline-block">
                      <span className="font-serif text-4xl md:text-5xl font-bold text-[#2c241b] tracking-widest block">{GroupMenuData.price}</span>
                      <span className="font-sans text-sm font-bold text-[#8b5a2b] uppercase tracking-[0.3em]">{GroupMenuData.vat}</span>
                    </div>

                    {/* INFO NOTE - MODERN DISMISSIBLE STYLE (MOVED TO BOTTOM) */}
                    {showGroupInfo && (
                      <div className="relative w-full max-w-4xl mx-auto mt-16 bg-[#F9F7F2] border-l-4 border-[#8b5a2b] shadow-lg p-6 md:p-8 animate-[fadeIn_0.5s_ease-out]">
                        <button 
                          onClick={() => setShowGroupInfo(false)}
                          className="absolute top-2 right-2 md:top-4 md:right-4 text-[#8b5a2b]/50 hover:text-[#8b5a2b] transition-colors p-2"
                          title="Tancar avís"
                        >
                          <span className="material-symbols-outlined">close</span>
                        </button>
                        
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="shrink-0 flex justify-center md:block">
                              <span className="material-symbols-outlined text-5xl text-[#8b5a2b] bg-[#e8e4d9] rounded-full p-3">info</span>
                          </div>
                          <div className="font-sans text-[#2c241b] space-y-4 text-sm md:text-base leading-relaxed">
                              <p className="font-medium text-lg">{GroupMenuData.infoNote.intro}</p>
                              <p>{GroupMenuData.infoNote.allergy}</p>
                              <ul className="list-disc pl-5 space-y-1 text-[#556b2f] font-semibold bg-[#e8e4d9]/50 p-4 rounded-r-lg border-l-2 border-[#556b2f]">
                                {GroupMenuData.infoNote.conditions.map((cond, i) => (
                                  <li key={i}>{cond}</li>
                                ))}
                              </ul>
                              <p className="italic text-gray-500 text-xs border-t border-gray-200 pt-2">{GroupMenuData.infoNote.contact}</p>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                  <div className="bg-[#e8e4d9] p-4 text-center text-[#5c544d] text-xs font-serif italic tracking-wider">
                    Celebracions amb ànima
                  </div>
              </div>
            </div>
          </div>

          {/* WINE ACCORDION */}
          <div 
            id="accordion-wine"
            className="bg-[#fdfbf7] bg-paper-texture shadow-2xl rounded-sm overflow-hidden border border-white/10 scroll-mt-32"
          >
            <button 
              onClick={() => toggleTab('wine')}
              className={`w-full text-left px-8 py-8 flex justify-between items-center transition-colors duration-300 ${activeTab === 'wine' ? 'bg-[#1a1816] text-primary' : 'bg-[#e8e4d9] hover:bg-[#dcd6c8] text-[#2c241b]'}`}
            >
               <div className="flex items-center gap-4">
                 <span className={`material-symbols-outlined text-4xl ${activeTab === 'wine' ? 'text-primary' : 'text-[#8b5a2b]'}`}>wine_bar</span>
                 <h3 className="font-serif text-2xl md:text-4xl font-bold tracking-widest uppercase">Carta de Vins</h3>
              </div>
              <span className="material-symbols-outlined text-4xl transition-transform duration-500" style={{ transform: activeTab === 'wine' ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                keyboard_arrow_down
              </span>
            </button>
            
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${activeTab === 'wine' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden min-h-0">
                  <div className="p-8 md:p-16 space-y-16">
                    {WineMenuData.map((section, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-center mb-10">
                          <div className="h-px bg-[#8b5a2b] w-12 opacity-50"></div>
                          <h4 className="font-serif text-3xl md:text-4xl font-bold text-[#2c241b] uppercase tracking-[0.2em] px-6">{section.category}</h4>
                          <div className="h-px bg-[#8b5a2b] w-12 opacity-50"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                            {section.groups.map((group, gIdx) => (
                              <div key={gIdx} className="break-inside-avoid">
                                {group.sub && (
                                  <h5 className="font-serif font-bold text-[#556b2f] italic text-xl mb-4 border-b border-[#e5e0d5] pb-2 inline-block">{group.sub}</h5>
                                )}
                                <ul className="space-y-5">
                                    {group.items.map((item, i) => (
                                      <li key={i} className="mb-4">
                                        <div className="flex justify-between items-start gap-4">
                                          <div>
                                            <span className="font-sans font-bold text-[#2c241b] text-lg block">{item.name}</span>
                                            {item.desc && (
                                              <span className="font-hand text-gray-500 text-lg leading-none">{item.desc}</span>
                                            )}
                                          </div>
                                          <span className="font-serif font-bold text-[#8b5a2b] text-lg shrink-0">{item.price}</span>
                                        </div>
                                      </li>
                                    ))}
                                </ul>
                              </div>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[#e8e4d9] p-4 text-center text-[#5c544d] text-xs font-serif italic tracking-wider">
                    Salut!
                  </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12 text-white/50 text-sm font-sans italic">
          * Preus en euros, impostos inclosos. Consultar al·lèrgens al personal de sala.
        </div>

      </div>
    </section>
  );
};

export default Menu;