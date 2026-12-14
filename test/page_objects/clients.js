import { $ } from "@wdio/globals";
import Page from "./base.js";
import LoginPage from "./login.js";
import DashboardPage from "./dashboard.js";

export default class ClientsPage extends Page {
    get createButton() {
        return $("button[data-testid='parties-create-button']");
    }

    get importButton() {
        return $("button[data-testid='parties-import-button']");
    }

    async init() {
        const context = await LoginPage.open();
        await LoginPage.login();
        try {
            await DashboardPage.clientsButton.waitForExist({timeout: 5000});
        } catch {
            await context.refresh();
        }
        await DashboardPage.clientsButton.click();
    }
}