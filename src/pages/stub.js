import { renderLayout, bindLayout } from '../components/layout.js';

export function renderStub(title, description, activeTab) {
  const content = `
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 text-center">
      <h2 class="text-xl font-bold text-slate-800 mb-2">${title}</h2>
      <p class="text-slate-500 text-sm max-w-lg mx-auto">${description}</p>
      <p class="mt-6 text-xs text-amber-600 bg-amber-50 inline-block px-3 py-1 rounded-full border border-amber-100">
        Tela simplificada no protótipo — fluxo completo no app real (run_pitch.py)
      </p>
    </div>`;
  return renderLayout(content, activeTab);
}

export function bindStub() {
  bindLayout();
}
