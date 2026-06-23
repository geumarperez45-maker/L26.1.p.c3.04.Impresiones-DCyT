import I_vAdmins from "../interfaces/I_vAdmins.js";
import { CL_mImpresiones } from "../models/CL_mImpresiones.js";
import { ImpresionService } from "../services/ImpresionService.js";

export class CL_cAdmins {
    constructor(
        private view: I_vAdmins,
        private model: CL_mImpresiones,
        private impresionService: ImpresionService
    ) {
        this.view.onListar(() => this.listarImpresiones());
        this.view.onFiltrar(() => this.filtrarImpresiones());
        this.view.onCambiarEstado(() => this.cambiarEstadoImpresion());
        this.view.onReporteAntiguedad(() => this.reporteImpresionesAntiguas());
    }

    // Carga y muestra todos las impresiones
    async listarImpresiones(): Promise<void> {
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);
        this.view.mostrarImpresiones(this.model.getImpresiones());
    }

    async filtrarImpresiones(): Promise<void> {
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);

        // Se filtran los resultados por ID y Referencia primero
        let filtrados = this.model.filtrarImpresiones(
            (this.view as any).filtroId || undefined,
            this.view.referencia || undefined
        );

        // Se aplica el filtro por estado manualmente si el modelo no lo soporta directamente
        if ((this.view as any).filtroEstado) {
            filtrados = filtrados.filter(i => i.estado === (this.view as any).filtroEstado);
        }

        this.view.mostrarImpresiones(filtrados);
    }

    async cambiarEstadoImpresion(): Promise<void> {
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

        const impresion = this.model.getImpresiones().find(
            (i) => i.id === id
        );
        if (!impresion) {
            alert("No se encontró la impresión con ese ID.");
            return;
        }

        await this.impresionService.updateImpresionEstado(String(id), nuevoEstado);
        await this.listarImpresiones();
        this.view.limpiarInputs();
    }

    async cargarImpresiones(): Promise<void> {
        const impresiones = await this.impresionService.getImpresiones();
        this.model.setImpresiones(impresiones);
        this.view.mostrarImpresiones(this.model.getImpresiones());
    }

    async reporteImpresionesAntiguas(): Promise<void> {
        try {
            const antiguas = await this.impresionService.getImpresionesAntiguas(7);
            this.model.setImpresiones(antiguas);
            this.view.mostrarImpresiones(this.model.getImpresiones());
        } catch (err) {
            alert("Error al generar el reporte: " + (err as any).message);
        }
    }

    

    mostrarVista(): void {
        this.view.mostrar();
    }
}
