export class CL_mImpresiones {
    impresiones = [];
    setImpresiones(value) {
        this.impresiones = value;
    }
    getImpresiones() {
        return this.impresiones;
    }
    agregarImpresion(impresion) {
        this.impresiones.push(impresion);
    }
    filtrarImpresiones(id, referencia, documento) {
        return this.impresiones.filter((impresion) => {
            const idMatch = id ? impresion.id === id : true;
            const referenciaMatch = referencia ? impresion.referencia.includes(referencia) : true;
            const documentoMatch = documento ? impresion.documento.includes(documento) : true;
            return idMatch && referenciaMatch && documentoMatch;
        });
    }
}
//# sourceMappingURL=CL_mImpresiones.js.map