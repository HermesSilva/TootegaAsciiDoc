import type { Strings } from './en';

export const es: Partial<Strings> = {
  loading: 'Cargando el documento…',
  previewTitle: 'Vista previa',
  previewEmpty: 'El documento está vacío.',
  previewOf: 'Vista previa de {0}',
  documentReadOnly: 'Este documento es de solo lectura.',
  errorTitle: 'El editor no pudo iniciarse',
  errorBody: 'El webview falló al mostrar el editor: {0}. Vuelva a abrir el archivo (Volver a abrir con… → Editor Tootega AsciiDoc). Si se repite, active tootegaAsciidoc.debugLog y consulte el canal de salida "Tootega AsciiDoc".',
  remoteImageBlocked: 'Imagen remota no cargada: tootegaAsciidoc.images.allowRemote está desactivado.',
};
