import { App, PluginSettingTab, SettingDefinitionItem } from "obsidian";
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

export class StilleSettingTab extends PluginSettingTab {
	plugin: StillePlugin;

	constructor(app: App, plugin: StillePlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	getSettingDefinitions(): SettingDefinitionItem<
		keyof StillePluginSettings
	>[] {
		return [
			{
				name: "Opacity level for unfocused text",
				desc: "This is the opacity level for text that is unfocused. This value should be a decimal value from 0.0 to 1.0.",
				control: {
					type: "number",
					key: "unfocusedLevel",
					placeholder: "A value from 0.0 to 1.0",
					min: 0,
					max: 1,
					step: "any",
				},
			},
			{
				name: "Toggle status bar label",
				desc: "Use this to toggle the visibility of the status bar label for Stille.",
				control: { type: "toggle", key: "statusBarLabel" },
			},
			{
				name: "Dim title",
				desc: "Dim the title of the note when Stille is on.",
				control: { type: "toggle", key: "unfocusTitle" },
			},
			{
				name: "Start with Stille on",
				desc: "Turn Stille on automatically when Obsidian starts.",
				control: { type: "toggle", key: "startOn" },
			},
			{ name: this.aboutName(), desc: this.aboutDescription() },
		];
	}

	async setControlValue(key: string, value: unknown) {
		await super.setControlValue(key, value);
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
