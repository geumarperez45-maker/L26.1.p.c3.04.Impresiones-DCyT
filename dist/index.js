import { CL_cAdmins } from "./controllers/CL_cAdmins.js";
import { CL_mImpresiones } from "./models/CL_mImpresiones.js";
import { ImpresionService } from "./services/ImpresionService.js";
import { CL_vAdmin } from "./views/CL_vAdmin.js";
document.addEventListener("DOMContentLoaded", () => {
    const impresionService = new ImpresionService();
    // ── Inicialización única de la APP de Usuarios ──
    const modeloUsuario = new CL_mImpresiones();
    const vistaUsuarios = new CL_vAdmin();
    const controladorUsuario = new CL_cAdmins(vistaUsuarios, modeloUsuario, impresionService);
    controladorUsuario.mostrarVista();
    controladorUsuario.listarImpresiones();
});
//# sourceMappingURL=index.js.map