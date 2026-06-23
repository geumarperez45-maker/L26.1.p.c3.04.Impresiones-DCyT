export class CL_mImpresion {
    private _id: number = 0;
    private _documento: string = "";
    private _tipoServicio: string = "";
    private _cntCopia: number = 0;
    private _tarifa: number = 0;
    private _referencia: string = "";
    private _estado: string = ""; // Nuevo campo para el estado de la impresión
    private _fechaRegistro: string = new Date().toISOString(); // ISO string

    constructor({
        id,
        documento,
        tipoServicio,
        cntCopia,
        tarifa,
        referencia,
        estado,
        fechaRegistro,
    }: {
        id?: number;
        documento: string;
        tipoServicio: string;
        cntCopia: number;
        tarifa: number;
        referencia: string;
        estado: string;
        fechaRegistro?: string;
    }) {
        this._id = id ?? 0;
        this._documento = documento;
        this._tipoServicio = tipoServicio;
        this._cntCopia = cntCopia;
        this._tarifa = tarifa;
        this._referencia = referencia;
        this._estado = estado;
        this._fechaRegistro = fechaRegistro ?? new Date().toISOString();
    }

    get id(): number { return this._id; }
    set id(value: number) { this._id = value; }

    get documento(): string { return this._documento; }
    set documento(value: string) { this._documento = value; }

    get tipoServicio(): string { return this._tipoServicio; }
    set tipoServicio(value: string) { this._tipoServicio = value; }

    get cntCopia(): number { return this._cntCopia; }
    set cntCopia(value: number) { this._cntCopia = value; }

    get tarifa(): number { return this._tarifa; }
    set tarifa(value: number) { this._tarifa = value; }

    get referencia(): string { return this._referencia; }
    set referencia(value: string) { this._referencia = value; }

    get estado(): string { return this._estado; }
    set estado(value: string) { this._estado = value; }

    get fechaRegistro(): string { return this._fechaRegistro; }
    set fechaRegistro(value: string) { this._fechaRegistro = value; }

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
