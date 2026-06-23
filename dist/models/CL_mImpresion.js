export class CL_mImpresion {
    _id = 0;
    _documento = "";
    _tipoServicio = "";
    _cntCopia = 0;
    _tarifa = 0;
    _referencia = "";
    _estado = ""; // Nuevo campo para el estado de la impresión
    _fechaRegistro = new Date().toISOString(); // ISO string
    constructor({ id, documento, tipoServicio, cntCopia, tarifa, referencia, estado, fechaRegistro, }) {
        this._id = id ?? 0;
        this._documento = documento;
        this._tipoServicio = tipoServicio;
        this._cntCopia = cntCopia;
        this._tarifa = tarifa;
        this._referencia = referencia;
        this._estado = estado;
        this._fechaRegistro = fechaRegistro ?? new Date().toISOString();
    }
    get id() { return this._id; }
    set id(value) { this._id = value; }
    get documento() { return this._documento; }
    set documento(value) { this._documento = value; }
    get tipoServicio() { return this._tipoServicio; }
    set tipoServicio(value) { this._tipoServicio = value; }
    get cntCopia() { return this._cntCopia; }
    set cntCopia(value) { this._cntCopia = value; }
    get tarifa() { return this._tarifa; }
    set tarifa(value) { this._tarifa = value; }
    get referencia() { return this._referencia; }
    set referencia(value) { this._referencia = value; }
    get estado() { return this._estado; }
    set estado(value) { this._estado = value; }
    get fechaRegistro() { return this._fechaRegistro; }
    set fechaRegistro(value) { this._fechaRegistro = value; }
    toJSON() {
        return {
            id: this.id,
            documento: this.documento,
            tipoServicio: this.tipoServicio,
            cntCopia: this.cntCopia,
            tarifa: this.tarifa,
            referencia: this.referencia,
            estado: this.estado,
            fechaRegistro: this.fechaRegistro,
        };
    }
}
//# sourceMappingURL=CL_mImpresion.js.map