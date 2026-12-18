import { expect } from "@wdio/globals";
import ImportClients from "../page_objects/clients/ImportClients.js";

describe("Import Clients Dialog", () => {
    beforeEach(async () => {
        await ImportClients.init();
    });

    // TODO: Import button should open Import dialog
    // TODO: Dialog should close when the Cancel button is clicked
    // TODO: Should be able to add a file via drag-and-drop
    // TODO: Should be able to add a file by clicking to open a file picker dialog
    // TODO: Should display an error if the file does not have a ".csv" extension
    // TODO: ".csv" file extension should not be case-sensitive
    // TODO: Should accept file names with arbitrary Unicode characters
    // TODO: Should display selected file name
    // TODO: Should display selected file size
    // TODO: Dialog Import button should be disabled when no file is selected
    // TODO: Dialog Import button should be enabled when a file is selected
    // TODO: "Download CSV template" link should download a valid template
    // TODO: Dialog Import button should open Review dialog
    // TODO: Review dialog should display an accurate count of valid and invalid parties/contacts
    // TODO: Review dialog should display all valid parties
    // TODO: No parties should be selected when Review dialog opens
    // TODO: Clicking the checkbox next to a party should change the party's styling
    // TODO: Select all checkbox should select all parties when none are selected
    // TODO: Select all checkbox should select all parties when some are selected
    // TODO: Select all checkbox should deselect all parties when all are selected
    // TODO: Selecting some but not all parties should make the select all checkbox indeterminate
    // TODO: Selecting all parties should make the select all checkbox checked
    // TODO: Import Selected button should import all information of only the selected parties
    // TODO: Should import a CSV with only a Name column
    // TODO: Should import a CSV with all columns
    // TODO: Should import a CSV with a subset of columns
    // TODO: Should import a CSV with one party
    // TODO: Should import a CSV with multiple parties
    // TODO: Should give an error when no valid parties are found
    // TODO: Should trim whitespace at the beginning and end of fields
    // TODO: Should correctly parse fields enclosed in double quotes
    // TODO: Should correctly parse fields containing commas
    // TODO: Should correctly parse fields containing double quotes
    // TODO: Should correctly parse fields containing newlines
    // TODO: Should accept a CSV with DOS-style line endings
    // TODO: Should accept a CSV with Unix-style line endings
    // TODO: Should accept arbitrary Unicode characters
    // TODO: Review dialog Cancel button should close only the Review dialog
    // TODO: Closing and then re-opening Review dialog should deselect all parties
});
