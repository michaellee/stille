import { Plugin, addIcon } from "obsidian";
import {
	DEFAULT_SETTINGS,
	StillePluginSettings,
	StilleSettingTab,
	isValidOpacity,
} from "./settings";

// Icon for the side dock ribbon toggle for Stille
// Icon is from the ionicons icon set https://github.com/ionic-team/ionicons/blob/main/src/svg/moon-sharp.svg
const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M195 125c0-26.3 5.3-51.3 14.9-74.1C118.7 73 51 155.1 51 253c0 114.8 93.2 208 208 208 97.9 0 180-67.7 202.1-158.9-22.8 9.6-47.9 14.9-74.1 14.9-106 0-192-86-192-192z"/></svg>`;

export default class StillePlugin extends Plugin {
	settings!: StillePluginSettings;
	statusBar: HTMLElement | null = null;
	stilleStatus = false;

	async onload() {
		await this.loadSettings();
		this.stilleStatus = this.settings.startOn;

		// Add Stille toggle to ribbon
		addIcon("stille-moon", moonIcon);
		this.addRibbonIcon("stille-moon", "Toggle Stille", () => {
			this.toggleStille();
		});

		// Add Stille toggle shortcut
		this.addCommand({
			id: "toggleStille",
			name: "Toggle",
			callback: () => {
				this.toggleStille();
			},
			hotkeys: [{ modifiers: ["Mod", "Shift"], key: "S" }],
		});

		this.addSettingTab(new StilleSettingTab(this.app, this));

		this.refresh();
	}

	onunload() {
		this.stilleStatus = false;
		this.updateStyles();
	}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<StillePluginSettings> | null
		);

		// Earlier versions could save an opacity that isn't usable
		if (!isValidOpacity(this.settings.unfocusedLevel)) {
			this.settings.unfocusedLevel = DEFAULT_SETTINGS.unfocusedLevel;
		}
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	toggleStille() {
		this.stilleStatus = !this.stilleStatus;
		this.refresh();
	}

	// Makes the view match the current status and settings
	refresh() {
		this.updateStyles();
		this.updateStatusBar();
	}

	updateStyles() {
		const { body } = document;
		const { unfocusedLevel, unfocusTitle } = this.settings;

		body.toggleClass("StilleStyle", this.stilleStatus);
		body.toggleClass(
			"StilleUnfocusTitle",
			this.stilleStatus && unfocusTitle
		);

		if (this.stilleStatus) {
			body.style.setProperty("--unfocusedLevel", String(unfocusedLevel));
		} else {
			body.style.removeProperty("--unfocusedLevel");
		}
	}

	updateStatusBar() {
		if (!this.settings.statusBarLabel) {
			this.statusBar?.remove();
			this.statusBar = null;
			return;
		}

		this.statusBar ??= this.addStatusBarItem();
		this.statusBar.setText(`Stille ${this.stilleStatus ? "on" : "off"}`);
	}
}
