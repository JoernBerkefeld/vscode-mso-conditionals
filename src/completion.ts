import * as vscode from 'vscode';
import { AUTO_CLOSED_SUFFIX_RE, TRIGGER_PREFIX_RE, MSO_SNIPPETS } from './snippets.js';

const _snippets = MSO_SNIPPETS as Array<{ label: string; body: string; description: string }>;
const _triggerPrefixRe = TRIGGER_PREFIX_RE as RegExp;
const _autoClosedSuffixRe = AUTO_CLOSED_SUFFIX_RE as RegExp;

/**
 * VS Code CompletionItemProvider for MSO conditional comment snippets.
 * Triggered by the `[` character after a recognized MSO comment prefix.
 */
export class MsoCompletionProvider implements vscode.CompletionItemProvider {
    provideCompletionItems(
        document: vscode.TextDocument,
        position: vscode.Position,
    ): vscode.CompletionItem[] | undefined {
        const lineText = document.lineAt(position.line).text;
        const prefix = _triggerPrefixRe.exec(lineText.slice(0, position.character))?.[0];
        if (prefix === undefined) {
            return undefined;
        }
        const suffix = _autoClosedSuffixRe.exec(lineText.slice(position.character))?.[0] ?? '';

        return _snippets.map((snippet) => {
            const item = new vscode.CompletionItem(
                `<!--[${snippet.label}`,
                vscode.CompletionItemKind.Snippet,
            );
            // VS Code hides every item whose filter text does not match the typed prefix
            item.filterText = `${prefix}${snippet.label}`;
            item.detail = snippet.description;
            item.documentation = new vscode.MarkdownString(
                `Insert a \`${snippet.label}\` block\n\n${snippet.description}`,
            );
            // Remove the `<!--` the user already typed and replace with the snippet body
            item.insertText = new vscode.SnippetString(`<!--${snippet.body}`);
            // Replace the whole token: the typed prefix and the characters VS Code auto-closed
            item.range = new vscode.Range(
                position.line,
                position.character - prefix.length,
                position.line,
                position.character + suffix.length,
            );

            return item;
        });
    }
}
