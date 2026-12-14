import { $ } from "@wdio/globals";
import ClientsPage from "../clients.js";

class CreateClient extends ClientsPage {
    get dialog() {
        return $("//div[@role='dialog'][contains(.//h2,'Create New Client')]");
    }

    async init() {
        await super.init();
        await super.createButton.click();
    }
}

export default new CreateClient();
