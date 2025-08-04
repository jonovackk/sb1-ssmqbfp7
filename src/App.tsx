import React, { useState } from 'react';
import { 
  MapPin, 
  Users, 
  Briefcase, 
  GraduationCap, 
  Heart, 
  TrendingUp, 
  Home,
  ChevronRight,
  Star,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  ArrowRight,
  Globe,
  Shield,
  Award,
  FileText,
  Building,
  Plane,
  UserCheck
} from 'lucide-react';

function App() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Visto de Trabalho",
      description: "Assessoria completa para obtenção de autorização de trabalho em Luxemburgo",
      details: "Análise de perfil profissional, busca de oportunidades, preparação de documentação e acompanhamento completo do processo junto às autoridades luxemburguesas."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Reagrupamento Familiar",
      description: "Reunificação familiar para cônjuges, filhos e dependentes",
      details: "Documentação completa, tradução juramentada, apostilamento e acompanhamento de todo o processo de reagrupamento familiar."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Cidadania Europeia",
      description: "Reconhecimento de cidadania através de ascendência ou naturalização",
      details: "Pesquisa genealógica aprofundada, obtenção de documentos históricos e processo completo de reconhecimento de cidadania europeia."
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: "Visto de Investimento",
      description: "Para empreendedores e investidores interessados em Luxemburgo",
      details: "Consultoria especializada para abertura de empresas, análise de investimentos e toda documentação necessária para o visto de investidor."
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Visto de Estudos",
      description: "Assessoria completa para estudantes em instituições luxemburguesas",
      details: "Processo de candidatura em universidades, documentação acadêmica, tradução e suporte completo durante todo o período de estudos."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Proteção Internacional",
      description: "Assessoria para casos de refúgio e proteção internacional",
      details: "Suporte especializado para processos de refúgio, proteção subsidiária e outras formas de proteção internacional em Luxemburgo."
    },
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Visto de Turismo",
      description: "Orientação para vistos de turismo e visitas temporárias",
      details: "Documentação necessária, roteiros de viagem e suporte para aprovação de vistos de turismo para Luxemburgo e Europa."
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Autorização de Residência",
      description: "Processos de autorização de residência temporária e permanente",
      details: "Acompanhamento completo para obtenção de autorizações de residência, renovações e mudanças de status migratório."
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Consulta Inicial",
      description: "Avaliação gratuita do seu perfil e definição da melhor estratégia migratória"
    },
    {
      number: "02", 
      title: "Documentação",
      description: "Preparação, tradução e apostilamento de toda documentação necessária"
    },
    {
      number: "03",
      title: "Submissão",
      description: "Protocolo do pedido junto às autoridades competentes de Luxemburgo"
    },
    {
      number: "04",
      title: "Acompanhamento",
      description: "Monitoramento completo do processo até a aprovação final e chegada ao país"
    }
  ];

  const whyChooseUs = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Experiência Especializada",
      description: "Conhecimento profundo da legislação e processos luxemburgueses"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Equipe Qualificada",
      description: "Profissionais especializados e atualizados com as mudanças legais"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Processo Seguro",
      description: "Metodologia comprovada com foco na aprovação dos processos"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Suporte Completo",
      description: "Acompanhamento contínuo durante todo o processo migratório"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-red-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
                LuxBridge
              </span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">Serviços</a>
              <a href="#process" className="text-gray-700 hover:text-blue-600 transition-colors">Processo</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">Sobre</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contato</a>
            </nav>
            <button className="bg-gradient-to-r from-blue-600 to-red-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300">
              Consulta Gratuita
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-white/80 backdrop-blur-sm border border-blue-200 px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                <span className="text-sm text-blue-700">Especialistas em Imigração Brasil-Luxemburgo</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Sua ponte entre o 
                <span className="bg-gradient-to-r from-green-600 to-yellow-500 bg-clip-text text-transparent"> Brasil </span>
                e 
                <span className="bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent"> Luxemburgo</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                A LuxBridge é sua parceira especializada em processos migratórios para Luxemburgo. 
                Oferecemos assessoria completa e personalizada para realizar seu sonho europeu com segurança e eficiência.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-gradient-to-r from-blue-600 to-red-600 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center group">
                  Iniciar Processo
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl hover:border-blue-500 hover:text-blue-600 transition-all duration-300">
                  Conhecer Serviços
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">100%</div>
                  <div className="text-sm text-gray-600">Dedicação</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-1">8+</div>
                  <div className="text-sm text-gray-600">Tipos de Visto</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-1">24/7</div>
                  <div className="text-sm text-gray-600">Suporte</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold">🇧🇷</div>
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold">🇱🇺</div>
                  </div>
                  <div className="ml-4">
                    <p className="font-semibold text-gray-900">Sua Jornada</p>
                    <p className="text-sm text-gray-600">Brasil → Luxemburgo</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-blue-500 mr-3" />
                    <span className="text-gray-700">Avaliação gratuita do perfil</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-blue-500 mr-3" />
                    <span className="text-gray-700">Documentação completa</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-blue-500 mr-3" />
                    <span className="text-gray-700">Acompanhamento especializado</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-blue-500 mr-3" />
                    <span className="text-gray-700">Suporte pós-chegada</span>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-blue-400 to-red-400 rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-green-400 to-yellow-400 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Por que escolher a LuxBridge */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Por que escolher a <span className="text-blue-600">LuxBridge</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos especialistas em conectar brasileiros ao mercado luxemburguês com segurança e eficiência.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-red-500 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nossos <span className="text-blue-600">Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos soluções completas para cada tipo de processo migratório, com expertise especializada em cada área.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setActiveService(index)}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-red-500 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                <p className="text-xs text-gray-500 mb-4">{service.details}</p>
                
                <div className="flex items-center text-blue-600 group-hover:translate-x-2 transition-transform duration-300">
                  <span className="font-semibold text-sm">Saiba mais</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processo */}
      <section id="process" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Como <span className="text-blue-600">Trabalhamos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Um processo estruturado e transparente para tornar sua imigração uma experiência tranquila e segura.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-red-500 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-6">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-blue-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre a LuxBridge */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Sobre a <span className="text-blue-600">LuxBridge</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A LuxBridge nasceu da necessidade de oferecer um serviço especializado e confiável 
                para brasileiros que desejam imigrar para Luxemburgo. Nossa equipe conhece profundamente 
                os processos migratórios luxemburgueses e está sempre atualizada com as mudanças na legislação.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Nosso compromisso é tornar sua jornada migratória mais simples, segura e eficiente, 
                oferecendo suporte completo desde a avaliação inicial até sua chegada e estabelecimento em Luxemburgo.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-1">8+</div>
                  <div className="text-sm text-gray-600">Tipos de Serviços</div>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600 mb-1">100%</div>
                  <div className="text-sm text-gray-600">Dedicação</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-red-100 rounded-2xl p-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Nossa Missão</h3>
                  <p className="text-gray-600 mb-4">
                    Conectar brasileiros às oportunidades em Luxemburgo através de um processo 
                    migratório seguro, transparente e eficiente.
                  </p>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Nossos Valores</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                      Transparência em todos os processos
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                      Excelência no atendimento
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                      Compromisso com resultados
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                      Suporte contínuo
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">
                Pronto para começar sua jornada para Luxemburgo?
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                Entre em contato conosco e receba uma avaliação gratuita personalizada para o seu caso.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="w-6 h-6 mr-4 text-blue-200" />
                  <span className="text-blue-100">+55 (11) 99999-9999</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-6 h-6 mr-4 text-blue-200" />
                  <span className="text-blue-100">contato@luxbridge.com</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-6 h-6 mr-4 text-blue-200" />
                  <span className="text-blue-100">Segunda a Sexta: 9h às 18h</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-6 h-6 mr-4 text-blue-200" />
                  <span className="text-blue-100">São Paulo, Brasil</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Avaliação Gratuita</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sobrenome</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Seu sobrenome"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="seu@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Processo</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>Selecione uma opção</option>
                    <option>Visto de Trabalho</option>
                    <option>Reagrupamento Familiar</option>
                    <option>Cidadania Europeia</option>
                    <option>Visto de Investimento</option>
                    <option>Visto de Estudos</option>
                    <option>Proteção Internacional</option>
                    <option>Visto de Turismo</option>
                    <option>Autorização de Residência</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Conte-nos mais sobre seu caso..."
                  ></textarea>
                </div>
                
                <button className="w-full bg-gradient-to-r from-blue-600 to-red-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                  Solicitar Avaliação Gratuita
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-red-600 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">LuxBridge</span>
              </div>
              <p className="text-gray-400">
                Sua ponte especializada entre o Brasil e Luxemburgo.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Visto de Trabalho</li>
                <li>Reagrupamento Familiar</li>
                <li>Cidadania Europeia</li>
                <li>Visto de Investimento</li>
                <li>Visto de Estudos</li>
                <li>Proteção Internacional</li>
                <li>Visto de Turismo</li>
                <li>Autorização de Residência</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Sobre a LuxBridge</li>
                <li>Nossa Equipe</li>
                <li>Processo</li>
                <li>Blog</li>
                <li>Política de Privacidade</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>+55 (11) 99999-9999</li>
                <li>contato@luxbridge.com</li>
                <li>São Paulo, Brasil</li>
                <li>Atendimento: Seg-Sex 9h-18h</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 LuxBridge. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;