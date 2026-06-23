import { CL_mImpresion } from "../models/CL_mImpresion.js";
export class CL_cUsuarios {
    view;
    model;
    impresionService;
    constructor(view, model, impresionService) {
        this.view = view;
        this.model = model;
        this.impresionService = impresionService;
        this.view.onAgregar(this.agregarImpresion.bind(this));
        this.view.onEliminar(this.eliminarImpresion.bind(this));
        this.view.onFiltrar(this.filtrarImpresiones.bind(this));
    }
    async eliminarImpresion(id) {
        const impresion = this.model.getImpresiones().find(i => String(i.id) === id);
        // Validación de seguridad: el documento de la solicitud debe coincidir con el del usuario actual
        if (!impresion || impresion.documento !== this.view.documento) {
            alert("No tiene permisos para eliminar esta solicitud. Verifique que su documento de identidad sea correcto.");
            return;
        }
        if (confirm(`¿Está seguro de que desea eliminar la solicitud con ID: ${id}?`)) {
            await this.impresionService.deleteImpresion(id);
            await this.cargarImpresiones();
        }
    }
    async cargarImpresiones() {
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);
        this.view.mostrarImpresiones(this.model.getImpresiones());
    }
    async agregarImpresion() {
        const nuevaImpresion = new CL_mImpresion({
            documento: this.view.documento,
            tipoServicio: this.view.tipoServicio,
            cntCopia: this.view.cntCopia,
            tarifa: this.view.tarifa,
            referencia: this.view.referencia,
            estado: this.view.estado,
        });
        await this.impresionService.addImpresion(nuevaImpresion);
        await this.cargarImpresiones();
        this.view.limpiarInputs();
    }
    async filtrarImpresiones() {
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);
        const filtrados = this.model.filtrarImpresiones(undefined, // No filtramos por ID aquí
        this.view.referencia || undefined, this.view.documento || undefined);
        this.view.mostrarImpresiones(filtrados);
    }
    mostrarVista() {
        this.view.mostrar();
    }
}
//# sourceMappingURL=CL_cUsuarios.js.map