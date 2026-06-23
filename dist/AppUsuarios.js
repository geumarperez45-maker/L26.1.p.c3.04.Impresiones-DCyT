import { CL_cUsuarios } from "./controllers/CL_cUsuarios.js";
import { CL_mImpresiones } from "./models/CL_mImpresiones.js";
import { ImpresionService } from "./services/ImpresionService.js";
import { CL_vUsuario } from "./views/CL_vUsuario.js";
document.addEventListener("DOMContentLoaded", () => {
    const impresionService = new ImpresionService();
    // ── Inicialización única de la APP de Usuarios ──
    const modeloUsuario = new CL_mImpresiones();
    const vistaUsuarios = new CL_vUsuario();
    const controladorUsuario = new CL_cUsuarios(vistaUsuarios, modeloUsuario, impresionService);
    controladorUsuario.mostrarVista();
    controladorUsuario.cargarImpresiones();
});
//# sourceMappingURL=AppUsuarios.js.map