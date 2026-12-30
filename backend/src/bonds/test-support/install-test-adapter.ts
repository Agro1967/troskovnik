import { BondAdapter } from "../bond-adapter";
import { BOND_CALENDARS, INSTALLED_BOND_ADAPTERS } from "../bond-adapters";
import { TEST_BOND_ADAPTER } from "./test-adapter";
import { testCalendar } from "./test-calendar";

/**
 * Import for the side effect, before the code under test: installs the test
 * adapter and its calendar into the shared registry of this spec file's module
 * registry. Production installs none (`INSTALLED_BOND_ADAPTERS` is empty).
 */
(INSTALLED_BOND_ADAPTERS as BondAdapter[]).push(TEST_BOND_ADAPTER);
(BOND_CALENDARS as Map<string, unknown>).set(testCalendar.id, testCalendar);
