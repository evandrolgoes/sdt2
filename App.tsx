
import React from 'react';
import { Title, Subtitle, SectionTitle, Paragraph } from './components/Typography';
import { MEETINGS, FOR_WHOM, NOT_FOR } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#173337] selection:bg-[#0d1f21] text-gray-200 overflow-x-hidden font-light">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-[#173337]/95 backdrop-blur-md border-b border-white/5">
        <div className="text-white font-bold tracking-tighter text-xl">TRADERS DO AGRO</div>
        <div className="hidden md:flex gap-12 text-xs uppercase tracking-widest text-gray-400 font-medium">
          <a href="#oportunidade" className="hover:text-white transition-colors">A Oportunidade</a>
          <a href="#metodo" className="hover:text-white transition-colors">O Método</a>
          <a href="#tecnologia" className="hover:text-white transition-colors">Tecnologia</a>
          <a href="#mentor" className="hover:text-white transition-colors">O Mentor</a>
        </div>
        <a 
          href="#inscricao" 
          className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2 text-[10px] uppercase tracking-widest text-white transition-all"
        >
          Aplicar para Mentoria
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=2000" 
            alt="Agro Strategy" 
            className="w-full h-full object-cover opacity-15 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#173337] via-[#173337]/70 to-transparent"></div>
        </div>
        
        <div className="relative z-10 px-8 max-w-7xl mx-auto w-full">
          <div className="max-w-4xl">
            <SectionTitle>Assunto Inédito no Brasil</SectionTitle>
            <Title className="mb-8 !leading-[1.1]">
              A Profissão Mais Valorizada do Agro <br /> 
              <span className="text-green-500 italic">nos Próximos 10 Anos.</span>
            </Title>
            <Paragraph className="max-w-2xl mb-12 text-xl text-gray-300">
              Não é um curso. É uma formação de carreira para quem quer viver do Agro com liberdade, propósito e autoridade. Aprenda a gerar margem real onde os outros só veem risco.
            </Paragraph>
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <button className="w-full sm:w-auto bg-white text-[#173337] px-10 py-5 text-sm uppercase tracking-[0.2em] font-bold hover:bg-green-600 hover:text-white transition-all shadow-2xl">
                Quero Me Tornar um Trader do Agro
              </button>
              <div className="text-gray-500 text-[10px] uppercase tracking-widest leading-relaxed max-w-[200px]">
                Inscrições abertas para a nova geração de estrategistas.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Opportunity Section */}
      <section id="oportunidade" className="py-32 px-8 bg-[#1a3a3e]/40">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-green-500/5 blur-3xl rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1533158307587-828f0a7a5862?auto=format&fit=crop&q=80&w=1200" 
              alt="Farm Data" 
              className="relative z-10 w-full rounded-sm opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-full text-center">
               <span className="text-white text-xs uppercase tracking-[0.8em] font-bold bg-[#173337]/80 px-8 py-4 backdrop-blur-sm border border-white/10">O Novo Agro</span>
            </div>
          </div>
          <div>
            <SectionTitle>A Transição</SectionTitle>
            <Subtitle className="mb-8 text-white !text-4xl">Sua Carreira com <br /> Liberdade e Propósito.</Subtitle>
            <Paragraph className="mb-8">
              O mercado agrícola mudou. Os grandes bancos (Itaú BBA, Rabobank, Cargill) já viraram suas chaves para o Trading do Agro. O produtor hoje busca um estrategista, não um vendedor de insumos.
            </Paragraph>
            <div className="space-y-6">
              {[
                "Atue com até 15 clientes na carteira e fature R$ 20 mil/mês.",
                "Saia da bolha das revendas e consultorias operacionais.",
                "Seja remunerado por CONHECIMENTO e VALOR, não por produto.",
                "Trabalhe de onde quiser, com domínio total da sua agenda."
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4 text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium tracking-tight">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SDT Position Section */}
      <section id="tecnologia" className="py-32 px-8 bg-[#0d1f21]">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <SectionTitle>Tecnologia Proprietária</SectionTitle>
          <Title className="mb-8">SDT Position</Title>
          <Subtitle className="max-w-3xl mx-auto !text-xl text-gray-400">
            O melhor sistema de gerenciamento de riscos do Brasil. Algo nunca visto no mercado aberto, agora nas suas mãos.
          </Subtitle>
        </div>
        <div className="max-w-5xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-blue-500/20 blur opacity-75"></div>
          <div className="relative bg-[#173337] border border-white/10 p-1">
             <img 
               src="https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=1600" 
               alt="Dashboard SDT Position" 
               className="w-full h-full object-cover opacity-40 grayscale group-hover:opacity-60 transition-all duration-700"
             />
             <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                <div className="grid md:grid-cols-3 gap-8 w-full max-w-4xl">
                   {[
                     { label: "Estratégias Claras", detail: "Visualize o Hedge de forma gráfica e intuitiva." },
                     { label: "Gestão Avançada", desc: "Acompanhe políticas de risco em tempo real." },
                     { label: "Poder de Decisão", detail: "Conecte o físico ao mercado financeiro sem erro." }
                   ].map((item, i) => (
                     <div key={i} className="bg-[#173337]/80 backdrop-blur-md p-6 border border-white/5 text-left">
                        <div className="text-green-500 text-xs font-bold mb-2 uppercase tracking-widest">{item.label}</div>
                        <div className="text-white text-sm font-light leading-relaxed">{item.detail || item.desc}</div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Mentoria vs Curso Section */}
      <section id="metodo" className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24 items-start">
            <div>
              <SectionTitle>O Diferencial Técnico</SectionTitle>
              <Subtitle className="mb-8 text-white">Por que esta é uma <br /> Mentoria de Alto Rigor?</Subtitle>
              <Paragraph className="mb-8">
                YouTube te ensina o que é Call e Put. Qualquer vídeo gratuito mostra o básico. Na minha Mentoria, eu te ensino a <strong>decisão</strong>. 
                São 10 anos de experiência em bancos e tradings condensados em um método único que eu mesmo criei.
              </Paragraph>
              <div className="p-8 bg-white/5 border-l-4 border-green-600">
                <p className="text-white font-medium italic">
                  "O produtor rural procura esse profissional e não encontra. Eu estou formando a nova elite que vai dominar o Agro nos próximos 10 anos."
                </p>
                <span className="block mt-4 text-xs text-gray-500 uppercase tracking-widest">— Evandro Góes</span>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "Método Único", desc: "Desenvolvido a partir de 10 anos operando bilhões em tradings." },
                { title: "Margem Real (+5%)", desc: "O foco não é 'prever mercado', é aumentar a margem real do produtor." },
                { title: "Prática no Físico", desc: "Conectamos derivativos à soja e milho no caminhão, no fluxo de caixa." },
                { title: "Posicionamento Comercial", desc: "Te ensino a vender seu trabalho e ser desejado pelos grandes players." }
              ].map((item, i) => (
                <div key={i} className="p-6 border border-white/5 bg-white/5 hover:bg-white/10 transition-all">
                  <h4 className="text-white font-bold mb-2 tracking-tight uppercase text-sm">{item.title}</h4>
                  <p className="text-gray-500 text-xs font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Grid */}
      <section className="py-32 px-8 bg-[#1a3a3e]/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <SectionTitle>Os 3 Meses de Transformação</SectionTitle>
            <Title>A Grade Curricular</Title>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MEETINGS.map((meeting) => (
              <div key={meeting.id} className="p-8 border border-white/5 bg-white/5 hover:border-green-800 transition-all">
                <div className="text-[10px] text-green-500 mb-4 font-bold tracking-[0.2em] uppercase">Módulo {meeting.id}</div>
                <h5 className="text-white text-base font-bold mb-3 tracking-tight">{meeting.title}</h5>
                <p className="text-gray-500 text-[11px] font-light leading-relaxed">{meeting.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="inscricao" className="relative py-48 px-8 text-center bg-gradient-to-b from-[#173337] to-[#0d1f21]">
        <div className="max-w-4xl mx-auto relative z-10">
          <SectionTitle>Seleção de Alunos</SectionTitle>
          <Title className="mb-12">Você está pronto para o Novo Agro?</Title>
          <Paragraph className="mb-16 max-w-2xl mx-auto">
            Não ensinamos apenas ferramentas. Entregamos uma nova profissão. 
            Se você busca liberdade, autoridade técnica e ser um dos pioneiros nesse segmento no Brasil, sua jornada começa aqui.
          </Paragraph>
          <button className="bg-white text-[#173337] px-16 py-6 text-base uppercase tracking-[0.4em] font-bold hover:bg-green-600 hover:text-white transition-all duration-500 shadow-2xl">
            Candidatar-se à Mentoria
          </button>
          <div className="mt-12 flex justify-center gap-12 text-[10px] uppercase tracking-widest text-gray-600">
            <span>Método Único</span>
            <span>Tecnologia SDT Position</span>
            <span>Acesso Vitalício</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 bg-[#0d1f21] border-t border-white/5 text-gray-600 text-[10px] uppercase tracking-widest">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <span className="text-white font-bold tracking-tighter text-lg">TRADERS DO AGRO</span>
            <span className="h-4 w-px bg-white/10"></span>
            <span>Soberania Financeira no Campo</span>
          </div>
          <div className="flex gap-12 font-medium">
            <a href="#" className="hover:text-white transition-colors">Evandro Góes</a>
            <a href="#" className="hover:text-white transition-colors">SDT Position</a>
            <a href="#" className="hover:text-white transition-colors">Suporte</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
