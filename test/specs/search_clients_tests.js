import { expect } from "@wdio/globals";
import ClientsPage from "../page_objects/ClientsPage.js"

describe("Search Clients", () => {
    beforeEach(async () => {
        await ClientsPage.init()
    });

    it("Searching the full client name should return the desired client", async () => {
        for (const client of await ClientsPage.getClientNames()) {
            const searchResults = await ClientsPage.searchClients(client);
            expect(searchResults).toContain(client);
        }
    });
});
