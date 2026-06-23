import I_vAdmins from "../interfaces/I_vAdmins.js";
import { CL_mImpresion } from "../models/CL_mImpresion.js";

// cSpell:ignore documento Documento
export class CL_vAdmin implements I_vAdmins {
    ui: HTMLElement;
    inId: HTMLInputElement;
    inFiltroId: HTMLInputElement;
    inReferencia: HTMLInputElement;
    inListar: HTMLButtonElement;
    inFiltrar: HTMLButtonElement;
    inCambiarEstado: HTMLButtonElement;
    inReporteAntiguas: HTMLButtonElement;
    inListaImpresiones: HTMLDivElement;
    private estadoSelect: HTMLSelectElement;
    private filtroEstadoSelect: HTMLSelectElement;

    constructor() {
        this.ui = document.getElementById("app_admin") as HTMLElement;
        this.inId = document.getElementById("admin_inId") as HTMLInputElement;
        this.inFiltroId = document.getElementById("admin_inFiltroId") as HTMLInputElement;
        this.inReferencia = document.getElementById("admin_inReferencia") as HTMLInputElement;
        this.inListar = document.getElementById("admin_btListar") as HTMLButtonElement;
        this.inFiltrar = document.getElementById("admin_btFiltrar") as HTMLButtonElement;
        this.inCambiarEstado = document.getElementById("admin_btCambiarEstado") as HTMLButtonElement;
        this.inReporteAntiguas = document.getElementById("admin_btReporteAntiguas") as HTMLButtonElement;
        this.inListaImpresiones = document.getElementById("admin_outListaImpresiones") as HTMLDivElement;
        this.estadoSelect = document.getElementById("admin_inEstado") as HTMLSelectElement;
        this.filtroEstadoSelect = document.getElementById("admin_inFiltroEstado") as HTMLSelectElement;
    }

    get documento(): string { return ""; } // Mantenido por compatibilidad con la interfaz
    get id(): number { return parseInt(this.inId.value) || 0; }
    get filtroId(): number { return parseInt(this.inFiltroId.value) || 0; }
    get referencia(): string { return this.inReferencia.value.trim(); }
    get estado(): string { return this.estadoSelect.value; }
    get filtroEstado(): string { return this.filtroEstadoSelect.value; }

    onListar(callback: () => void): void { this.inListar.onclick = callback; }
    onFiltrar(callback: () => void): void { this.inFiltrar.onclick = callback; }
    onCambiarEstado(callback: () => void): void { this.inCambiarEstado.onclick = callback; }
    onReporteAntiguedad(callback: () => void): void { if (this.inReporteAntiguas) this.inReporteAntiguas.onclick = callback; }

    mostrar(): void { this.ui.hidden = false; }
    ocultar(): void { this.ui.hidden = true;  }

    mostrarImpresiones(impresiones: CL_mImpresion[]): void {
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

    limpiarInputs(): void {
        this.inId.value            = "";
        this.inFiltroId.value      = "";
        this.inReferencia.value    = "";
        this.estadoSelect.value    = "Pendiente";
    }
}