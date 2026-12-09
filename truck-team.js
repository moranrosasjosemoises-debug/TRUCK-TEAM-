/* TRUCK TEAM - navegación, filtros y formulario (sin librerías extra) */
(function () {
  'use strict';
  const datos = {
    retro:{nombre:'Retroexcavadora',modelo:'CAT 420',categoria:'MAQUINARIA',descripcion:'Excavación, carga y movimiento de tierra para diferentes proyectos.',uso:'Excavación, movimiento de tierra y carga en distintas labores de obra.',imagen:'retroexcavadora.jpg'},
    mini:{nombre:'Minicargador',modelo:'CAT',categoria:'MAQUINARIA',descripcion:'Equipo compacto para carga y movimiento de materiales.',uso:'Carga y movimiento de materiales, incluso cuando el espacio es limitado.',imagen:'minicargador.jpg'},
    camioneta:{nombre:'Camionetas',modelo:'Toyota Hilux',categoria:'VEHÍCULOS',descripcion:'Movilidad y apoyo logístico para proyectos y operaciones.',uso:'Movilidad y traslados de apoyo para diferentes actividades.',imagen:'camioneta.jpg'},
    rodillo:{nombre:'Rodillo',modelo:'Compactación',categoria:'MAQUINARIA',descripcion:'Equipo para compactación de suelos y terrenos.',uso:'Trabajos que requieren compactación de superficies.',imagen:'rodillo.jpg'},
    combi:{nombre:'Combi Fuster',modelo:'Transporte',categoria:'VEHÍCULOS',descripcion:'Consulta las opciones de transporte disponibles.',uso:'Necesidades de transporte, sujetas a las condiciones de servicio.',imagen:'combi-fuster.jpg'},
    brazo:{nombre:'Brazos excavadores',modelo:'Implementos',categoria:'IMPLEMENTOS',descripcion:'Accesorios para diferentes trabajos de excavación.',uso:'Labores de excavación con equipos compatibles.',imagen:'brazo.jpg'},
    martillo:{nombre:'Martillos hidráulicos',modelo:'Para retroexcavadoras',categoria:'IMPLEMENTOS',descripcion:'Implementos para trabajos de demolición y rotura.',uso:'Trabajos de rotura o demolición con maquinaria compatible.',imagen:'martillo.jpg'},
    barredora:{nombre:'Barredoras',modelo:'Para minicargadores',categoria:'IMPLEMENTOS',descripcion:'Implementos para limpieza de superficies y áreas de trabajo.',uso:'Limpieza y barrido de superficies con minicargadores compatibles.',imagen:'barredora.jpg'}
  };

  document.addEventListener('DOMContentLoaded', function () {
    const botonMenu = document.querySelector('.tt-menu-toggle');
    const nav = document.querySelector('.tt-menu');
    const dropdown = document.querySelector('.tt-dropdown');
    if (botonMenu && nav) {
      botonMenu.addEventListener('click', function () {
        const abierto = nav.classList.toggle('abierto');
        botonMenu.setAttribute('aria-expanded', String(abierto));
      });
    }
    document.addEventListener('click', function (ev) {
      if (dropdown && dropdown.open && !dropdown.contains(ev.target)) dropdown.open = false;
      if (botonMenu && nav && nav.classList.contains('abierto') &&
          !nav.contains(ev.target) && !botonMenu.contains(ev.target)) {
        nav.classList.remove('abierto');
        botonMenu.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        if (dropdown) dropdown.open = false;
        if (nav && botonMenu) {nav.classList.remove('abierto'); botonMenu.setAttribute('aria-expanded','false');}
      }
    });

    // FILTROS (solo en flota.html)
    const filtros = document.querySelectorAll('.flota-filtros .filtro');
    const tarjetas = document.querySelectorAll('.flota-item');
    filtros.forEach(function (boton) {
      boton.addEventListener('click', function () {
        const categoria = boton.dataset.filtro;
        filtros.forEach(function (f) {
          const activo = f === boton;
          f.classList.toggle('activo', activo);
          f.setAttribute('aria-pressed', String(activo));
        });
        tarjetas.forEach(function (tarjeta) {
          tarjeta.classList.toggle('oculto', categoria !== 'todos' && tarjeta.dataset.categoria !== categoria);
        });
      });
    });

    const params = new URLSearchParams(window.location.search);
    const tipo = params.get('tipo');
    const equipo = params.get('equipo');

    // FICHA (solo en equipo.html)
    const fichaTitulo = document.getElementById('ficha-titulo');
    if (fichaTitulo) {
      const clave = datos[tipo] ? tipo : 'retro';
      const d = datos[clave];
      const colocar = function(id, t) {const el=document.getElementById(id); if (el) el.textContent=t;};
      colocar('ficha-titulo',d.nombre);
      colocar('ficha-modelo',d.modelo);
      colocar('ficha-categoria',d.categoria);
      colocar('ficha-descripcion',d.descripcion);
      colocar('ficha-uso',d.uso);
      colocar('miga-equipo',d.nombre);
      const img=document.getElementById('ficha-foto');
      if (img) {img.src='imagenes/'+d.imagen; img.alt=d.nombre+' - '+d.modelo;}
      const link=document.getElementById('ficha-cotizar');
      if (link) link.href='contacto.html?equipo='+encodeURIComponent(clave);
      document.title=d.nombre+' | TRUCK TEAM';
    }

    // CONTACTO: mensaje copiable; no se envía información a servidores.
    const form = document.getElementById('formulario-cotizacion');
    if (form) {
      const selectEquipo = document.getElementById('cot-equipo');
      if (equipo && datos[equipo]) selectEquipo.value = equipo;
      const resultado = document.getElementById('resultado-cotizacion');
      const mensaje = document.getElementById('cot-mensaje');
      const aviso = document.getElementById('aviso-copia');
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (!form.reportValidity()) return;
        const val = function(id){return document.getElementById(id).value.trim();};
        const inicio=val('cot-inicio'), fin=val('cot-fin');
        if (inicio && fin && fin < inicio) {
          resultado.hidden=true;
          aviso.textContent='La fecha final no puede ser anterior a la inicial.';
          document.getElementById('cot-fin').focus();
          return;
        }
        const elegido=datos[selectEquipo.value];
        const lineas=[
          'Hola, TRUCK TEAM. Quisiera solicitar una cotización.',
          'Nombre: '+val('cot-nombre')
        ];
        if (val('cot-empresa')) lineas.push('Empresa: '+val('cot-empresa'));
        lineas.push('Teléfono/WhatsApp: '+val('cot-telefono'));
        if (val('cot-correo')) lineas.push('Correo: '+val('cot-correo'));
        lineas.push('Equipo: '+(elegido ? elegido.nombre+' - '+elegido.modelo : 'No especificado'));
        lineas.push('Modalidad: '+val('cot-modalidad'));
        lineas.push('Ubicación: '+val('cot-ubicacion'));
        if (inicio) lineas.push('Inicio estimado: '+inicio);
        if (fin) lineas.push('Fin estimado: '+fin);
        if (val('cot-detalles')) lineas.push('Detalles: '+val('cot-detalles'));
        lineas.push('Agradecería información sobre disponibilidad y condiciones de alquiler.');
        mensaje.value=lineas.join('\n');
        resultado.hidden=false;
        aviso.textContent='Solicitud preparada. Usa «Copiar mensaje» para compartirla por un canal oficial.';
        mensaje.focus();
      });
      const copiar = document.getElementById('copiar-cotizacion');
      if (copiar) copiar.addEventListener('click', async function () {
        try {
          if (!navigator.clipboard || !window.isSecureContext) throw new Error('Copia manual');
          await navigator.clipboard.writeText(mensaje.value);
          aviso.textContent='Mensaje copiado al portapapeles.';
        } catch (e) {
          mensaje.focus(); mensaje.select();
          aviso.textContent='Texto seleccionado. Presiona Ctrl + C para copiarlo.';
        }
      });
    }
  });
})();
