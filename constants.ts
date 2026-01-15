
import { Meeting, QualifierItem } from './types';

export const MEETINGS: Meeting[] = [
  { id: 1, title: 'Imersão & Mentalidade Trader', description: 'Onde o agro deixa de ser operacional e passa a ser estratégico.' },
  { id: 2, title: 'Formação de Preço Real', description: 'A base técnica que os grandes bancos usam e que não está nos livros.' },
  { id: 3, title: 'Câmbio e Chicago: A Conexão', description: 'Entendendo as engrenagens globais que movem o preço na porteira.' },
  { id: 4, title: 'Macroeconomia Aplicada', description: 'Como os vetores globais antecipam as janelas de oportunidade.' },
  { id: 5, title: 'Mercado Futuro sem Teoria', description: 'Prática de Long & Short e proteção real de capital.' },
  { id: 6, title: 'Estratégias de Hedge (Nível 1)', description: 'O uso de derivativos para travar o lucro, não para especular.' },
  { id: 7, title: 'Hedge Avançado (Nível 2)', description: 'Estruturas complexas explicadas de forma executiva.' },
  { id: 8, title: 'Timing e Análise Gráfica', description: 'O gráfico como ferramenta de decisão, não como oráculo.' },
  { id: 9, title: 'Política de Hedge e Comitê', description: 'Como estruturar o processo decisório dentro da fazenda.' },
  { id: 10, title: 'Domínio SDT Position', description: 'Execução prática no melhor sistema de gestão de riscos do país.' },
  { id: 11, title: 'KPIs Financeiros do Novo Agro', description: 'O que realmente importa no balanço final da safra.' },
  { id: 12, title: 'Transição de Carreira de Elite', description: 'O plano para faturar R$ 20k/mês com 15 clientes.' },
  { id: 13, title: 'Posicionamento e Venda de Valor', description: 'Como sair da bolha das revendas e vender conhecimento.' },
  { id: 14, title: 'Encerramento e Direcionamento', description: 'Seu plano de voo para os próximos 10 anos no Agro.' }
];

export const FOR_WHOM: QualifierItem[] = [
  { text: 'Bancários que querem parar de vender produtos e passar a vender valor e conhecimento.' },
  { text: 'Agrônomos e Consultores que querem sair da exaustiva bolha de revenda de insumos.' },
  { text: 'Produtores e Herdeiros que buscam elevar a gestão da fazenda ao nível corporativo.' },
  { text: 'Profissionais que buscam liberdade e o pioneirismo na profissão mais valorizada da década.' }
];

export const NOT_FOR: QualifierItem[] = [
  { text: 'Pessoas em busca de "dicas de mercado" ou sinais de compra e venda.' },
  { text: 'Quem acredita que Call e Put aprendidos no YouTube são suficientes para gerir milhões.' },
  { text: 'Perfil especulativo que busca Day Trade ou ganhos sem fundamentação técnica.' },
  { text: 'Curiosos que não estão dispostos a 3 meses de imersão técnica profunda.' }
];
