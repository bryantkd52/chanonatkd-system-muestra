(function(){
  const SYSTEM_ID = "chanonatkd_system";
  const VERSION = "system-classes-v26-nolag-20260930";
  const LATEST_SESSION = 26;

  const SESSIONS = [
    { numero:1, titulo:"Primera sesión - Sábado 1 de abril 2026", enfoque:"Flexibilidad + Isométrico activo", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:2, titulo:"Segunda sesión - Sábado 11 de abril 2026", enfoque:"Flexibilidad + Isométrico activo", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:3, titulo:"Tercera sesión - Sábado 18 de abril 2026", enfoque:"Flexibilidad", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:4, titulo:"Cuarta sesión - Sábado 25 de abril 2026", enfoque:"Flexibilidad + isométrico + pateo frontal", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:5, titulo:"Quinta sesión - Sábado 2 de mayo 2026", enfoque:"Flexibilidad + isométrico + pateo frontal", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:6, titulo:"Sexta sesión - Sábado 9 de mayo 2026", enfoque:"Flexibilidad + movilidad + pateo circular", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:7, titulo:"Séptima sesión - Sábado 16 de mayo 2026", enfoque:"Flexibilidad + movilidad + pateo de lado", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:8, titulo:"Octava sesión - Sábado 23 de mayo 2026", enfoque:"Introducción y control técnico de Ap y Yop Chagui", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:9, titulo:"Novena sesión - Sábado 30 de mayo 2026", enfoque:"Flexibilidad intermedia + técnica de pateo + alineación de espalda", reps:"1 serie", tipo:"video", url:"#muestra" },
    { numero:10, titulo:"Décima sesión - Glúteo, flex y técnico", enfoque:"Trabajo de glúteo, flexibilidad y técnica aplicada a diferentes pateos", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:11, titulo:"Onceava sesión - Trinidad pateo", enfoque:"Clase de pateo técnico, control y aplicación progresiva de los esfuerzos", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:12, titulo:"12va sesión - ChanonaTKD System", enfoque:"Clase acumulada del sistema. Continuar trabajando con base en la técnica vista durante la sesión.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:13, titulo:"13va sesión - ChanonaTKD System", enfoque:"Clase acumulada del sistema. Continuar trabajando con base en la técnica vista durante la sesión.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:14, titulo:"14va sesión - ChanonaTKD System", enfoque:"Clase acumulada del sistema. Continuar trabajando con base en la técnica vista durante la sesión.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:15, titulo:"15va sesión - ChanonaTKD System", enfoque:"Clase acumulada del sistema. Continuar trabajando con base en la técnica vista durante la sesión.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:16, titulo:"16va sesión - ChanonaTKD System", enfoque:"Clase acumulada del sistema. Continuar trabajando con base en la técnica vista durante la sesión.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:17, titulo:"Sesión 17 - Koryo transición - ChanonaTKD System", enfoque:"Koryo transición.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:18, titulo:"Sesión 18 - Sonnal de Koryo y su trayectoria", enfoque:"Sonnal de Koryo y su trayectoria.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:19, titulo:"Sesión 19 - Fuerza y movilidad isométrica", enfoque:"Fuerza y movilidad isométrica.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:20, titulo:"Sesión 20 - L2 Koryo Piernas", enfoque:"Trabajo técnico de piernas en Koryo línea 2.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:21, titulo:"Sesión 21 - pateo alto, técnica y flexibilidad", enfoque:"Pateo alto, técnica y flexibilidad.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:22, titulo:"Sesión 22 - Preguntas clave y pateo alto de Ap Chagui", enfoque:"Preguntas clave y trabajo de pateo alto de Ap Chagui.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:23, titulo:"Sesión 23 - Secuencia de pateo intermedio", enfoque:"Secuencia de pateo intermedio.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:24, titulo:"Sesión 24 - Combinación flex y pateo técnico", enfoque:"Combinación de flexibilidad y pateo técnico.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:25, titulo:"Sesión 25 - Flex activa exigente y Koryo L2", enfoque:"Flexibilidad activa exigente y trabajo de Koryo línea 2.", reps:"1 clase completa", tipo:"video", url:"#muestra" },
    { numero:26, titulo:"Sesión 26 - Fuerza, golpes y defensas", enfoque:"Fuerza, golpes y defensas.", reps:"1 clase completa", tipo:"video", url:"#muestra" }
  ].map(session => ({ ...session, dia:"Clase grabada" }));

  // Append new recordings to the matching library; never remove historical sessions.
  window.systemClassLibraries = {
    poomsae: [
    {
        "titulo": "Introducción Poomsae - ChanonaTKD System",
        "url": "#muestra",
        "tipo": "video"
    },
    {
        "titulo": "Taeguk 1 - L1 Pies - ChanonaTKD System",
        "url": "#muestra",
        "tipo": "video"
    },
{
    "titulo": "Sesión 2 - Taeguk 1 L1 manos",
    "tipo": "video",
    "url": "#muestra"
}
],
    pateo: [
    {
        "titulo": "Introducción Pateo - ChanonaTKD System",
        "url": "#muestra",
        "tipo": "video"
    },
    {
        "titulo": "Clase Pateo 1 - ChanonaTKD System",
        "url": "#muestra",
        "tipo": "video"
    },
{
    "titulo": "Sesión 2 - Pateo sostenido Ap Chagui",
    "tipo": "video",
    "url": "#muestra"
}
],
    flexibilidad: [
    {
        "titulo": "Sesión 1 - Isquiotibiales y pantorrillas - ChanonaTKD System",
        "url": "#muestra",
        "tipo": "video"
    },
    {
        "titulo": "Sesión 2 - Aquiles y pateo - ChanonaTKD System",
        "url": "#muestra",
        "tipo": "video"
    },
{
    "titulo": "Sesión 3 - Flex retante - ChanonaTKD System",
    "tipo": "video",
    "url": "#muestra"
},
{
    "titulo": "Sesión 4 - Flex en bloque progresivo",
    "tipo": "video",
    "url": "#muestra"
},
{
    "titulo": "Sesión 5 - Silla y media rana activa",
    "tipo": "video",
    "url": "#muestra"
},
{
    "titulo": "Sesión 6 - Flex isquio y elevación",
    "tipo": "video",
    "url": "#muestra"
}
],
    sesiones: SESSIONS
  };
})();
