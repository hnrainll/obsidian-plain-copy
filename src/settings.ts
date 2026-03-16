import { App, PluginSettingTab, Setting } from "obsidian";
import type PlainCopyPlugin from "./main";

export interface PlainCopyPluginSettings {
	enablePlainTextCopy: boolean;
}

export const DEFAULT_SETTINGS: PlainCopyPluginSettings = {
	enablePlainTextCopy: true,
};

export class PlainCopySettingTab extends PluginSettingTab {
	plugin: PlainCopyPlugin;

	constructor(app: App, plugin: PlainCopyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName("Enable plain text copy")
			.setDesc("Force copy operations in the Markdown editor to write plain text only.")
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.enablePlainTextCopy)
					.onChange(async (value) => {
						await this.plugin.setPlainTextCopyEnabled(value);
					}),
			);
	}
}
