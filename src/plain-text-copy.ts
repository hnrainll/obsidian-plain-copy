import { type EditorPosition, MarkdownView } from "obsidian";
import type PlainCopyPlugin from "./main";

export function registerPlainTextCopy(plugin: PlainCopyPlugin): void {
	plugin.registerDomEvent(document, "copy", (event: ClipboardEvent) => {
		if (!plugin.settings.enablePlainTextCopy) {
			return;
		}

		if (!shouldHandleCopy(plugin, event)) {
			return;
		}

		const selectedText = getSelectedText(plugin);
		if (!selectedText) {
			return;
		}

		if (!event.clipboardData) {
			return;
		}

		event.clipboardData.clearData();
		event.clipboardData.setData("text/plain", selectedText);
		event.preventDefault();
	});
}

function shouldHandleCopy(plugin: PlainCopyPlugin, event: ClipboardEvent): boolean {
	const target = event.target;
	if (!(target instanceof Node)) {
		return false;
	}

	const markdownView = plugin.app.workspace.getActiveViewOfType(MarkdownView);
	if (!markdownView) {
		return false;
	}

	const editorContainer = markdownView.contentEl.querySelector(".cm-editor");
	if (!(editorContainer instanceof HTMLElement)) {
		return false;
	}

	return editorContainer.contains(target);
}

function getSelectedText(plugin: PlainCopyPlugin): string {
	const markdownView = plugin.app.workspace.getActiveViewOfType(MarkdownView);
	if (!markdownView) {
		return "";
	}

	const { editor } = markdownView;
	if (!editor.somethingSelected()) {
		return "";
	}

	const selections = editor.listSelections();
	if (selections.length <= 1) {
		return editor.getSelection();
	}

	return selections
		.map((selection) => getOrderedRange(selection.anchor, selection.head))
		.map(({ from, to }) => editor.getRange(from, to))
		.join("\n");
}

function getOrderedRange(anchor: EditorPosition, head: EditorPosition): {
	from: EditorPosition;
	to: EditorPosition;
} {
	if (compareEditorPositions(anchor, head) <= 0) {
		return { from: anchor, to: head };
	}

	return { from: head, to: anchor };
}

function compareEditorPositions(left: EditorPosition, right: EditorPosition): number {
	if (left.line !== right.line) {
		return left.line - right.line;
	}

	return left.ch - right.ch;
}
