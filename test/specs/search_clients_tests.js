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

    // TODO: Searching the beginning of the client name should return the desired client
    // TODO: Searching a part of the client name not including the beginning should return the desired client
    // TODO: Should not be case sensitive
    // TODO: Clearing the field should return all clients
    // TODO: Clicking the X button should clear the field
    // TODO: Should accept special characters
    // TODO: Should accept arbitrary Unicode characters
});
