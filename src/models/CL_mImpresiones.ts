import { CL_mImpresion } from "./CL_mImpresion.js";

export class CL_mImpresiones {
    private impresiones: CL_mImpresion[] = [];
    setImpresiones(value: CL_mImpresion[]): void {
        this.impresiones = value;
    }

    getImpresiones(): CL_mImpresion[] {
        return this.impresiones;
    }

    agregarImpresion(impresion: CL_mImpresion): void {
        this.impresiones.push(impresion);
    }
    filtrarImpresiones(
        id?: number,
        referencia?: string,
        documento?: string
    ): CL_mImpresion[] {
        return this.impresiones.filter((impresion) => {
            const idMatch = id ? impresion.id === id : true;
            const referenciaMatch = referencia ? impresion.referencia.includes(referencia) : true;
            const documentoMatch = documento ? impresion.documento.includes(documento) : true;
            return idMatch && referenciaMatch && documentoMatch;
        });
    }
}