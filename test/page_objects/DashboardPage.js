import { $ } from "@wdio/globals";
import Page from "./Page.js";
import LoginPage from "./LoginPage.js";

class DashboardPage extends Page {
    get clientsButton() {
        return $("button[data-testid='vert-nav-clients-parties']");
    }

    async init() {
        const context = await LoginPage.open();
        await LoginPage.login();
        try {
            await this.clientsButton.waitForExist({timeout: 3000});
        } catch {
            await context.refresh();
        }
    }
}

export default new DashboardPage();
