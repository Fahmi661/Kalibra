export type ModeNamaPopup = "penuh" | "samar";

export function bacaModeNamaPopup(): ModeNamaPopup {
  return process.env.NAMA_POPUP_MODE === "samar" ? "samar" : "penuh";
}

/** "Ahmad Fahmi Fadillah" -> "Ahmad F. F." */
export function samarkanNama(nama: string): string {
  const kata = nama.trim().split(/\s+/).filter(Boolean);
  return kata
    .map((k, i) => (i === 0 ? k : `${k.charAt(0).toUpperCase()}.`))
    .join(" ");
}

export function namaUntukPopup(nama: string, mode: ModeNamaPopup): string {
  return mode === "samar" ? samarkanNama(nama) : nama;
}

