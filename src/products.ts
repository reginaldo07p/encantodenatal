export type CategoryId = 'all' | 'trees' | 'wreaths' | 'ornaments' | 'lights' | 'frames' | 'gifts'
export type Product = {
  id: string
  name: string
  category: Exclude<CategoryId, 'all'>
  categoryName: string
  description: string
  price: number
  image: string | null
  tone: string
}

export const products: Product[] = [
  { id: 'arvore-verde', name: 'Árvore de Natal Verde', category: 'trees', categoryName: 'Árvores', description: 'Clássica e cheia de presença para reunir a família.', price: 127.45, image: '/products/arvore-verde-real.webp', tone: 'pine' },
  { id: 'arvore-nevada', name: 'Árvore Nevada', category: 'trees', categoryName: 'Árvores', description: 'Ramos nevados para uma decoração de inverno encantadora.', price: 142.45, image: '/products/arvore-nevada-real.webp', tone: 'snow' },
  { id: 'mini-arvore', name: 'Mini Árvore de Mesa', category: 'trees', categoryName: 'Árvores', description: 'Um toque natalino para mesas, aparadores e escritórios.', price: 23.95, image: '/products/mini-arvore-licensed-opt.webp', tone: 'pine' },
  { id: 'guirlanda-pinhas', name: 'Guirlanda com Pinhas', category: 'wreaths', categoryName: 'Guirlandas', description: 'Folhagens, pinhas e um laço em clima de festa.', price: 37.45, image: '/products/guirlanda-pinhas-real.webp', tone: 'cranberry' },
  { id: 'guirlanda-frutas', name: 'Guirlanda de Frutas Vermelhas', category: 'wreaths', categoryName: 'Guirlandas', description: 'Um clássico colorido para dar boas-vindas ao Natal.', price: 32.45, image: '/products/guirlanda-frutas-real.webp', tone: 'cranberry' },
  { id: 'guirlanda-eucalipto', name: 'Guirlanda de Eucalipto', category: 'wreaths', categoryName: 'Guirlandas', description: 'Verde delicado com acabamento elegante e natural.', price: 42.45, image: '/products/guirlanda-eucalipto-real.webp', tone: 'pine' },
  { id: 'guirlanda-lacos', name: 'Guirlanda de Laços', category: 'wreaths', categoryName: 'Guirlandas', description: 'Laços festivos em uma composição cheia de charme.', price: 34.95, image: '/products/guirlanda-lacos-licensed-opt.webp', tone: 'cranberry' },
  { id: 'bolas-douradas', name: 'Bolas Douradas — Conjunto', category: 'ornaments', categoryName: 'Enfeites', description: 'Acabamentos variados para iluminar a árvore.', price: 9.95, image: '/products/bolas-douradas-licensed-opt.webp', tone: 'gold' },
  { id: 'bolas-vermelhas', name: 'Bolas Vermelhas — Conjunto', category: 'ornaments', categoryName: 'Enfeites', description: 'Tons de vermelho para uma decoração tradicional.', price: 9.95, image: '/products/bolas-vermelhas-licensed-opt.webp', tone: 'cranberry' },
  { id: 'enfeites-xadrez', name: 'Enfeites Xadrez — Conjunto', category: 'ornaments', categoryName: 'Enfeites', description: 'Textura clássica para compor sua árvore natalina.', price: 11.45, image: '/products/enfeites-xadrez-licensed-opt.webp', tone: 'pine' },
  { id: 'sinos-dourados', name: 'Sinos Dourados', category: 'ornaments', categoryName: 'Enfeites', description: 'Detalhes metálicos para pendurar na árvore ou na porta.', price: 13.95, image: '/products/sinos-dourados-licensed-opt.webp', tone: 'gold' },
  { id: 'flocos-neve', name: 'Flocos de Neve Decorativos', category: 'ornaments', categoryName: 'Enfeites', description: 'Formas delicadas para criar uma decoração de inverno.', price: 7.45, image: '/products/flocos-neve-licensed-opt.webp', tone: 'snow' },
  { id: 'estrela-topo', name: 'Estrela para o Topo da Árvore', category: 'ornaments', categoryName: 'Enfeites', description: 'O acabamento especial para a estrela principal da festa.', price: 16.45, image: '/products/estrela-topo-licensed-opt.webp', tone: 'gold' },
  { id: 'biscoito-decor', name: 'Biscoitos Decorativos', category: 'ornaments', categoryName: 'Enfeites', description: 'Enfeites com inspiração nos biscoitos de gengibre.', price: 4.95, image: '/products/biscoito-decor-licensed-opt.webp', tone: 'cranberry' },
  { id: 'boneco-neve-pendente', name: 'Boneco de Neve Pendente', category: 'ornaments', categoryName: 'Enfeites', description: 'Um personagem simpático para enfeitar a árvore.', price: 6.45, image: '/products/boneco-neve-pendente-licensed-opt.webp', tone: 'snow' },
  { id: 'lacos-arvore', name: 'Laços para Árvore', category: 'ornaments', categoryName: 'Enfeites', description: 'Laços decorativos para espalhar cor e textura.', price: 7.45, image: '/products/lacos-arvore-licensed-opt.webp', tone: 'cranberry' },
  { id: 'nozes-pendentes', name: 'Nozes Decorativas', category: 'ornaments', categoryName: 'Enfeites', description: 'Enfeites inspirados nos clássicos detalhes de Natal.', price: 9.95, image: '/products/nozes-pendentes-licensed-opt.webp', tone: 'gold' },
  { id: 'pingentes-vidro', name: 'Pingentes de Vidro Vermelho', category: 'ornaments', categoryName: 'Enfeites', description: 'Peças brilhantes para dar cor à composição da árvore.', price: 13.95, image: '/products/pingentes-vidro-licensed-opt.webp', tone: 'cranberry' },
  { id: 'cordao-luz-amarela', name: 'Cordão de Luz Amarela', category: 'lights', categoryName: 'Luzes', description: 'Iluminação acolhedora para árvore, janela ou aparador.', price: 18.95, image: '/products/cordao-luz-amarela-licensed-opt.webp', tone: 'honey' },
  { id: 'luzes-coloridas', name: 'Cordão de Luzes Coloridas', category: 'lights', categoryName: 'Luzes', description: 'Pontos de cor para um Natal alegre e luminoso.', price: 13.95, image: '/products/luzes-coloridas-licensed-opt.webp', tone: 'honey' },
  { id: 'fio-led-cobre', name: 'Fio Micro LED Cobre', category: 'lights', categoryName: 'Luzes', description: 'Fio delicado para decorar arranjos e pequenos espaços.', price: 9.95, image: '/products/fio-led-cobre-licensed-opt.webp', tone: 'gold' },
  { id: 'vela-led', name: 'Velas LED Decorativas', category: 'lights', categoryName: 'Luzes', description: 'Luz suave para compor a decoração com aconchego.', price: 10.45, image: '/products/vela-led-licensed-opt.webp', tone: 'cream' },
  { id: 'lanterna-natalina', name: 'Lanterna Luminosa', category: 'lights', categoryName: 'Luzes', description: 'Um ponto de luz decorativo para a sala ou varanda.', price: 23.95, image: '/products/lanterna-natalina-licensed-opt.webp', tone: 'cranberry' },
  { id: 'quadro-personalizavel', name: 'Quadro Personalizável de Natal', category: 'frames', categoryName: 'Quadros', description: 'Uma peça pensada para receber nomes e mensagens especiais.', price: 28.95, image: '/products/quadro-personalizavel-licensed-opt.webp', tone: 'cream' },
  { id: 'quadro-floresta', name: 'Quadro Floresta de Inverno', category: 'frames', categoryName: 'Quadros', description: 'Paisagem natalina emoldurada para decorar sua casa.', price: 23.95, image: '/products/quadro-floresta-licensed-opt.webp', tone: 'pine' },
  { id: 'porta-retrato-dourado', name: 'Porta-Retrato Dourado', category: 'frames', categoryName: 'Quadros', description: 'Uma moldura festiva para guardar uma lembrança querida.', price: 18.95, image: '/products/porta-retrato-dourado-licensed-opt.webp', tone: 'gold' },
  { id: 'placa-porta', name: 'Placa Decorativa para Porta', category: 'frames', categoryName: 'Quadros', description: 'Um detalhe natalino para deixar a entrada mais acolhedora.', price: 13.95, image: '/products/placa-porta-licensed-opt.webp', tone: 'cranberry' },
  { id: 'caixa-presente', name: 'Caixa Presenteável', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Uma apresentação especial para presentear com carinho.', price: 13.95, image: '/products/caixa-presente-licensed-opt.webp', tone: 'cranberry' },
  { id: 'meia-natalina', name: 'Meia Natalina Decorativa', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Um clássico para pendurar e completar a decoração.', price: 11.45, image: '/products/meia-natalina-licensed-opt.webp', tone: 'pine' },
  { id: 'caneca-natalina', name: 'Caneca Natalina', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Uma companhia charmosa para bebidas quentinhas.', price: 13.95, image: '/products/caneca-natalina-licensed-opt.webp', tone: 'cream' },
  { id: 'globo-neve', name: 'Globo de Neve', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Uma cena natalina em miniatura para presentear ou decorar.', price: 32.45, image: '/products/globo-neve-licensed-opt.webp', tone: 'snow' },
  { id: 'quebra-nozes', name: 'Soldadinho Quebra-Nozes', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Figura decorativa inspirada na tradição natalina.', price: 37.45, image: '/products/quebra-nozes-licensed-opt.webp', tone: 'cranberry' },
  { id: 'renas', name: 'Renas Decorativas', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Silhuetas delicadas para aparadores e mesas de festa.', price: 28.95, image: '/products/renas-licensed-opt.webp', tone: 'gold' },
  { id: 'papai-noel', name: 'Figura de Papai Noel', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Um personagem festivo para completar a decoração.', price: 32.45, image: '/products/papai-noel-licensed-opt.webp', tone: 'cranberry' },
  { id: 'presepio', name: 'Presépio Decorativo', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Uma representação delicada da tradição natalina.', price: 47.45, image: '/products/presepio-licensed-opt.webp', tone: 'cream' },
  { id: 'jogo-americano', name: 'Jogo Americano Natalino', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Um toque festivo para montar a mesa da ceia.', price: 13.95, image: '/products/jogo-americano-licensed-opt.webp', tone: 'pine' },
  { id: 'centro-mesa', name: 'Centro de Mesa Natalino', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Um arranjo decorativo para reunir todos à mesa.', price: 28.95, image: '/products/centro-mesa-licensed-opt.webp', tone: 'gold' },
  { id: 'vela-aromatica', name: 'Vela Aromática de Natal', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Uma vela perfumada para criar clima aconchegante.', price: 18.95, image: '/products/vela-aromatica-licensed-opt.webp', tone: 'honey' },
  { id: 'almofada-xadrez', name: 'Almofada Xadrez', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Textura macia e estampa clássica para a sala.', price: 23.95, image: '/products/almofada-xadrez-licensed-opt.webp', tone: 'cranberry' },
  { id: 'calendario-advento', name: 'Calendário do Advento', category: 'gifts', categoryName: 'Presentes & Casa', description: 'Uma contagem regressiva para celebrar cada dia de dezembro.', price: 42.45, image: '/products/calendario-advento-licensed-opt.webp', tone: 'pine' },
]
