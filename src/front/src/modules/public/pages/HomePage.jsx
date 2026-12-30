import { Link } from 'react-router-dom';
import { ActionButton } from '../../../components/common/ActionButton';
import { Icon } from '../../../components/common/Icon';
import { TeamCarousel } from '../../../components/public/TeamCarousel';
import { PublicThemeToggle } from '../../../components/public/PublicThemeToggle';
import { ScrollReveal } from '../../../components/public/ScrollReveal';
import { usePublicTheme } from '../../../hooks/usePublicTheme';

const REPO_BASE =
  'https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2026-1-ti2-3740100-ctrlfleet';
const REPO_DOCS_URL = `${REPO_BASE}/tree/main/docs`;

const NAV_LINKS = [
  { href: '#telas', label: 'Telas' },
  { href: '#fluxo', label: 'Como funciona' },
  { href: '#equipe', label: 'Equipe' },
];

// Fotos do próprio sistema com os dados fictícios do data.sql (1280 × 800).
const SCREENS = [
  {
    role: 'Gestor de frota',
    text: 'Aprova reservas e acompanha a frota.',
    image: '/telas/tela-gestor.webp',
    alt: 'Tela de reservas do gestor: busca, filtro por status e cartões de cada reserva',
  },
  {
    role: 'Motorista',
    text: 'Vê as viagens e faz os checklists.',
    image: '/telas/tela-motorista.webp',
    alt: 'Tela de viagens do motorista: origem, destino, veículo e situação de cada viagem',
  },
  {
    role: 'Solicitante',
    text: 'Pede um veículo e segue o trajeto no mapa.',
    image: '/telas/tela-solicitante.webp',
    alt: 'Tela de reservas do solicitante: totais por situação e o trajeto de cada reserva no mapa',
  },
  {
    role: 'Administrador',
    text: 'Cuida dos acessos e dos indicadores.',
    image: '/telas/tela-administrador.webp',
    alt: 'Tela de indicadores: disponibilidade da frota e regularidade dos documentos, com as metas',
  },
];

const WORKFLOW = [
  { step: '01', icon: 'reservations', title: 'Solicitação', text: 'Origem, destino e horário.' },
  { step: '02', icon: 'check', title: 'Aprovação', text: 'O gestor decide e fica registrado.' },
  { step: '03', icon: 'fleet', title: 'Saída', text: 'Checklist feito, viagem iniciada.' },
  { step: '04', icon: 'history', title: 'Retorno', text: 'Checklist e quilometragem final.' },
];

const DEVELOPERS = [
  { slug: 'alexia', name: 'Alexia Fernanda Alves de Andrade' },
  { slug: 'guilherme', name: 'Guilherme Augusto Martins de Carvalho' },
  { slug: 'italo', name: 'Ítalo Eduardo Carneiro da Silva' },
  { slug: 'joao', name: 'João Victor Vial Leite Soares' },
  { slug: 'lucas', name: 'Lucas Maia Marques Pinheiro' },
  { slug: 'rafael', name: 'Rafael Galileu Thales Oliveira' },
];

export function HomePage() {
  const { theme, toggleTheme } = usePublicTheme();

  return (
    <main className="pub-page" data-pub-theme={theme}>
      <header className="pub-nav-bar">
        <div className="pub-nav-bar__inner">
          <nav className="pub-nav" aria-label="Navegação principal">
            <Link className="pub-nav__brand" to="/">
              <img alt="" src="/ctrlfleet-logo-icon.png" />
              <span className="pub-nav__brand-text">
                <strong>CtrlFleet</strong>
                <small>Gestão de frotas</small>
              </span>
            </Link>

            <div className="pub-nav__menu" role="menubar">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} role="menuitem">
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pub-nav__actions">
              <PublicThemeToggle onToggle={toggleTheme} theme={theme} />
              <ActionButton className="pub-nav__cta" icon="logout" to="/login">
                Entrar no sistema
              </ActionButton>
            </div>
          </nav>
        </div>
      </header>

      <div className="pub-page__inner">
        <section className="pub-hero" aria-label="Apresentação CtrlFleet">
          <div className="pub-hero__copy">
            <h1 className="pub-hero__title">
              Controle total da sua frota
              <span>em um só lugar</span>
            </h1>
            <p className="pub-hero__lead">
              Veículos, reservas, manutenção e viagens do setor público, da solicitação ao retorno.
            </p>
          </div>
          <img
            className="pub-shot pub-hero__shot"
            src="/telas/tela-painel.webp"
            alt="Painel do gestor: veículos disponíveis, bloqueados e em manutenção, e reservas pendentes"
            width={1920}
            height={1200}
          />
        </section>

        <section className="pub-screens" id="telas" aria-labelledby="pub-screens-title">
          <ScrollReveal as="header" className="pub-section-head" variant="up">
            <h2 id="pub-screens-title">Cada pessoa vê o que precisa</h2>
          </ScrollReveal>
          <div className="pub-screens__grid">
            {SCREENS.map((screen, index) => (
              <ScrollReveal as="article" delay={(index % 2) * 100} key={screen.role} variant="up">
                <img
                  className="pub-shot"
                  src={screen.image}
                  alt={screen.alt}
                  width={1280}
                  height={800}
                  loading="lazy"
                />
                <h3>{screen.role}</h3>
                <p>{screen.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="pub-workflow" id="fluxo" aria-labelledby="pub-workflow-title">
          <ScrollReveal as="header" className="pub-section-head" variant="up">
            <h2 id="pub-workflow-title">Como funciona</h2>
          </ScrollReveal>
          <ol className="pub-workflow__steps">
            {WORKFLOW.map((item, index) => (
              <ScrollReveal
                as="li"
                className="pub-workflow__step"
                delay={index * 100}
                key={item.step}
                variant="up"
              >
                <span className="pub-workflow__step-num">{item.step}</span>
                <span className="pub-workflow__step-icon">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </ScrollReveal>
            ))}
          </ol>
        </section>

        <ScrollReveal as="footer" className="pub-footer" variant="up">
          <div className="pub-footer__main">
            <div className="pub-footer__brand">
              <img alt="" src="/ctrlfleet-logo-icon.png" />
              <strong>CtrlFleet</strong>
              <p>Gestão integrada de frotas para o setor público.</p>
            </div>

            <section
              className="pub-footer__team"
              id="equipe"
              aria-labelledby="pub-equipe-title"
            >
              <span className="pub-kicker">Equipe</span>
              <h2 className="pub-footer__team-title" id="pub-equipe-title">
                Desenvolvido por
              </h2>
              <TeamCarousel developers={DEVELOPERS} />
              <p className="pub-footer__team-meta">Turma TI-2 · PMG ES 2026/1</p>
            </section>
          </div>
          <div className="pub-footer__bottom">
            <p className="pub-footer__copy">
              © {new Date().getFullYear()} CtrlFleet · Gestão inteligente de frotas públicas
            </p>
            <nav className="pub-footer__repo-tabs" aria-label="Repositório e documentação">
              <a
                className="pub-footer__repo-tab"
                href={REPO_BASE}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon name="reports" />
                <span>Repositório GitHub</span>
              </a>
              <a
                className="pub-footer__repo-tab"
                href={REPO_DOCS_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon name="clipboard" />
                <span>Docs</span>
              </a>
            </nav>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
