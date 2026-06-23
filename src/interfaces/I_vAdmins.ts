import { CL_mImpresion } from "../models/CL_mImpresion.js";

export default interface I_vAdmins {

    id: number;
    documento: string;
    referencia: string;
    estado: string;

    onListar(callback: () => void): void;
    onFiltrar(callback: () => void): void;
    onCambiarEstado(callback: () => void): void;
    onReporteAntiguedad(callback: () => void): void;


    mostrar(): void;
    ocultar(): void;
    mostrarImpresiones(impresiones: CL_mImpresion[]): void;
    limpiarInputs(): void;

    
}
