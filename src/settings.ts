import {
	App,
	PluginSettingTab,
	Setting,
	SettingDefinitionItem,
} from "obsidian";
import type StillePlugin from "./main";

export interface StillePluginSettings {
	unfocusedLevel: number;
	statusBarLabel: boolean;
	unfocusTitle: boolean;
	startOn: boolean;
}

export const DEFAULT_SETTINGS: StillePluginSettings = {
	unfocusedLevel: 0.3,
	statusBarLabel: true,
	unfocusTitle: false,
	startOn: false,
};

export function isValidOpacity(value: unknown): value is number {
	return typeof value === "number" && value >= 0 && value <= 1;
}

// Text shared by the declarative and the fallback settings
const OPACITY = {
	name: "Opacity level for unfocused text",
	desc: "This is the opacity level for text that is unfocused. This value should be a decimal value from 0.0 to 1.0.",
	placeholder: "A value from 0.0 to 1.0",
};
const STATUS_BAR_LABEL = {
	name: "Toggle status bar label",
	desc: "Use this to toggle the visibility of the status bar label for Stille.",
};
const DIM_TITLE = {
	name: "Dim title",
	desc: "Dim the title of the note when Stille is on.",
};
const START_ON = {
	name: "Start with Stille on",
	desc: "Turn Stille on automatically when Obsidian starts.",
};

export class StilleSettingTab extends PluginSettingTab {
	plugin: StillePlugin;

	constructor(app: App, plugin: StillePlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	// Used by Obsidian 1.13.0 and later
	getSettingDefinitions(): SettingDefinitionItem<
		keyof StillePluginSettings
	>[] {
		return [
			{
				name: OPACITY.name,
				desc: OPACITY.desc,
				control: {
					type: "number",
					key: "unfocusedLevel",
					placeholder: OPACITY.placeholder,
					min: 0,
					max: 1,
					step: "any",
				},
			},
			{
				...STATUS_BAR_LABEL,
				control: { type: "toggle", key: "statusBarLabel" },
			},
			{
				...DIM_TITLE,
				control: { type: "toggle", key: "unfocusTitle" },
			},
			{
				...START_ON,
				control: { type: "toggle", key: "startOn" },
			},
			{ name: this.aboutName(), desc: this.aboutDescription() },
		];
	}

	async setControlValue(key: string, value: unknown) {
		await super.setControlValue(key, value);
		this.plugin.refresh();
	}

	// Fallback for Obsidian versions before 1.13.0, which don't call
	// getSettingDefinitions(). Keep the two in step.
	display(): void {
		const { containerEl } = this;
		const { settings } = this.plugin;
		containerEl.empty();

		new Setting(containerEl)
			.setName(OPACITY.name)
			.setDesc(OPACITY.desc)
			.addText((text) =>
				text
					.setPlaceholder(OPACITY.placeholder)
					.setValue(String(settings.unfocusedLevel))
					.onChange(async (value) => {
						const level = Number(value);
						// Ignore values that are incomplete or out of range
						if (value.trim() === "" || !isValidOpacity(level)) {
							return;
						}
						settings.unfocusedLevel = level;
						await this.saveAndRefresh();
					})
			);

		new Setting(containerEl)
			.setName(STATUS_BAR_LABEL.name)
			.setDesc(STATUS_BAR_LABEL.desc)
			.addToggle((toggle) =>
				toggle
					.setValue(settings.statusBarLabel)
					.onChange(async (value) => {
						settings.statusBarLabel = value;
						await this.saveAndRefresh();
					})
			);

		new Setting(containerEl)
			.setName(DIM_TITLE.name)
			.setDesc(DIM_TITLE.desc)
			.addToggle((toggle) =>
				toggle
					.setValue(settings.unfocusTitle)
					.onChange(async (value) => {
						settings.unfocusTitle = value;
						await this.saveAndRefresh();
					})
			);

		new Setting(containerEl)
			.setName(START_ON.name)
			.setDesc(START_ON.desc)
			.addToggle((toggle) =>
				toggle.setValue(settings.startOn).onChange(async (value) => {
					settings.startOn = value;
					await this.saveAndRefresh();
				})
			);

		new Setting(containerEl)
			.setName(this.aboutName())
			.setDesc(this.aboutDescription());
	}

	private async saveAndRefresh() {
		await this.plugin.saveSettings();
		this.plugin.refresh();
	}

	private aboutName(): string {
		return `Stille v${this.plugin.manifest.version}`;
	}

	private aboutDescription(): DocumentFragment {
		return createFragment((el) => {
			el.createEl("a", {
				text: "Learn more about Stille",
				href: "https://michaelsoolee.com/obsidian-focus-plugin-stille/",
			});
			el.createEl("br");
			el.appendText(
				"If Stille has helped you focus, consider buying me a slice of pizza 🍕 "
			);
			el.createEl("a", {
				text: "Buy Michael a slice of pizza",
				href: "https://michaellee.gumroad.com/l/buy-michael-pizza",
			});
		});
	}
}
