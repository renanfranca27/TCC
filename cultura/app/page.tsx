'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Grupos Artísticos', href: '#grupos' },
  { label: 'Comidas Culturais', href: '#cultura' },
]

const cards = [
  {
    title: 'Pedra de Ingá',
    category: 'Turismo & Arqueologia',
    categoryColor: 'blue',
    description: 'Sítio arqueológico com petroglifos de mais de 2.000 anos. Ponto turístico nacional, sedia eventos de astronomia, produções audiovisuais e reportagens.',
    image: '/IMG/pedra-do-inga.jpg',
    icon: '🪨',
    tags: [
      { label: 'Astronômico', color: 'green' },
      { label: 'Audiovisual', color: 'blue' },
      { label: 'Turismo', color: 'blue' },
      { label: 'Reportagem', color: 'orange' },
    ],
  },
  {
    title: 'Associação das Labirenteras',
    category: 'Artesanato',
    categoryColor: 'orange',
    description: 'Grupo de artesãs dedicado à arte do labirinto — técnica têxtil tradicional do Nordeste. Produzem e vendem peças únicas, preservando um saber-fazer secular.',
    image: '/IMG/labirenteiras.jpeg',
    icon: '🧵',
    tags: [
      { label: 'Arte do labirinto', color: 'blue' },
      { label: 'Venda de peças', color: 'green' },
      { label: 'Grupo de senhoras', color: 'orange' },
    ],
  },
  {
    title: 'Comunidade Quilombola de Pedra Água',
    category: 'Quilombo & Cultura',
    categoryColor: 'green',
    description: 'Comunidade quilombola que preserva sua herança cultural por meio de comidas tradicionais, labirinto, maracatu e atividades que celebram a identidade afro-brasileira.',
    image: '/IMG/pedra-d----gua.png',
    icon: '🌿',
    tags: [
      { label: 'Comidas tradicionais', color: 'orange' },
      { label: 'Maracatu', color: 'blue' },
      { label: 'Labirinto', color: 'green' },
    ],
  },
  {
    title: 'Banda Filarmônica 31 de Março',
    category: 'Música',
    categoryColor: 'blue',
    description: 'Referência musical no município, a banda forma instrumentistas e mantém a tradição das bandas civis no interior paraibano. Oferece aulas e formação musical.',
    image: '/IMG/banda-31.png',
    icon: '🎺',
    tags: [
      { label: 'Formação musical', color: 'blue' },
      { label: 'Aulas de música', color: 'green' },
      { label: 'Banda filarmônica', color: 'orange' },
    ],
  },
]

const flavors = [
  {
    title: 'Carne de Sol',
    description: 'Com macaxeira e manteiga de garrafa',
    image: '/IMG/carne-sol.jpg',
  },
  {
    title: 'Feijão de Corda',
    description: 'Arrematado com charque defumado',
    image: '/IMG/feijao-corda.avif',
  },
  {
    title: 'Bolo de Milho',
    description: 'Com milho verde e cuscuzeiro',
    image: '/IMG/bolo-milho.jpeg',
  },
  {
    title: 'Cuscuz Nordestino',
    description: 'Base do café da manhã regional',
    image: '/IMG/cuscuz.webp',
  },
]


const EventosFotos = [
  {
    title: 'Festival de Inverno de Ingá',
    description: 'Evento anual que celebra a cultura local com música, dança, artesanato e gastronomia típica. Acontece no mês de julho, atraindo visitantes de toda a região.',
    image: '/IMG/desfile-tradicao.png',
  },
  {
    title: 'Festa de São Sebastião',
    description: 'Tradicional festa religiosa que ocorre em janeiro, com procissões, missas e celebrações culturais. É um momento importante para a comunidade local.',
    image: '/IMG/saoJoao.png',
  },
  {
    title: 'Semana da Cultura de Ingá',
    description: 'Evento que acontece em setembro, promovendo exposições, palestras e apresentações artísticas para destacar a riqueza cultural do município.',
    image: '/IMG/forroTradicao.png',
  },
  {
    title: 'Tradicional Festa de Aniversário de Ingá 3 de Novembro',
    description: 'Realizado durante as festas juninas, este festival reúne grupos de quadrilha de toda a região para competições e apresentações, celebrando as tradições nordestinas.',
    image: '/IMG/ingaAniversario.png',
  }
]

export default function Home() {
  return (
    <main>
      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">

          <div className="logo">
            <Image src="/IMG/logo-inga.png" alt="Logo Ingá" width={120} height={36} />
          </div>
          
          
          <nav className="nav-right">
            {navItems.slice(0).map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="inicio">
        <div className="hero-background">
          <Image src="/IMG/banner.png" alt="Banner Ingá" fill priority sizes="100vw" className="hero-img" />
        </div>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content container">
          <span className="hero-label">Patrimônio Cultural da Paraíba</span>
          <h1>Ingá: Berço da<br />Arte Rupestre</h1>
          <p>
            Explore a riqueza cultural de uma das cidades mais históricas do Nordeste brasileiro, da famosa Pedra do Ingá às tradições seculares.
          </p>
          <div className="hero-actions">
            <a href="#grupos" className="button primary">Explorar Eventos</a>
            <a href="#cultura" className="button secondary">Conhecer a Cultura</a>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="about-section" id="cultura">
        <div className="container">
          <div className="about-intro">
            <span className="section-label">Sobre a cultura</span>
            <h2>Um Patrimônio Milenar</h2>
            <p>
              Fundado em 1836, Ingá carrega em seu nome a história de um povo e de uma terra fértil no Agreste Paraibano. O município é lar da Pedra do Ingá — sítio arqueológico com petroglifos de mais de 2.000 anos — de comunidades quilombolas, artesãos e músicos que mantêm viva a tradição cultural do interior da Paraíba.
            </p>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <strong>1836</strong>
              <span>Fundação</span>
            </div>
            <div className="stat-card">
              <strong>2.000+</strong>
              <span>Anos da Pedra do Ingá</span>
            </div>
            <div className="stat-card">
              <strong>4+</strong>
              <span>Pontos culturais</span>
            </div>
            <div className="stat-card">
              <strong>28 mil</strong>
              <span>Habitantes</span>
            </div>
          </div>
        </div>
      </section>

      {/* PONTOS CULTURAIS */}
      <section className="cards-section container" id="grupos">
        <div className="section-header">
          <div className="section-header-left">
            <span className="section-label">Grupos Artísticos</span>
            <h2>Pontos Culturais de Ingá</h2>
          </div>
          
          
        </div>
        <div className="cards-grid">
          {cards.map((card) => (
            <article key={card.title} className="card">
              <div className="card-image">
                <Image src={card.image} alt={card.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="card-photo" />
              </div>
              <div className="card-body">
                <div className="card-meta">
                  <span className="card-icon">{card.icon}</span>
                  <div>
                    <h3>{card.title}</h3>
                    <span className={`card-category category-${card.categoryColor}`}>{card.category}</span>
                  </div>
                </div>
                <p>{card.description}</p>
                <div className="badges">
                  {card.tags.map((tag) => (
                    <span key={tag.label} className={`badge badge-${tag.color}`}>{tag.label}</span>
                  ))}
                </div>
                <a href="#" className="button small">Saiba mais</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EVENTOS */}
      <section className="eventos-section">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <span className="section-label">Eventos Culturais</span>
              <h2>Festas e Celebrações de Ingá</h2>
            </div>
          </div>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="eventos-swiper"
          >
            {EventosFotos.map((item) => (
              <SwiperSlide key={item.title}>
                <article className="eventos-card">
                  <div className="eventos-img-wrap">
                    <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="eventos-img" />
                  </div>
                  <div className="eventos-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>


      {/* SABORES */}
      <section className="flavors-section container">
        <div className="section-header">
          <div className="section-header-left">
            <span className="section-label">Comidas Culturais</span>
            <h2>Sabores Típicos de Ingá</h2>
          </div>
        </div>
        <div className="flavor-grid">
          {flavors.map((item) => (
            <article key={item.title} className="flavor-card">
              <div className="flavor-img-wrap">
                <Image src={item.image} alt={item.title} fill sizes="25vw" className="flavor-img" />
              </div>
              <div className="flavor-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-left">
          <div className='LOGOS'>
            <div>

            <Image src="/IMG/logo-inga.png" alt="Logo Ingá" width={160} height={70} />

            </div>

          <div className=' logo-cultura'> 
            <Image id='logo-cultura-1' src="/IMG/logoCultura.png" alt="Logo Cultura" width={160} height={70}/>

          </div>


          </div>
            <p>© 2026 Prefeitura Municipal de Ingá, PB</p>
          </div>
          <div className="footer-right">
            <div className="footer-links">
              <a href="#">Fale Conosco</a>
              <a href="#">Privacidade</a>
              <a href="#">Acessibilidade</a>
            </div>
            <p className="footer-credit">© 2026 Renan Silva. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}