export class CL_vUsuario {
    ui;
    inDocumento;
    inCntServicio;
    inReferencia;
    inEstado;
    btAgregar;
    inFiltrar;
    inListaImpresiones;
    // Nuevos elementos para la listado y servicios
    inTipoServicio;
    btAñadirListado;
    outTotal;
    inMetodoPago;
    listado = [];
    cbEliminar = () => { };
    constructor() {
        this.ui = document.getElementById("app_usuario");
        this.inDocumento = document.getElementById("usuario_inDocumento");
        this.inCntServicio = document.getElementById("usuario_inCntServicio");
        this.inReferencia = document.getElementById("usuario_inReferencia");
        this.inEstado = document.getElementById("usuario_inEstado");
        this.btAgregar = document.getElementById("usuario_btAgregar");
        this.inFiltrar = document.getElementById("usuario_btFiltrar");
        this.inListaImpresiones = document.getElementById("usuario_outListaImpresiones");
        this.inTipoServicio = document.getElementById("usuario_inTipoServicio");
        this.btAñadirListado = document.getElementById("usuario_btAñadirListado");
        this.outTotal = document.getElementById("usuario_outTotal");
        this.inMetodoPago = document.getElementById("usuario_inMetodoPago");
        this.btAñadirListado.onclick = () => this.agregarALaListado();
        // Escuchadores para calcular el costo en tiempo real
        this.inCntServicio.oninput = () => this.calcularCosto();
        this.inTipoServicio.onchange = () => this.calcularCosto();
        // Delegación de eventos para los botones de eliminar en la tabla
        this.inListaImpresiones.onclick = (e) => {
            const target = e.target;
            if (target.classList.contains("btn-eliminar")) {
                const id = target.getAttribute("data-id");
                if (id)
                    this.cbEliminar(id);
            }
        };
    }
    get filtroDocumento() { return this.inDocumento.value.trim(); }
    set filtroDocumento(value) { this.inDocumento.value = value.trim(); }
    agregarALaListado() {
        const desc = this.inTipoServicio.value;
        const cant = parseInt(this.inCntServicio.value) || 0;
        const precio = parseFloat(this.inTipoServicio.selectedOptions[0].dataset.precio || "0");
        if (cant > 0) {
            this.listado.push({ descripcion: desc, cantidad: cant, precio: precio });
            this.actualizarListadoUI();
        }
    }
    actualizarListadoUI() {
        const total = this.listado.reduce((acc, item) => acc + (item.cantidad * item.precio), 0);
        this.outTotal.innerText = total.toFixed(2);
        // Renderizar lista (simplificado)
        const lista = document.getElementById("listaListado");
        if (lista)
            lista.innerHTML = this.listado.map(i => `<li>${i.descripcion} x${i.cantidad}</li>`).join("");
    }
    calcularCosto() {
        const total = this.cntCopia * this.tarifa;
        if (this.outTotal)
            this.outTotal.innerText = total.toFixed(2);
    }
    // ── Getters de inputs de carga ──────────────────────────
    get documento() { return this.inDocumento.value.trim(); }
    get tipoServicio() { return this.inTipoServicio.value; }
    get cntCopia() { return parseInt(this.inCntServicio.value) || 0; }
    get tarifa() { return parseFloat(this.inTipoServicio.selectedOptions[0]?.dataset.precio || "0"); }
    get referencia() { return this.inReferencia.value.trim(); }
    get estado() { return this.inEstado ? this.inEstado.value.trim() : "Pendiente"; }
    get metodoPago() { return this.inMetodoPago.value; }
    get total() { return parseFloat(this.outTotal.innerText); }
    // ── Getters de filtros ──────────────────────────────────
    get documentoIdentidad() { return this.inDocumento.value.trim(); }
    get filtroReferencia() { return this.inReferencia.value.trim(); }
    // ── Callbacks ───────────────────────────────────────────
    onAgregar(callback) { this.btAgregar.onclick = callback; }
    onEliminar(callback) { this.cbEliminar = callback; }
    onFiltrar(callback) { this.inFiltrar.onclick = callback; }
    mostrar() { this.ui.hidden = false; }
    ocultar() { this.ui.hidden = true; }
    // ── Renderiza la tabla de impresiones ───────────────────────
    mostrarImpresiones(impresiones) {
        if (impresiones.length === 0) {
            this.inListaImpresiones.innerHTML = "<p>No se encontraron impresiones.</p>";
            return;
        }
        const docActual = this.documento; // El documento ingresado en el formulario
        const filas = impresiones.map((e) => {
            // Solo mostramos el botón si la solicitud pertenece al documento actual
            const btnEliminar = e.documento === docActual
                ? `<button class="btn-eliminar" data-id="${e.id}" style="background:#dc2626; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer">Eliminar</button>`
                : "";
            return `
            <tr>
                <td>${e.id}</td>
                <td>${e.documento}</td>
                <td>${e.tipoServicio}</td>
                <td>${e.cntCopia}</td>
                <td>$${e.tarifa.toFixed(2)}</td>
                <td>$${(e.cntCopia * e.tarifa).toFixed(2)}</td>
                <td>${e.referencia}</td>
                <td>${e.estado}</td>
                <td>${btnEliminar}</td>
            </tr>`;
        }).join("");
        this.inListaImpresiones.innerHTML = `
            <table border="1" cellpadding="6" cellspacing="0" style="width:100%;border-collapse:collapse">
                <thead>
                    <tr>
                        <th>ID</th><th>Documento</th><th>Servicio</th><th>Cant.</th><th>Tarifa</th><th>Total</th><th>Ref.</th><th>Estado</th><th>Acción</th>
                    </tr>
                </thead>
                <tbody>${filas}</tbody>
            </table>`;
    }
    // ── Limpia todos los inputs ─────────────────────────────
    limpiarInputs() {
        this.inDocumento.value = "";
        this.inCntServicio.value = "";
        this.inTipoServicio.value = "";
        this.inReferencia.value = "";
        this.inEstado.value = "";
        this.listado = [];
        this.actualizarListadoUI();
    }
}
//# sourceMappingURL=CL_vUsuario.js.map