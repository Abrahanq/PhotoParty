const FOLDER_ID = '18_3nkCTptps2-FB6qitmqMNtlZn9nrX0';
const MAX_MB = 20;
const CODIGO = '';      // opcional: p.ej. 'FIESTA24'. Vacío = sin código
const ACTIVO = true;    // pon false para cerrar la subida

function doPost(e) {
  try {
    if (!ACTIVO) throw 'Subida cerrada';
    const d = JSON.parse(e.postData.contents);
    if (d.hp) throw 'Bot';
    if (CODIGO && d.codigo !== CODIGO) throw 'Código incorrecto';
    if (!String(d.type).startsWith('image/')) throw 'Solo imágenes';
    const bytes = Utilities.base64Decode(d.data);
    if (bytes.length > MAX_MB * 1048576) throw 'Archivo muy grande';
    const autor = String(d.autor || 'anon').replace(/[^\w@.-]/g, '').slice(0, 30);
    const nombre = new Date().toISOString().replace(/[:.]/g, '-') + '_' + autor + '_' + String(d.name).slice(0, 60);
    DriveApp.getFolderById(FOLDER_ID).createFile(Utilities.newBlob(bytes, d.type, nombre));
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}
function doGet() { return out({ ok: true, msg: 'API activa' }); }
function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
