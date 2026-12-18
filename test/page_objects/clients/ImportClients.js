import { $ } from "@wdio/globals";
import Page from "./Page.js";
import ClientsPage from "../ClientsPage.js";

class ImportClients extends Page {
    get dialog() {
        return $("//div[@role='dialog'][contains(.//h2,'Import Clients')]");
    }

    async init() {
        await ClientsPage.init();
        await ClientsPage.importButton.click();
    }
}

export default new ImportClients();
