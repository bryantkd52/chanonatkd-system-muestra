(function(){
  let activeTabKey = "principiantes";
  let selectedWeekday = new Date().getDay();
  const weekdayNames = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  function plainDay(value){return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();}
  function assignedToday(item, weekday){
    const d = plainDay(item?.dia || item?.dias || "");
    if(weekday === 0) return false;
    if(!d || /antes de|cada entrenamiento|todos los dias|lunes a sabado/.test(d)) return true;
    return d.includes(plainDay(weekdayNames[weekday]));
  }
  function dailyItems(items){return (Array.isArray(items) ? items : []).filter(item=>assignedToday(item, selectedWeekday));}
  function renderWeekdays(){
    return `<div class="system-weekdays" aria-label="Día de entrenamiento">${[1,2,3,4,5,6,0].map(day=>`<button class="system-weekday ${selectedWeekday===day?'active':''}" type="button" data-weekday="${day}" aria-pressed="${selectedWeekday===day}">${weekdayNames[day]}</button>`).join("")}</div>`;
  }
  let poomsaeLibraryState = {
    poomsae: "Taeguk 1",
    linea: "1",
    searched: false
  };

  const SPECIAL_POOMSAE = "Ejercicios especiales";
  const POOMSAE_LINE_COUNTS = [
    { nombre:"Taeguk 1", lineas:6 },
    { nombre:"Taeguk 2", lineas:6 },
    { nombre:"Taeguk 3", lineas:6 },
    { nombre:"Taeguk 4", lineas:6 },
    { nombre:"Taeguk 5", lineas:6 },
    { nombre:"Taeguk 6", lineas:6 },
    { nombre:"Taeguk 7", lineas:6 },
    { nombre:"Taeguk 8", lineas:6 },
    { nombre:"Koryo", lineas:4 },
    { nombre:"Keumgang", lineas:9 },
    { nombre:"Taebaek", lineas:5 },
    { nombre:"Pyonwong", lineas:4 },
    { nombre:"Sipjin", lineas:4 },
    { nombre:SPECIAL_POOMSAE, lineas:1, especial:true }
  ];

  function media(titulo, url, tipo){
    return {
      titulo,
      url,
      tipo: tipo || "video",
      dia: "Según indicación de Bryan",
      enfoque: "Recurso existente del banco ChanonaTKD para trabajar esta parte de la poomsae.",
      reps: "Según indicación del profesor"
    };
  }

  function pendingItem(poomsae, linea){
    return {
      titulo: `${poomsae} - Línea ${linea}: pendiente`,
      tipo: "info",
      dia: "Según indicación de Bryan",
      enfoque: "Todavía no hay recurso específico confirmado en el banco visible de la plataforma para esta línea.",
      reps: "pendiente"
    };
  }

  function key(poomsae, linea){ return `${poomsae}|${linea}`; }
  function isSpecialPoomsae(name){ return name === SPECIAL_POOMSAE; }

  const FULL_POOMSAE = {
    "Taeguk 1": [
      media("Taeguk 1 completo", "#muestra"),
      media("Taeguk 1 - Espejo paso a paso", "#muestra"),
      media("Taeguk 1 - Paso a paso EN CASA", "#muestra")
    ],
    "Taeguk 2": [media("Taeguk 2 completo", "#muestra")],
    "Taeguk 3": [media("Taeguk 3 completo", "#muestra")],
    "Taeguk 4": [media("Taeguk 4 - Completo", "#muestra")],
    "Pyonwong": [media("Pyonwong completo", "#muestra")]
  };

  const LINE_RESOURCES = {
    [key("Taeguk 1","2")]: [media("Taeguk 1 - L2 pies y manos", "#muestra")],
    [key("Taeguk 4","1")]: [
      media("Inicio con twit kubi (solo posición)", "#muestra"),
      media("Transicion manos y pies L1 T4", "#muestra"),
      media("Transicion con manos L1 a 2 T4", "#muestra"),
      media("Transicion pies L1 a la 2 t4", "#muestra")
    ],
    [key("Taeguk 4","2")]: [
      media("Ap chagui, prep y aterrizaje correcto", "#muestra"),
      media("Linea 2 yop chagui aterrizaje Taeguk 4", "#muestra"),
      media("Aterrizaje Yop a Twit kubi - L2 T4", "#muestra"),
      media("L2 T4 mas lento yop chaguis", "#muestra"),
      media("L2 yop chaguis T4", "#muestra")
    ],
    [key("Taeguk 4","3")]: [
      media("Transicion L2 a 3 T4 - pies", "#muestra"),
      media("Transicion L3 a L4 de T4 - taeguk 4", "#muestra")
    ],
    [key("Taeguk 4","4")]: [media("Ap + Backfist de T4 L4 - Taeguk 4", "#muestra")],
    [key("Taeguk 5","1")]: [media("Transición doble montong makki - L1 a L2 T5", "#muestra")],
    [key("Taeguk 5","2")]: [
      media("Correcto aterrizaje y prep golpe revés- L2 T5", "#muestra"),
      media("Talones transicion - L2 T5", "#muestra"),
      media("Circuito aterrizaje + prep - T5 L2", "#muestra")
    ],
    [key("Taeguk 5","3")]: [media("Sonnal y codazo + timing - T5 L3", "#muestra")],
    [key("Taeguk 5","4")]: [media("Are + montong + Ap - T5 L4", "#muestra")],
    [key("Taeguk 5","5")]: [
      media("Olgul + Yop +Codazo - T5 L5", "#muestra"),
      media("Yop Chagui - Taeguk 5 T5 - L5", "#muestra")
    ],
    [key("Taeguk 5","6")]: [
      media("Are + Ap + Golpe - T5 L6", "#muestra"),
      media("Taeguk 5 - Ajuste rápido camara y puño costado", "#muestra")
    ],
    [key("Taeguk 6","2")]: [
      media("Posicion de puños en Dollyo Chagui", "#muestra"),
      media("Postura y alineacion en aterrizaje dollyo chagui", "#muestra")
    ],
    [key("Taeguk 6","3")]: [media("L2 a L3 de Taeguk 6 - T6", "#muestra")],
    [key("Taeguk 6","4")]: [
      media("5 seconds Taeguk 6 - T6 L4", "#muestra"),
      media("Posicion de puños en Dollyo Chagui", "#muestra"),
      media("Postura y alineacion en aterrizaje dollyo chagui", "#muestra")
    ],
    [key("Taeguk 6","6")]: [
      media("Sonnal + golpe + ap y twit kubis - T6 L6", "#muestra"),
      media("Defensa a la cara Taeguk 6", "#muestra"),
      media("Twit Kubi hacia atras - Transiciones", "#muestra")
    ],
    [key("Taeguk 7","1")]: [
      media("Línea 1 Taeguk 7", "#muestra"),
      media("Línea 1 Taeguk 7 - T7 L1", "#muestra"),
      media("Segundo Mov Taeguk 7", "#muestra")
    ],
    [key("Taeguk 7","2")]: [
      media("Línea 2 Taeguk 7", "#muestra"),
      media("L2 Taeguk 7 - T7 L2", "#muestra"),
      media("Transicion Twit Kubi a Twit Kubi fluido", "#muestra")
    ],
    [key("Taeguk 7","3")]: [
      media("Linea 3 taeguk 7", "#muestra"),
      media("L3 Taeguk 7 - T7 L3", "#muestra"),
      media("Transicion L3 a 4 Taeguk 7", "#muestra")
    ],
    [key("Taeguk 7","4")]: [
      media("5 seconds Taeguk 7 - T7 L4", "#muestra"),
      media("Kawi makki", "#muestra"),
      media("Taeguk 7 transición línea 4 a la 5 en 2 pasos", "#muestra")
    ],
    [key("Taeguk 7","5")]: [
      media("Taeguk 7 línea 5 rodilla, inclinación y aterrizaje", "#muestra"),
      media("Taeguk 7 línea 5 transición a ap kubi", "#muestra"),
      media("Doble puño costado linea 5 taeguk 7", "#muestra"),
      media("Linea 5 taeguk 7", "#muestra"),
      media("Codazo mano taeguk 7", "#muestra"),
      media("Ap chagui mano taeguk 7", "#muestra")
    ],
    [key("Taeguk 8","1")]: [
      media("Taeguk 8 - Primer movimiento", "#muestra"),
      media("Doble golpe correcto", "#muestra"),
      media("Aterrizaje ap kubi + golpe medio", "#muestra"),
      media("Transición Taeguk 8 - L1 a L2 T8", "#muestra")
    ],
    [key("Taeguk 8","2")]: [
      media("Transicion hacia ap kubi L2 T8 - Taeguk 8", "#muestra"),
      media("Linea 2 Taeguk 8 - golpe lento", "#muestra"),
      media("Transicion a Ap Kubi + Golpe medio - T8", "#muestra")
    ],
    [key("Taeguk 8","3")]: [media("L3 Taeguk 8 - T8 L3", "#muestra")],
    [key("Taeguk 8","4")]: [media("L4 Taeguk 8 - T8 L4", "#muestra")],
    [key("Taeguk 8","5")]: [
      media("L5 Taeguk 8 - T8 L5", "#muestra"),
      media("Doble Ap Chagui + Aterrizaje - Taeguk 8", "#muestra")
    ],
    [key("Taeguk 8","6")]: [
      media("L6 Taeguk 8 - T8 L6", "#muestra"),
      media("Doble Ap Chagui + Aterrizaje - Taeguk 8", "#muestra")
    ],
    [key("Koryo","1")]: [
      media("Linea 1 Koryo - Precisión + Timing", "#muestra"),
      media("Inicio con twit kubi (solo posición)", "#muestra"),
      media("Koryo L1 hold yop + Pyonwong", "#muestra")
    ],
    [key("Koryo","2")]: [
      media("Linea 2 Koryo - 2.1 ap chagui + golpes", "#muestra"),
      media("Linea 2.2 Koryo", "#muestra"),
      media("Circuito Hold con banda L2 Koryo", "#muestra")
    ],
    [key("Koryo","3")]: [
      media("Koryo L3 - Lado derecho", "#muestra"),
      media("Koryo L3 - Lado izquierdo", "#muestra"),
      media("Koryo L3 - Concentración 8 seg", "#muestra"),
      media("Linea 3 Koryo - Sentadilla y camara", "#muestra")
    ],
    [key("Koryo","4")]: [media("Koryo L4 - Golpes y defensas", "#muestra")],
    [key("Taebaek","3")]: [media("L3 Taebaek - Correcta ejecución por movimiento", "#muestra")],
    [key("Pyonwong","1")]: [
      media("Inicio con twit kubi (solo posición)", "#muestra"),
      media("Pyonwong + Sonnal Montong Bakkat Makki", "#muestra")
    ],
    [key("Pyonwong","2")]: [media("Pyonwong - Codazo a Codazo - Derecha a izquierda", "#muestra")],
    [key("Pyonwong","3")]: [media("Keumgang position + Yop Chagui - Pyonwong", "#muestra")],
    [key("Pyonwong","4")]: [media("Pyonwong - Santul hasta final", "#muestra")],
    [key("Sipjin","1")]: [
      media("Primer Mov Sipjin", "#muestra"),
      media("Segundo Mov Sipjin", "#muestra"),
      media("Segundo Mov lento de sipjin", "#muestra"),
      media("Segundo Mov lento", "#muestra"),
      media("Inicio con twit kubi (solo posición)", "#muestra")
    ],
    [key("Sipjin","2")]: [
      media("Santul Makki Sipjin", "#muestra"),
      media("Golpe lateral sipjin", "#muestra"),
      media("Codazo y giro transicion sipjin", "#muestra"),
      media("L2 Sipjin - L2.2", "#muestra"),
      media("L2 Sipjin - L2.3", "#muestra")
    ]
  };

  const SPECIAL_EXERCISES = [
    media("Chuchum + Giro + Jakdari + Yop - Ejercicio", "#muestra"),
    media("Sonnal Montong Bakkat Makki direccion", "#muestra"),
    media("Transicion twit kubi a ap kubi", "#muestra"),
    media("Transicion ap kubi a ap kubi - versión 1", "#muestra"),
    media("Transicion Ap Kubi a Ap Kubi - versión 2", "#muestra"),
    media("Preparacion correcta del golpe", "#muestra"),
    media("Puños al pecho ap chagui", "#muestra"),
    media("Transicion lateral a frontal Ap Kubi a Ap Kubi", "#muestra"),
    media("Transicion Twit Kubi a Twit Kubi", "#muestra"),
    media("Transicion Twit Kubi", "#muestra"),
    media("Transicion Twit Kubi al frente", "#muestra"),
    media("Transicion ap kubi + peso y talon", "#muestra"),
    media("Transicion ap seogui", "#muestra"),
    media("Transicion + Elevacion de talon", "#muestra")
  ];

  function uniqueItems(items){
    const seen = new Set();
    return items.filter(item=>{
      const marker = `${item.titulo}|${item.url || ""}`;
      if(seen.has(marker)) return false;
      seen.add(marker);
      return true;
    });
  }

  function isSystemPlan(plan){
    return Array.isArray(plan?.sistemaTabs) && plan.sistemaTabs.length > 0;
  }

  function getSystemTabs(plan){
    const tabs = Array.isArray(plan?.sistemaTabs) ? plan.sistemaTabs : [];
    return [
      ...tabs.filter(tab => tab.id !== "clases" && tab.id !== "herramientas"),
      { id: "clases", titulo: "Clases" },
      {
        id: "herramientas",
        titulo: "Herramientas",
        subtitulo: "Cronómetro + BOT",
        descripcion: "Aquí están las herramientas generales del sistema: racha, temporizador, ChanonaTKD BOT y el botón grande para marcar entrenamiento.",
        recomendacion: "Usa esta pestaña para medir tiempos, hacer preguntas rápidas y marcar tu avance."
      }
    ];
  }

  function tabButton(tab, isActive){
    return `
      <button class="systemTabButton ${isActive ? "active" : ""}" type="button" data-system-tab="${safeHtml(tab.id)}" aria-selected="${isActive}">
        <span>${safeHtml(tab.titulo)}</span>
        <small>${safeHtml(tab.subtitulo || "")}</small>
      </button>`;
  }

  function renderSystemIntro(plan){
    return section("system-intro", "ChanonaTKD System por niveles", "Nueva estructura", `
      <p>${safeHtml(plan.enfoque || "Elige la pestaña que Bryan te indique.")}</p>
      <div class="systemNotice">
        <strong>Importante:</strong> Esta página muestra varias opciones; trabaja solamente el nivel indicado por el Profesor Chanona.
      </div>`);
  }

  function renderSystemTabsNav(plan){
    const tabs = getSystemTabs(plan);
    if(!tabs.some(t => t.id === activeTabKey)) activeTabKey = tabs[0]?.id || "principiantes";
    return `
      <nav class="systemTabsShell" aria-label="Niveles de ChanonaTKD System">
        ${tabs.map(tab => tabButton(tab, tab.id === activeTabKey)).join("")}
      </nav>`;
  }

  function tabResumen(tab){
    const freqItems = Array.isArray(tab.frecuencias) && tab.frecuencias.length
      ? tab.frecuencias
      : [
          tab.chanonaflexDias ? `ChanonaFlex: ${tab.chanonaflexDias}` : "",
          tab.isometricoDias ? `Isométricos: ${tab.isometricoDias}` : "",
          tab.pateoDias ? `Pateo técnico: ${tab.pateoDias}` : "",
          tab.poomsaeDias ? `Poomsae: ${tab.poomsaeDias}` : ""
        ].filter(Boolean);

    const freq = freqItems.length
      ? `<ul>${freqItems.map(x=>`<li>${safeHtml(x)}</li>`).join("")}</ul>`
      : `<div class="empty">Sin frecuencia definida.</div>`;

    const note = tab.recomendacion ? `<div class="systemNotice"><strong>Indicación:</strong> ${safeHtml(tab.recomendacion)}</div>` : "";
    return section(`tab-${tab.id}-resumen`, `Pestaña: ${tab.titulo}`, tab.subtitulo || "Ruta de entrenamiento", `
      <p>${safeHtml(tab.descripcion || "")}</p>
      ${note}
      ${freq}`);
  }

  function renderTextInstructions(items){
    const arr = Array.isArray(items) ? items.filter(Boolean) : [];
    if(!arr.length) return `<div class="empty">Sin indicaciones extras.</div>`;
    return `
      <div class="textInstructions">
        <ol>
          ${arr.map(x=>`<li>${safeHtml(typeof x === "string" ? x : (x.texto || x.text || x.titulo || ""))}</li>`).join("")}
        </ol>
      </div>`;
  }

  function groupPoomsaeInstructions(items){
    const arr = Array.isArray(items) ? items.filter(Boolean).map(x=>String(typeof x === "string" ? x : (x.texto || x.text || x.titulo || ""))) : [];
    const groups = {};
    let intro = "";
    arr.forEach(text=>{
      const match = text.match(/^(Taeguk \d+|Koryo|Keumgang)\s*[—-]\s*(.+)$/);
      if(match){
        if(!groups[match[1]]) groups[match[1]] = [];
        groups[match[1]].push(match[2]);
      }else if(!intro){
        intro = text;
      }
    });
    return { intro, groups };
  }

  function renderPoomsaeInstructions(tab){
    const grouped = groupPoomsaeInstructions(tab.indicacionesExtras);
    const hasItems = Object.values(grouped.groups).some(items=>items.length);
    if(!hasItems) return "";

    const groupsHtml = Object.entries(grouped.groups).map(([name, items])=>{
      if(!items.length) return "";
      return `
        <section class="poomsaeInstructionGroup">
          <h5>${safeHtml(name)}</h5>
          <ol>
            ${items.map(text=>`<li>${safeHtml(text)}</li>`).join("")}
          </ol>
        </section>`;
    }).join("");

    return section(`tab-${tab.id}-indicaciones-boton`, "Indicaciones del profesor", Object.keys(grouped.groups).join(", "), `
      <div class="poomsaeInstructionsLauncher">
        <button id="openPoomsaeInstructions" class="action primary poomsaeInstructionsOpen" type="button">Abrir indicaciones</button>
      </div>
      <dialog id="poomsaeInstructionsDialog" class="poomsaeInstructionsDialog" aria-labelledby="poomsaeInstructionsTitle">
        <div class="poomsaeInstructionsSheet">
          <header class="poomsaeInstructionsHeader">
            <div>
              <p class="eyebrow">Correcciones técnicas</p>
              <h4 id="poomsaeInstructionsTitle">Indicaciones del profesor</h4>
            </div>
            <button id="closePoomsaeInstructions" class="poomsaeInstructionsClose" type="button" aria-label="Cerrar indicaciones">×</button>
          </header>
          ${grouped.intro ? `<p class="poomsaeInstructionsIntro">${safeHtml(grouped.intro)}</p>` : ""}
          <div class="poomsaeInstructionGroups">${groupsHtml}</div>
        </div>
      </dialog>`);
  }

  function setupPoomsaeInstructions(){
    const openBtn = document.getElementById("openPoomsaeInstructions");
    const closeBtn = document.getElementById("closePoomsaeInstructions");
    const dialog = document.getElementById("poomsaeInstructionsDialog");
    if(!openBtn || !closeBtn || !dialog) return;

    const close = ()=>{
      if(typeof dialog.close === "function" && dialog.open) dialog.close();
      else dialog.removeAttribute("open");
    };

    openBtn.addEventListener("click", ()=>{
      if(typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });

    closeBtn.addEventListener("click", close);
    dialog.addEventListener("click", event=>{
      if(event.target === dialog) close();
    });
  }

  function getLineCount(poomsaeName){
    return (POOMSAE_LINE_COUNTS.find(x => x.nombre === poomsaeName) || POOMSAE_LINE_COUNTS[0]).lineas;
  }

  function renderLineOptions(poomsaeName){
    if(isSpecialPoomsae(poomsaeName)){
      return `<option value="especiales" selected>Ejercicios</option>`;
    }
    const count = getLineCount(poomsaeName);
    return Array.from({length:count}, (_,i)=>String(i+1))
      .map(n=>`<option value="${n}" ${n === String(poomsaeLibraryState.linea) ? "selected" : ""}>Línea ${n}</option>`)
      .join("");
  }

  function poomsaeOptions(){
    return POOMSAE_LINE_COUNTS.map(x=>`<option value="${safeHtml(x.nombre)}" ${x.nombre === poomsaeLibraryState.poomsae ? "selected" : ""}>${safeHtml(x.nombre)}</option>`).join("");
  }

  function buildPoomsaeLineItems(poomsaeName, lineNumber){
    if(isSpecialPoomsae(poomsaeName)) return SPECIAL_EXERCISES;
    const exact = LINE_RESOURCES[key(poomsaeName, lineNumber)] || [];
    const full = FULL_POOMSAE[poomsaeName] || [];
    if(exact.length) return uniqueItems([...exact, ...full]);
    if(full.length) return uniqueItems([...full, pendingItem(poomsaeName, lineNumber)]);
    return [pendingItem(poomsaeName, lineNumber)];
  }

  function renderPoomsaeSearchResults(){
    if(!poomsaeLibraryState.searched){
      return `
        <div class="poomsaeEmptyState">
          <strong>Cómo usarlo:</strong>
          <p>Elige una poomsae, elige una línea y presiona <b>Buscar</b>. Ahí aparecerán los recursos existentes o la tarjeta <b>pendiente</b> cuando todavía no haya material confirmado.</p>
          <p>Ejemplo: Bryan puede decirte “esta semana trabaja Taeguk 4 línea 1 y enfócate en el movimiento que vimos”.</p>
        </div>`;
    }
    const p = poomsaeLibraryState.poomsae;
    const line = poomsaeLibraryState.linea;
    const label = isSpecialPoomsae(p) ? "Ejercicios especiales" : `${safeHtml(p)} • Línea ${safeHtml(line)}`;
    return `
      <div class="poomsaeResultTitle">
        <strong>Resultado:</strong> ${label}
      </div>
      ${renderList(buildPoomsaeLineItems(p, line), isSpecialPoomsae(p) ? "Ejercicio" : "Poomsae", "Según indicación de Bryan")}`;
  }

  function renderPoomsaeLibrary(tab){
    return section(`tab-${tab.id}-buscador`, "Buscador de Poomsae", "Selecciona poomsae y línea", `
      <div class="poomsaeFinder">
        <div class="poomsaeFinderGrid">
          <label>
            <span>Poomsae</span>
            <select id="poomsaeNameSelect">${poomsaeOptions()}</select>
          </label>
          <label>
            <span>Línea</span>
            <select id="poomsaeLineSelect">${renderLineOptions(poomsaeLibraryState.poomsae)}</select>
          </label>
          <button id="poomsaeSearchBtn" class="action primary" type="button">🔎 Buscar</button>
        </div>
        <div class="systemNotice">
          <strong>Uso:</strong> Busca exactamente la poomsae y línea que Bryan te indique. También puedes explorar otras líneas para repasar.
        </div>
      </div>
      <div id="poomsaeSearchResults" class="poomsaeSearchResults">${renderPoomsaeSearchResults()}</div>`);
  }

  function setupPoomsaeLibrary(){
    const poomsaeSelect = document.getElementById("poomsaeNameSelect");
    const lineSelect = document.getElementById("poomsaeLineSelect");
    const searchBtn = document.getElementById("poomsaeSearchBtn");
    const results = document.getElementById("poomsaeSearchResults");
    if(!poomsaeSelect || !lineSelect || !searchBtn || !results) return;

    function syncLineOptions(){
      if(isSpecialPoomsae(poomsaeSelect.value)){
        poomsaeLibraryState.linea = "especiales";
        lineSelect.innerHTML = renderLineOptions(poomsaeSelect.value);
        return;
      }
      const count = getLineCount(poomsaeSelect.value);
      const current = Math.min(Number(poomsaeLibraryState.linea || 1), count);
      poomsaeLibraryState.linea = String(current || 1);
      lineSelect.innerHTML = Array.from({length:count}, (_,i)=>String(i+1))
        .map(n=>`<option value="${n}" ${n === poomsaeLibraryState.linea ? "selected" : ""}>Línea ${n}</option>`)
        .join("");
    }

    poomsaeSelect.addEventListener("change", ()=>{
      poomsaeLibraryState.poomsae = poomsaeSelect.value;
      poomsaeLibraryState.linea = isSpecialPoomsae(poomsaeSelect.value) ? "especiales" : "1";
      poomsaeLibraryState.searched = false;
      syncLineOptions();
      results.innerHTML = renderPoomsaeSearchResults();
    });

    lineSelect.addEventListener("change", ()=>{
      poomsaeLibraryState.linea = lineSelect.value;
      poomsaeLibraryState.searched = false;
      results.innerHTML = renderPoomsaeSearchResults();
    });

    searchBtn.addEventListener("click", ()=>{
      poomsaeLibraryState.poomsae = poomsaeSelect.value;
      poomsaeLibraryState.linea = lineSelect.value;
      poomsaeLibraryState.searched = true;
      results.innerHTML = renderPoomsaeSearchResults();
    });
  }

  function renderTrainingTab(tab){
    const split = splitPoomsae(tab);
    const notas = Array.isArray(tab.notasFinales) ? tab.notasFinales : [];
    const calentamientoTitulo = tab.calentamientoTitulo || (tab.id === "principiantes" ? "Calentamiento" : "Calentamiento y activación");
    const parts = [tabResumen(tab)];

    // Preserve the source plan. Day filtering only affects the current view.
    tab = {...tab, calentamiento:dailyItems(tab.calentamiento), chanonaflex:dailyItems(tab.chanonaflex), isometrico:dailyItems(tab.isometrico), pateoTecnico:dailyItems(tab.pateoTecnico)};
    if(selectedWeekday === 0 && tab.id !== "poomsae"){
      parts.push(section(`tab-${tab.id}-descanso`, "Día de descanso", "Domingo", "<p>Hoy puedes descansar y recuperarte. Tus clases y herramientas siguen disponibles.</p>"));
      return parts.join("");
    }

    if(tab.id === "principiantes"){
      if(tab.calentamiento.length) parts.push(section(`tab-${tab.id}-calentamiento`, calentamientoTitulo, "Preparación inicial", renderList(tab.calentamiento, "", "", true)));
      if(tab.chanonaflex.length) parts.push(section(`tab-${tab.id}-chanonaflex`, "ChanonaFlex", "Flexibilidad", renderList(tab.chanonaflex, "", "", true)));
      if(tab.isometrico.length) parts.push(section(`tab-${tab.id}-isometricos`, "Isométrico activo", "Fuerza y control", renderList(tab.isometrico, "", "", true, true)));
      if(tab.pateoTecnico.length) parts.push(section(`tab-${tab.id}-pateo`, "Pateo técnico", "Exclusivo para principiantes", renderList(tab.pateoTecnico, "", "", true, true)));
    }else if(tab.id === "intermedios" || tab.id === "avanzados"){
      if(tab.calentamiento.length) parts.push(section(`tab-${tab.id}-calentamiento`, calentamientoTitulo, "Preparación inicial", renderList(tab.calentamiento, "", "", true)));
      if(tab.chanonaflex.length) parts.push(section(`tab-${tab.id}-chanonaflex`, "ChanonaFlex", "Flexibilidad", renderList(tab.chanonaflex, "", "", true)));
      if(tab.isometrico.length) parts.push(section(`tab-${tab.id}-isometricos`, "Isométrico activo", "Fuerza y control", renderList(tab.isometrico, "", "", true, true)));
    }else if(tab.id === "pateo"){
      parts.push(section(`tab-${tab.id}-pateo`, "Pateo técnico", "Común para intermedios y avanzados", tab.pateoTecnico.length ? renderList(tab.pateoTecnico, "", "", true, true) : '<div class="empty">No hay pateo asignado para este día.</div>'));
    }else if(tab.id === "poomsae"){
      const previous = selectedWeekday === 0 ? [] : dailyItems(tab.poomsae).map((item,index)=>({...item,titulo:`Práctica ${index+1}`,dia:weekdayNames[selectedWeekday]}));
      if(previous.length) parts.push(section("tab-poomsae-cronograma", "Prácticas de poomsae", "Referencias de la programación anterior", `<p>Estas prácticas corresponden a la programación anterior. Consúltalas como referencia.</p>${renderList(previous, "", weekdayNames[selectedWeekday], true, true)}`));
      if(selectedWeekday === 0) parts.push(section("tab-poomsae-descanso", "Día de descanso", "Domingo", "<p>Hoy puedes descansar y recuperarte. El buscador permanece disponible.</p>"));
      parts.push(renderPoomsaeLibrary(tab));
      parts.push(renderPoomsaeInstructions(tab));


    }else{
      if(Array.isArray(tab.calentamiento) && tab.calentamiento.length) parts.push(section(`tab-${tab.id}-calentamiento`, calentamientoTitulo, "Preparación inicial", renderList(tab.calentamiento, "Calentamiento", "Antes de entrenar")));
      if(Array.isArray(tab.chanonaflex) && tab.chanonaflex.length) parts.push(section(`tab-${tab.id}-chanonaflex`, "ChanonaFlex", "Flexibilidad", renderList(tab.chanonaflex, "ChanonaFlex", tab.chanonaflexDias)));
      if(Array.isArray(tab.isometrico) && tab.isometrico.length) parts.push(section(`tab-${tab.id}-isometricos`, "Isométrico activo", "Fuerza y control", renderList(tab.isometrico, "Isométrico", tab.isometricoDias)));
      if(Array.isArray(tab.pateoTecnico) && tab.pateoTecnico.length) parts.push(section(`tab-${tab.id}-pateo`, "Pateo técnico", "Ap Chagui / Yop Chagui", renderList(tab.pateoTecnico, "Pateo", tab.pateoDias)));
      if(split.poomsae.length) parts.push(section(`tab-${tab.id}-poomsae`, "Poomsae", "Técnica específica", renderList(split.poomsae, "Poomsae", tab.poomsaeDias)));
      if(split.clasesGrabadas.length) parts.push(section(`tab-${tab.id}-clases`, "Clases grabadas", "Sesiones completas", renderList(split.clasesGrabadas, "Clase", "Cuando corresponda")));
    }

    if(tab.id !== "poomsae"){
      parts.push(section(`tab-${tab.id}-extras`, "Indicaciones del profesor", "Lectura importante", renderTextInstructions(tab.indicacionesExtras)));
    }
    parts.push(section(`tab-${tab.id}-notas`, "Notas finales", "Mensaje del profesor", notas.length ? `<ul>${notas.map(x=>`<li>${safeHtml(x)}</li>`).join("")}</ul>` : `<div class="empty">Sin notas finales.</div>`));
    return parts.join("");
  }

  function renderClassesTab(){
    const libraries = window.systemClassLibraries || {};
    return [["poomsae", "Poomsae"], ["pateo", "Pateo"], ["flexibilidad", "Flexibilidad"], ["sesiones", "Sesiones"]].map(([id, title]) => {
      const items = libraries[id] || [];
      return `<section class="section classLibrary" data-toggle-ready="true">
        <div class="sectionHead"><h3>${title}</h3></div>
        <div class="sectionBody">
          <details><summary class="action primary classListToggle">⬇ Ver listado</summary>
            ${items.length ? `<div class="poomsaeFinderGrid">
              <label for="class-select-${id}">Selecciona una clase<select id="class-select-${id}">${items.map((item, index) => `<option value="${index}">${safeHtml(item.titulo)}</option>`).join("")}</select></label>
              <button class="action primary" type="button" data-class-search="${id}">🔎 Buscar</button>
            </div>` : `<p class="empty">Todavía no hay clases disponibles.</p>`}
          </details>
          <div id="class-results-${id}" class="poomsaeSearchResults" aria-live="polite"></div>
        </div>
      </section>`;
    }).join("");
  }

  function setupClassesTab(){
    document.querySelectorAll("[data-class-search]").forEach(button => {
      button.addEventListener("click", () => {
        const id = button.dataset.classSearch;
        const item = window.systemClassLibraries[id][Number(document.getElementById(`class-select-${id}`).value)];
        if(!item) return;
        document.getElementById(`class-results-${id}`).innerHTML = `<article class="itemRow">
          <p class="itemTitle">${safeHtml(item.titulo)}</p>
          <div class="meta">${safeHtml(item.enfoque || "")}</div>
          <div class="actions"><a class="action primary" href="${safeHtml(item.url)}" target="_blank" rel="noreferrer">▶ Ver video</a></div>
        </article>`;
      });
    });
  }

  function renderToolsTab(){
    return [
      section("herramientas-resumen", "Herramientas generales", "Cronómetro + BOT", `
        <p>Esta pestaña concentra las herramientas que sirven para cualquier nivel: medir tiempos, preguntar al BOT y marcar la racha de entrenamiento.</p>
        <div class="systemNotice"><strong>Recuerda:</strong> El BOT orienta, pero no reemplaza la indicación de Bryan.</div>`),
      renderStreakSection(),
      renderTimerSection(),
      renderBotSection(),
      renderHerramientasExperiencia(planActual, true),
      renderTodayCheck()
    ].join("");
  }

  function renderFloatingTopButton(){
    return `<button id="systemBackTop" class="systemBackTop" type="button" aria-label="Subir al inicio">↑</button>`;
  }

  function setupFloatingTopButton(){
    const btn = document.getElementById("systemBackTop");
    if(!btn) return;
    btn.addEventListener("click", ()=>{
      window.scrollTo({ top:0, behavior:"smooth" });
    });
  }

  function renderSystemPage(plan, alumno){
    const root = document.getElementById("content");
    if(!root) return;
    const tabs = getSystemTabs(plan);
    const active = tabs.find(t => t.id === activeTabKey) || tabs[0];
    const activeContent = active.id === "herramientas" ? renderToolsTab() : active.id === "clases" ? renderClassesTab() : renderTrainingTab(active);

    root.innerHTML = [
      renderSystemIntro(plan),
      renderRutaSystem(),
      renderSystemTabsNav(plan),
      !["clases","herramientas"].includes(active.id) ? renderWeekdays() : "",
      `<div class="systemTabPanel" data-active-tab="${safeHtml(active.id)}">${activeContent}</div>`,
      renderFloatingTopButton()
    ].join("");

    root.querySelectorAll("[data-system-tab]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        activeTabKey = btn.dataset.systemTab;
        renderSystemPage(plan, alumno);
      });
    });
    root.querySelectorAll("[data-weekday]").forEach(btn=>btn.addEventListener("click",()=>{
      selectedWeekday=Number(btn.dataset.weekday);
      renderSystemPage(plan, alumno);
    }));

    window.preparePlanSections?.();
    setupFloatingTopButton();
    if(active.id === "clases") setupClassesTab();

    if(active.id === "herramientas"){
      setupStreak();
      setupTimer();
      setupBot();
      setupExperiencia();
      setupTodayCheck();
    }

    if(active.id === "poomsae"){
      setupPoomsaeLibrary();
      setupPoomsaeInstructions();
    }

    const scrollBtn = document.getElementById("scrollTodayBtn");
    if(scrollBtn){
      scrollBtn.onclick = ()=>{
        activeTabKey = "herramientas";
        renderSystemPage(plan, alumno);
        setTimeout(()=>document.getElementById("todayCheckPanel")?.scrollIntoView({ behavior:"smooth" }), 50);
      };
    }
  }

  const legacyRenderPage = window.renderPage;
  renderPage = function(plan, alumno){
    if(isSystemPlan(plan) && (window.alumnoId === "chanonatkd_system" || "chanonatkd_system" === "chanonatkd_system")){
      renderSystemPage(plan, alumno);
      return;
    }
    legacyRenderPage(plan, alumno);
  };

  const legacyAllPlanItems = window.allPlanItems;
  allPlanItems = function(){
    const p = window.planActual || planActual || {};
    if(isSystemPlan(p)){
      const items = [];
      p.sistemaTabs.forEach(tab=>{
        const split = splitPoomsae(tab);
        items.push(
          ...(tab.calentamiento || []),
          ...(tab.chanonaflex || []),
          ...(tab.isometrico || []),
          ...(tab.pateoTecnico || []),
          ...split.poomsae,
          ...split.clasesGrabadas
        );
      });
      Object.keys(LINE_RESOURCES).forEach(resourceKey=>items.push(...LINE_RESOURCES[resourceKey]));
      Object.keys(FULL_POOMSAE).forEach(resourceKey=>items.push(...FULL_POOMSAE[resourceKey]));
      items.push(...SPECIAL_EXERCISES);
      return uniqueItems(items);
    }
    return legacyAllPlanItems();
  };
})();
