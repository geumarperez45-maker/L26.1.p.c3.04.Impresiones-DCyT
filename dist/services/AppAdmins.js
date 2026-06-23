import { CL_cAdmins } from "../controllers/CL_cAdmins.js";
import { CL_mImpresiones } from "../models/CL_mImpresiones.js";
import { ImpresionService } from "./ImpresionService.js";
import { CL_vAdmin } from "../views/CL_vAdmin.js";
document.addEventListener("DOMContentLoaded", () => {
    const impresionService = new ImpresionService();
    // ── Inicialización única de la APP de Técnicos ──
    const modeloAdmins = new CL_mImpresiones();
    const vistaAdmins = new CL_vAdmin();
    const controladorAdmins = new CL_cAdmins(vistaAdmins, modeloAdmins, impresionService);
    controladorAdmins.mostrarVista();
    controladorAdmins.cargarImpresiones();
});
//# sourceMappingURL=AppAdmins.js.map