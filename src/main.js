import './style.css';
import { getSession } from './state.js';
import { renderLogin, bindLogin } from './pages/login.js';
import { renderDashboard, bindDashboard } from './pages/dashboard.js';
import { renderStub, bindStub } from './pages/stub.js';

const app = document.getElementById('app');
let loginError = '';

function render() {
  const hash = location.hash || '#/login';
  const session = getSession();

  if (!session && hash !== '#/login') {
    location.hash = '#/login';
    return;
  }

  if (hash === '#/login' || !session) {
    app.innerHTML = renderLogin(loginError);
    bindLogin((msg) => {
      loginError = msg;
      render();
    });
    loginError = '';
    return;
  }

  switch (hash) {
    case '#/dashboard':
      app.innerHTML = renderDashboard();
      bindDashboard();
      break;
    case '#/deletar':
      app.innerHTML = renderStub(
        'Gestão de Matérias',
        'Seleção, engavetamento e exclusão de projetos — disponível no aplicativo completo com NAS simulado.',
        'deletar',
      );
      bindStub();
      break;
    case '#/usuarios':
      app.innerHTML = renderStub(
        'Gestão de Usuários',
        'Cadastro e edição de perfis Gerente, Editor e Default — demonstrado no app Flask em modo pitch.',
        'usuarios',
      );
      bindStub();
      break;
    case '#/configurar':
      app.innerHTML = renderStub(
        'Configurações',
        'Caminhos Online, Gaveta, Mídias e Logs — apontando para a pasta nas-sim/ no ambiente de demonstração.',
        'configurar',
      );
      bindStub();
      break;
    default:
      location.hash = '#/dashboard';
  }
}

window.addEventListener('hashchange', render);
render();
