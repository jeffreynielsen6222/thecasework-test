import { $ } from "@wdio/globals";
import Page from "./Page.js";
import DashboardPage from "./DashboardPage.js";

class ClientsPage extends Page {
    get searchInput() {
        return $("input[data-testid='search-input']");
    }

    get createButton() {
        return $("button[data-testid='parties-create-button']");
    }
    get importButton() {
        return $("button[data-testid='parties-import-button']");
    }

    async getClientNames () {
        return $$(".fui-Persona__primaryText > .fui-Text")
            .map(async (element) => await element.getText());
    }

    async searchClients(query) {
        await this.searchInput.setValue(query);
        return this.getClientNames();
    }

    async init() {
        await DashboardPage.init();
        await DashboardPage.clientsButton.click();
    }
}

export default new ClientsPage();
