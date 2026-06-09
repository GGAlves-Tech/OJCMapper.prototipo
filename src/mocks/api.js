import { ONLINE_PROJECTS, GAVETA_PROJECTS } from './data.js';

const LETTERS = 'FGHIJKLMNOPQRSTUVWXYZ'.split('');
let mappedDrives = [];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function nextLetter() {
  const used = new Set(mappedDrives.map((d) => d.letter));
  return LETTERS.find((l) => !used.has(l)) ?? null;
}

export async function fetchProjects(scope) {
  await delay(300);
  return scope === 'online' ? [...ONLINE_PROJECTS] : [...GAVETA_PROJECTS];
}

export async function mapProject(name) {
  await delay(900);
  if (!name) return { success: false, message: 'Nome do projeto não informado.', letter: '' };

  const letter = nextLetter();
  if (!letter) return { success: false, message: 'Nenhuma letra de unidade disponível.', letter: '' };

  const already = mappedDrives.find((d) => d.projectName === name);
  if (already) {
    return { success: false, message: `Projeto já mapeado em ${already.letter}:`, letter: '' };
  }

  const path = `X:\\Media\\${name}`;
  mappedDrives.push({ letter, path, projectName: name, type: 'local', status: 'OK' });

  return {
    success: true,
    message: `Unidade ${letter}: mapeada → ${path}`,
    letter: `${letter}:`,
  };
}

export async function unmapDrive(letter) {
  await delay(500);
  const clean = letter.replace(':', '');
  const idx = mappedDrives.findIndex((d) => d.letter === clean);
  if (idx === -1) return { success: false, message: 'Unidade não encontrada.' };

  mappedDrives.splice(idx, 1);
  return { success: true, message: `Unidade ${clean}: desmontada (subst).` };
}

export async function fetchDrives() {
  await delay(200);
  return mappedDrives.map((d) => ({ ...d }));
}

export async function unmapAll() {
  await delay(700);
  const count = mappedDrives.length;
  mappedDrives = [];
  return { success: true, message: `${count} unidade(s) desconectada(s).` };
}

export function resetDemo() {
  mappedDrives = [];
}
