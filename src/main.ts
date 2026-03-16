import { Notice, Plugin } from "obsidian";
import { registerPlainTextCopy } from "./plain-text-copy";
import {
	DEFAULT_SETTINGS,
	PlainCopySettingTab,
	type PlainCopyPluginSettings,
} from "./settings";

export default class PlainCopyPlugin extends Plugin {
	settings: PlainCopyPluginSettings;

	async onload(): Promise<void> {
		await this.loadSettings();
		registerPlainTextCopy(this);
		this.addCommand({
			id: "toggle-plain-text-copy",
			name: "Toggle plain text copy",
			callback: async () => {
				await this.togglePlainTextCopy();
			},
		});
		this.addSettingTab(new PlainCopySettingTab(this.app, this));
	}

	async loadSettings(): Promise<void> {
		const loadedData = await this.loadData() as Partial<PlainCopyPluginSettings> | null;
		this.settings = Object.assign({}, DEFAULT_SETTINGS, loadedData);
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}

	async setPlainTextCopyEnabled(enabled: boolean): Promise<void> {
		this.settings.enablePlainTextCopy = enabled;
		await this.saveSettings();
	}

	async togglePlainTextCopy(): Promise<void> {
		const nextValue = !this.settings.enablePlainTextCopy;
		await this.setPlainTextCopyEnabled(nextValue);
		new Notice(`Plain text copy ${nextValue ? "enabled" : "disabled"}.`);
	}
}
