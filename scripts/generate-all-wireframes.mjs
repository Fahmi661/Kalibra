import { generateBoard1 } from './wireframe-board-1.mjs';
import { generateBoard2 } from './wireframe-board-2.mjs';
import { generateBoard3 } from './wireframe-board-3.mjs';
import { generateBoard4 } from './wireframe-board-4.mjs';
import { generateBoard5 } from './wireframe-board-5.mjs';
import { generateBoardMaster } from './wireframe-board-master.mjs';

async function main() {
  console.log('🚀 Starting Low-Fidelity Wireframe Generation for UNJ FIX (Kalibra)...');
  const start = Date.now();

  try {
    console.log('\n[1/6] Rendering Modul 01: Publik & Autentikasi...');
    await generateBoard1();

    console.log('\n[2/6] Rendering Modul 02: Portal Pelapor (Sivitas)...');
    await generateBoard2();

    console.log('\n[3/6] Rendering Modul 03: Portal Teknisi (Tim Lapangan)...');
    await generateBoard3();

    console.log('\n[4/6] Rendering Modul 04: Portal Pimpinan (Eksekutif BPU)...');
    await generateBoard4();

    console.log('\n[5/6] Rendering Modul 05: Portal Super Admin (Operasional)...');
    await generateBoard5();

    console.log('\n[6/6] Rendering Master Sheet: All Screens Master Blueprint...');
    await generateBoardMaster();

    const elapsed = ((Date.now() - start) / 1000).toFixed(2);
    console.log(`\n🎉 ALL 6 WIREFRAME SHEETS GENERATED SUCCESSFULLY IN ${elapsed}s!`);
  } catch (err) {
    console.error('❌ Error generating wireframes:', err);
    process.exit(1);
  }
}

main();

