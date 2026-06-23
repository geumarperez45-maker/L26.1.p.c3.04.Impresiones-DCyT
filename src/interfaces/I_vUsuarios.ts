import { CL_mImpresion } from "../models/CL_mImpresion.js";

export default interface I_vUsuarios {
    // ── Campos del formulario de carga ──────────────────────
    documento: string;
    tipoServicio: string;
    cntCopia: number;
    tarifa: number;
    referencia: string;
    estado: string;

    // ── Campos de filtro (pueden coincidir con los de carga) ─
        filtroDocumento: string;
        filtroReferencia: string;

    // ── Callbacks de botones ────────────────────────────────
    onAgregar(callback: () => void): void;
    onEliminar(callback: (id: string) => void): void;
    onFiltrar(callback: () => void): void;
    
    // ── Control de visibilidad y renderizado ────────────────
    mostrar(): void;
    ocultar(): void;
    mostrarImpresiones(impresiones: CL_mImpresion[]): void;
    limpiarInputs(): void;
}
