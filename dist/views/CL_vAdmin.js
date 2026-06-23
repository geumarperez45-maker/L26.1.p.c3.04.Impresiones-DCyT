// cSpell:ignore documento Documento
export class CL_vAdmin {
    ui;
    inId;
    inFiltroId;
    inReferencia;
    inListar;
    inFiltrar;
    inCambiarEstado;
    inReporteAntiguas;
    inListaImpresiones;
    estadoSelect;
    filtroEstadoSelect;
    constructor() {
        this.ui = document.getElementById("app_admin");
        this.inId = document.getElementById("admin_inId");
        this.inFiltroId = document.getElementById("admin_inFiltroId");
        this.inReferencia = document.getElementById("admin_inReferencia");
        this.inListar = document.getElementById("admin_btListar");
        this.inFiltrar = document.getElementById("admin_btFiltrar");
        this.inCambiarEstado = document.getElementById("admin_btCambiarEstado");
        this.inReporteAntiguas = document.getElementById("admin_btReporteAntiguas");
        this.inListaImpresiones = document.getElementById("admin_outListaImpresiones");
        this.estadoSelect = document.getElementById("admin_inEstado");
        this.filtroEstadoSelect = document.getElementById("admin_inFiltroEstado");
    }
    get documento() { return ""; } // Mantenido por compatibilidad con la interfaz
    get id() { return parseInt(this.inId.value) || 0; }
    get filtroId() { return parseInt(this.inFiltroId.value) || 0; }
    get referencia() { return this.inReferencia.value.trim(); }
    get estado() { return this.estadoSelect.value; }
    get filtroEstado() { return this.filtroEstadoSelect.value; }
    onListar(callback) { this.inListar.onclick = callback; }
    onFiltrar(callback) { this.inFiltrar.onclick = callback; }
    onCambiarEstado(callback) { this.inCambiarEstado.onclick = callback; }
    onReporteAntiguedad(callback) { if (this.inReporteAntiguas)
        this.inReporteAntiguas.onclick = callback; }
    mostrar() { this.ui.hidden = false; }
    ocultar() { this.ui.hidden = true; }
    mostrarImpresiones(impresiones) {
        if (impresiones.length === 0) {
            this.inListaImpresiones.innerHTML = "<p>No se encontraron impresiones.</p>";
            return;
        }
        const filas = impresiones.map((e) => `
            <tr>
                <td>${e.id}</td>
                <td>${new Date(e.fechaRegistro).toLocaleString()}</td>
                <td>${e.documento}</td>
                <td>${e.tipoServicio}</td>
                <td>${e.cntCopia}</td>
                <td>$${e.tarifa.toFixed(2)}</td>
                <td>$${(e.cntCopia * e.tarifa).toFixed(2)}</td>
                <td>${e.referencia}</td>
                <td><span class="estado" style="background:#eee">${e.estado}</span></td>
            </tr>`).join("");
        this.inListaImpresiones.innerHTML = `
            <table border="1" cellpadding="6" cellspacing="0" style="width:100%;border-collapse:collapse">
                <thead>
                    <tr>
                        <th>ID</th><th>Fecha</th><th>Doc.</th><th>Servicio</th><th>Cant.</th><th>Tarifa</th><th>Total</th><th>Ref.</th><th>Estado</th>
                    </tr>
                </thead>
                <tbody>${filas}</tbody>
            </table>`;
    }
    limpiarInputs() {
        this.inId.value = "";
        this.inFiltroId.value = "";
        this.inReferencia.value = "";
        this.estadoSelect.value = "Pendiente";
    }
}
//# sourceMappingURL=CL_vAdmin.js.map