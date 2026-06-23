
import { CL_mImpresion } from "../models/CL_mImpresion.js";

const API_URL = "https://6a1e1ea0bcc4f20d5ca55264.mockapi.io/api/servicio";

export class ImpresionService {

    async getImpresiones(): Promise<CL_mImpresion[]> {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Error al obtener impresiones: ${response.status}`);
        const data: any[] = await response.json();
        return data.map((item) => new CL_mImpresion({
            id:           Number(item.id),
            documento:    item.documento ?? "",
            tipoServicio: item.tipoServicio ?? "",
            cntCopia:     Number(item.cntCopia) || 0,
            tarifa:       Number(item.tarifa) || 0,
            referencia:   item.referencia ?? "",
            estado:         item.estado ?? "Pendiente",
            fechaRegistro:  item.fechaRegistro ?? new Date().toISOString(),
        }));
    }

    async addImpresion(impresion: CL_mImpresion): Promise<CL_mImpresion> {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(impresion.toJSON()),
        });
        if (!response.ok) throw new Error(`Error al agregar impresion: ${response.status}`);
        const data = await response.json();
        return new CL_mImpresion({
            id:           Number(data.id),
            documento:    data.documento ?? "",
            tipoServicio: data.tipoServicio ?? "",
            cntCopia:     Number(data.cntCopia) || 0,
            tarifa:       Number(data.tarifa) || 0,
            referencia:   data.referencia ?? "",
            estado:         data.estado ?? "Pendiente",
            fechaRegistro:  data.fechaRegistro ?? new Date().toISOString(),
        });
    }

    // Usa el id de MockAPI (string) para el endpoint PUT /:id
    async updateImpresionEstado(id: string, estado: string): Promise<boolean> {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ estado }),
        });
        return response.ok;
    }

    async deleteImpresion(id: string): Promise<boolean> {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
        });
        return response.ok;
    }

    // Devuelve impresiones con antigüedad mayor a `dias` (por defecto 7)
    async getImpresionesAntiguas(dias = 7): Promise<CL_mImpresion[]> {
        const impresiones = await this.getImpresiones();
        const ahora = Date.now();
        const ms = dias * 24 * 60 * 60 * 1000;
        return impresiones.filter((i) => {
            const t = Date.parse(i.fechaRegistro || "");
            if (isNaN(t)) return false;
            return (ahora - t) > ms;
        });
    }
}
