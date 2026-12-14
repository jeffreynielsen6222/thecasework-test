import { $ } from "@wdio/globals";
import Page from "./base.js";

class DashboardPage extends Page {
    get clientsButton() {
        return $("button[data-testid='vert-nav-clients-parties']");
    }
}

export default new DashboardPage();
