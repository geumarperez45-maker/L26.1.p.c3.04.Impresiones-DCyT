import { CL_cUsuarios } from "../controllers/CL_cUsuarios.js";
import { CL_mImpresiones } from "../models/CL_mImpresiones.js";
import { ImpresionService } from "./ImpresionService.js";
import { CL_vUsuario } from "../views/CL_vUsuario.js";
document.addEventListener("DOMContentLoaded", () => {
    const impresionService = new ImpresionService();
    // ── Inicialización única de la APP de Técnicos ──
    const modeloUsuarios = new CL_mImpresiones();
    const vistaUsuarios = new CL_vUsuario();
    const controladorUsuarios = new CL_cUsuarios(vistaUsuarios, modeloUsuarios, impresionService);
    controladorUsuarios.mostrarVista();
    controladorUsuarios.cargarImpresiones();
});
//# sourceMappingURL=AppUsuarios.js.map