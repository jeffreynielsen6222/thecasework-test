import { $ } from "@wdio/globals";
import ClientsPage from "../clients.js";

class ImportClients extends ClientsPage {
    get dialog() {
        return $("//div[@role='dialog'][contains(.//h2,'Import Clients')]");
    }

    async init() {
        await super.init();
        await super.importButton.click();
    }
}

export default new ImportClients();
