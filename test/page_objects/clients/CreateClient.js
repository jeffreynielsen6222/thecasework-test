import { $ } from "@wdio/globals";
import Page from "../Page.js";
import ClientsPage from "../ClientsPage.js";

class CreateClient extends Page {
    get dialog() {
        return $("//div[@role='dialog'][contains(.//h2,'Create New Client')]");
    }

    async init() {
        await ClientsPage.init();
        await ClientsPage.createButton.click();
    }
}

export default new CreateClient();
