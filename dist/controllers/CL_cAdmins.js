export class CL_cAdmins {
    view;
    model;
    impresionService;
    constructor(view, model, impresionService) {
        this.view = view;
        this.model = model;
        this.impresionService = impresionService;
        this.view.onListar(() => this.listarImpresiones());
        this.view.onFiltrar(() => this.filtrarImpresiones());
        this.view.onCambiarEstado(() => this.cambiarEstadoImpresion());
        this.view.onReporteAntiguedad(() => this.reporteImpresionesAntiguas());
    }
    // Carga y muestra todos las impresiones
    async listarImpresiones() {
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);
        this.view.mostrarImpresiones(this.model.getImpresiones());
    }
    async filtrarImpresiones() {
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);
        // Se filtran los resultados por ID y Referencia primero
        let filtrados = this.model.filtrarImpresiones(this.view.filtroId || undefined, this.view.referencia || undefined);
        // Se aplica el filtro por estado manualmente si el modelo no lo soporta directamente
        if (this.view.filtroEstado) {
            filtrados = filtrados.filter(i => i.estado === this.view.filtroEstado);
        }
        this.view.mostrarImpresiones(filtrados);
    }
    async cambiarEstadoImpresion() {
        const id = this.view.id;
        const nuevoEstado = this.view.estado;
        if (!id) {
            alert("Ingrese un ID válido.");
            return;
        }
        if (!nuevoEstado) {
            alert("Seleccione un estado válido.");
            return;
        }
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);
        const impresion = this.model.getImpresiones().find((i) => i.id === id);
        if (!impresion) {
            alert("No se encontró la impresión con ese ID.");
            return;
        }
        await this.impresionService.updateImpresionEstado(String(id), nuevoEstado);
        await this.listarImpresiones();
        this.view.limpiarInputs();
    }
    async cargarImpresiones() {
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);
        this.view.mostrarImpresiones(this.model.getImpresiones());
    }
    async reporteImpresionesAntiguas() {
        try {
            const antiguas = await this.impresionService.getImpresionesAntiguas(7);
            this.model.setImpresiones(antiguas);
            this.view.mostrarImpresiones(this.model.getImpresiones());
        }
        catch (err) {
            alert("Error al generar el reporte: " + err.message);
        }
    }
    mostrarVista() {
        this.view.mostrar();
    }
}
//# sourceMappingURL=CL_cAdmins.js.map