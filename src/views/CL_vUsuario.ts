import I_vUsuarios from "../interfaces/I_vUsuarios.js";
import { CL_mImpresion } from "../models/CL_mImpresion.js";

export class CL_vUsuario implements I_vUsuarios {
    ui: HTMLElement;
    inDocumento: HTMLInputElement;
    inCntServicio: HTMLInputElement;
    inReferencia: HTMLInputElement;
    inEstado: HTMLInputElement;
    btAgregar: HTMLButtonElement;
    inFiltrar: HTMLButtonElement;
    inListaImpresiones: HTMLDivElement;
    // Nuevos elementos para la listado y servicios
    inTipoServicio: HTMLSelectElement;
    btAñadirListado: HTMLButtonElement;
    outTotal: HTMLElement;
    inMetodoPago: HTMLSelectElement;
    private listado: { descripcion: string, cantidad: number, precio: number }[] = [];
    private cbEliminar: (id: string) => void = () => {};

    constructor() {
        this.ui = document.getElementById("app_usuario") as HTMLElement;
        this.inDocumento = document.getElementById("usuario_inDocumento") as HTMLInputElement;
        this.inCntServicio = document.getElementById("usuario_inCntServicio") as HTMLInputElement;
        this.inReferencia = document.getElementById("usuario_inReferencia") as HTMLInputElement;
        this.inEstado = document.getElementById("usuario_inEstado") as HTMLInputElement;
        this.btAgregar = document.getElementById("usuario_btAgregar") as HTMLButtonElement;
        this.inFiltrar = document.getElementById("usuario_btFiltrar") as HTMLButtonElement;
        this.inListaImpresiones = document.getElementById("usuario_outListaImpresiones") as HTMLDivElement;
        this.inTipoServicio = document.getElementById("usuario_inTipoServicio") as HTMLSelectElement;
        this.btAñadirListado = document.getElementById("usuario_btAñadirListado") as HTMLButtonElement;
        this.outTotal = document.getElementById("usuario_outTotal") as HTMLElement;
        this.inMetodoPago = document.getElementById("usuario_inMetodoPago") as HTMLSelectElement;

        this.btAñadirListado.onclick = () => this.agregarALaListado();
        // Escuchadores para calcular el costo en tiempo real
        this.inCntServicio.oninput = () => this.calcularCosto();
        this.inTipoServicio.onchange = () => this.calcularCosto();

        // Delegación de eventos para los botones de eliminar en la tabla
        this.inListaImpresiones.onclick = (e) => {
            const target = e.target as HTMLElement;
            if (target.classList.contains("btn-eliminar")) {
                const id = target.getAttribute("data-id");
                if (id) this.cbEliminar(id);
            }
        };
    }
    get filtroDocumento(): string { return this.inDocumento.value.trim(); }
    set filtroDocumento(value: string) { this.inDocumento.value = value.trim(); }

    private agregarALaListado() {
        const desc = this.inTipoServicio.value;
        const cant = parseInt(this.inCntServicio.value) || 0;
        const precio = parseFloat(this.inTipoServicio.selectedOptions[0].dataset.precio || "0");
        
        if (cant > 0) {
            this.listado.push({ descripcion: desc, cantidad: cant, precio: precio });
            this.actualizarListadoUI();
        }
    }

    private actualizarListadoUI() {
        const total = this.listado.reduce((acc, item) => acc + (item.cantidad * item.precio), 0);
        this.outTotal.innerText = total.toFixed(2);
        // Renderizar lista (simplificado)
        const lista = document.getElementById("listaListado");
        if (lista) lista.innerHTML = this.listado.map(i => `<li>${i.descripcion} x${i.cantidad}</li>`).join("");
    }

    private calcularCosto() {
        const total = this.cntCopia * this.tarifa;
        if (this.outTotal) this.outTotal.innerText = total.toFixed(2);
    }

    // ── Getters de inputs de carga ──────────────────────────
    get documento(): string { return this.inDocumento.value.trim(); }
    get tipoServicio(): string { return this.inTipoServicio.value; }
    get cntCopia(): number { return parseInt(this.inCntServicio.value) || 0; }
    get tarifa(): number { return parseFloat(this.inTipoServicio.selectedOptions[0]?.dataset.precio || "0"); }
    get referencia(): string { return this.inReferencia.value.trim(); }
    get estado(): string { return this.inEstado ? this.inEstado.value.trim() : "Pendiente"; }
    get metodoPago(): string { return this.inMetodoPago.value; }
    get total(): number { return parseFloat(this.outTotal.innerText); }

    // ── Getters de filtros ──────────────────────────────────
    get documentoIdentidad(): string { return this.inDocumento.value.trim(); }
    get filtroReferencia(): string { return this.inReferencia.value.trim(); }
    // ── Callbacks ───────────────────────────────────────────
    onAgregar(callback: () => void):       void { this.btAgregar.onclick       = callback; }
    onEliminar(callback: (id: string) => void): void { this.cbEliminar = callback; }
    onFiltrar(callback: () => void):       void { this.inFiltrar.onclick       = callback; }

     mostrar(): void { this.ui.hidden = false; }
    ocultar(): void { this.ui.hidden = true;  }

    // ── Renderiza la tabla de impresiones ───────────────────────
    mostrarImpresiones(impresiones: CL_mImpresion[]): void {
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
    limpiarInputs(): void {
        this.inDocumento.value       = "";
        this.inCntServicio.value      = "";
        this.inTipoServicio.value     = "";
        this.inReferencia.value       = "";
        this.inEstado.value           = "";
        this.listado = [];
        this.actualizarListadoUI();
    }
}
