// Locale resolution on the host side. Host strings go through `vscode.l10n.t` (l10n/bundle.l10n.pt-br.json);
// the webview receives the resolved locale and uses its own catalogues.
import * as vscode from 'vscode';
import type { LocaleId } from '../../shared/protocol';

export function normalizeLocale(raw: string | undefined): LocaleId {
  const own = raw?.toLowerCase().slice(0, 2);
  return own === 'pt' ? 'pt-BR' : own === 'es' ? 'es' : 'en';
}

/** Inside the Tootega Cube IDE the editor speaks the language of the IDE: the setting counts only elsewhere. */
export const inTootegaIde = (): boolean => vscode.env.uriScheme === 'tootega-cube-ide';

export function resolveLocale(): LocaleId {
  const cfg = inTootegaIde() ? 'auto' : vscode.workspace.getConfiguration('tootegaAsciidoc').get<string>('language', 'auto');
  const raw = cfg && cfg !== 'auto' ? cfg : vscode.env.language;
  return normalizeLocale(raw);
}

/** The next language as the manual override: English, pt-BR, Spanish (global setting). */
export async function toggleLocale(): Promise<LocaleId> {
  const next = ({ en: 'pt-BR', 'pt-BR': 'es', es: 'en' } as const)[resolveLocale()];
  await vscode.workspace.getConfiguration('tootegaAsciidoc').update('language', next, vscode.ConfigurationTarget.Global);
  return next;
}
