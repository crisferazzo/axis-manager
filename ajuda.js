/* Ajuda do Axis Manager: o (i), o "Informações" do botão direito, o modo "O que é isto?" e a Área de Autosuporte.
   Os textos ficam no começo, uma linha para cada coisa: nomes separados por ; | explicação | exemplo.
   Regra dos textos: frase curta, palavra do dia a dia e só o que o sistema faz de verdade.
   A tela chama esta função uma vez e apaga: nada do sistema fica exposto na página. */
window.AXIS_AJUDA=x=>{'use strict';
// ---------- campos, colunas e números ----------
const TERMOS=String.raw`cliente|A pessoa ou empresa que está comprando.|"Consumidor final" é quem compra e paga na hora, sem cadastro.
vendedor;vendedor padrao;funcionario vendedor|Quem da loja está atendendo. A venda conta para essa pessoa.
condicao;condicao padrao|Em quantas vezes o cliente vai pagar, e quando.|"30/60 dias" são 2 parcelas: uma daqui a 1 mês e a outra daqui a 2 meses.
operacao;operacoes|Diz que tipo de saída é esta. No dia a dia, deixe sempre em "Venda".
desconto geral %;desconto geral;desconto %;desconto|Quanto tirar do preço, de cada 100 reais.|Desconto 5 em uma compra de R$ 100,00: o cliente paga R$ 95,00.
so com atraso|Marque para ver só quem está devendo com a data já vencida.
quanto o cliente pagou|Digite o dinheiro que o cliente entregou agora. Pode ser menos que a dívida.|Ele deve R$ 150,00 e trouxe R$ 50,00? Digite 50. O resto continua na conta dele.
dinheiro|Pagamento em notas e moedas. Entra na gaveta do caixa.
pix|Pagamento feito pelo celular. Confira se o dinheiro caiu antes de entregar a mercadoria.
cartao de debito|O dinheiro sai na hora da conta do cliente.
cartao de credito|O cliente paga depois, na fatura do cartão. A loja recebe da maquininha.
cheque|Folha de cheque assinada pelo cliente. Guarde e anote a data para depositar.
crediario|Venda fiada: o cliente leva agora e paga depois, nas datas combinadas.|É a antiga caderneta, só que o sistema faz a conta e avisa quem atrasou.
boleto|Papel com código de barras que o cliente paga no banco ou no celular.
desconto % ate|Desconto para quem está pagando a dívida. O número mostra até quanto você pode dar.
dispensar juros|Marque para não cobrar os juros do atraso desta vez.|Deve R$ 100,00 mais R$ 2,00 de juros: marcando, ele paga só os R$ 100,00.
produto;produtos;procurar produto|A mercadoria. Dá para achar pelo nome, pelo código ou passando o leitor.
tipo de movimento|O motivo de a mercadoria ter entrado ou saído: venda, compra, perda, contagem.
o que contar|Escolha uma parte da loja para contar. Não precisa contar tudo no mesmo dia.
so ativos;so ativas|Mostra só o que ainda está em uso. Desmarque para ver também os antigos.
todas as colunas|Mostra todas as informações na tabela, até as menos usadas.
codigo;codigo interno;#|O número que o sistema dá para cada cadastro. É como a chapa de um carro: não existem dois iguais.
pessoa|Escolha "Física" para gente, com CPF. Escolha "Jurídica" para empresa, com CNPJ.
cnpj/cpf;cpf/cnpj;doc;cnpj|O número do documento. CPF é de pessoa. CNPJ é de empresa.
ie;rg/ie;i estadual;inscricao estadual|O número da empresa no governo do estado. Pessoa comum não tem: deixe em branco.
nome;nome/obs;nome da conta|Escreva o nome completo, do jeito que você vai procurar depois.
fundacao ou nascimento;data nascimento|Dia em que a pessoa nasceu, ou em que a empresa abriu.
ultima alteracao|O último dia em que alguém mudou este cadastro. O sistema preenche sozinho.
isento de ie|Marque se o cliente não tem Inscrição Estadual. Quase toda pessoa comum é assim.
ativo;ativa|Ligado, o cadastro aparece para usar. Desligado, ele fica guardado, mas some das listas.|É como tirar um produto da prateleira sem jogar fora.
cep|O número do endereço nos Correios, com 8 algarismos.
rua/logradouro;endereco|O nome da rua, avenida ou estrada.
numero|O número da casa ou do prédio. Se não tiver, escreva "S/N".
complemento|Ajuda a achar o lugar.|"Casa dos fundos", "apto 12", "ao lado do mercado".
bairro|O bairro onde a pessoa mora ou a empresa fica.
cidade|A cidade do endereço.
estado;uf|As duas letras do estado.|SP é São Paulo. PR é Paraná.
pais|O país do endereço. Quase sempre é Brasil.
inscricao produtor|Número de quem é produtor rural. Se não for o caso, deixe em branco.
lat;lon|Números do mapa que mostram o ponto exato do endereço. Pode deixar em branco.
telefone;celular;telefones|Número para falar com a pessoa. Escreva com o DDD.
email;email da loja|Endereço de email, para mandar nota ou boleto. Pode deixar em branco.
observacao;observacoes;obs;observacao opcional;ob|Espaço livre para um recado. Só a equipe lê.|"Entregar depois das 14 h."
data|O dia em que aconteceu.
cobranca|Marque se este telefone ou contato serve para cobrar uma conta atrasada.
alerta|Um aviso que aparece na tela quando alguém usa este cadastro.|"Só vender à vista."
spc/outros|Anote aqui se o cliente tem o nome sujo na praça.
nivel;classe|Uma nota para o cliente, para saber quem compra mais.|A compra todo mês. B compra às vezes. C comprou uma vez.
funcionario;operador;responsavel;quem;por;usuario|A pessoa da loja que fez ou que vai fazer isto.
tipo;tp;tipo produto|Diz de que grupo é este item. Escolha na lista o que mais combina.
grupo;grupo cliente|Junta clientes parecidos.|Um grupo só de pedreiros, outro só de construtoras.
desconto maximo a vista %;desconto a vista %|O maior desconto que pode ser dado quando o cliente paga na hora.
desconto maximo a prazo %;desconto a prazo %|O maior desconto que pode ser dado quando o cliente vai pagar depois.
desconto maximo %|O maior desconto que esta pessoa pode dar sem pedir para alguém aprovar.
transportadora|A empresa ou pessoa que leva a mercadoria.
mod frete|Quem paga o frete: a loja ou o cliente.
frete|O valor pago para levar ou trazer a mercadoria.
emitir ao fechar pre venda|O papel que sai sozinho quando a venda termina.
limite de credito;limite|Até quanto este cliente pode comprar fiado. Passou disso, a venda precisa de liberação.|Limite R$ 500,00 e já deve R$ 450,00: só pode levar mais R$ 50,00 fiado.
quantas vezes a media do mes|O sistema soma o que o cliente comprou a prazo, divide pelos meses em que comprou e multiplica por este número.|Média de R$ 200,00 com 1,5 vez: limite de R$ 300,00.
maior limite automatico r$|Ninguém passa deste valor pela conta automática. Para dar mais, um admin ajusta o cliente à mão.
dias de atraso aceitos|Com mais dias de atraso que isso, a venda a prazo pede liberação.
pode comprar a prazo ate r$|Quanto o cliente pode comprar a prazo durante a liberação, somando todas as compras.
por quantos dias|Depois destes dias a liberação acaba sozinha.
senha nova;repita a senha nova|Só você deve saber. Precisa de 8 caracteres ou mais, com letra maiúscula, letra minúscula, número e um caractere especial, como ! ou @.|Junte uma palavra que só você lembra, um número e um sinal.
limite de atraso dias;dias de atraso permitidos|Quantos dias de atraso a loja aceita antes de travar novas vendas fiadas.
dia pref de vencimento|O dia do mês em que o cliente prefere pagar.|Se ele recebe no dia 5, escolha um dia logo depois.
% de juros diferenciados|Use só se este cliente paga juros diferentes dos outros.
limite credito condicional|Até quanto em mercadoria ele pode levar para experimentar em casa.
max pecas condi|Quantas peças ele pode levar para experimentar de cada vez.
renda/faturamento|Quanto a pessoa ganha, ou a empresa vende, por mês.
plano contabil;conta contabil analitica;plano de conta contabil|Número que o contador usa. Pergunte a ele ou deixe em branco.
residente a anos|Há quantos anos a pessoa mora nesse endereço.
meses|Quantos meses, além dos anos.
residencia ou sede propria|Marque se a casa ou o prédio é da própria pessoa, e não alugado.
parcelas|Em quantas vezes o valor será dividido.
valor da compra|Digite um valor para ver como ficam as parcelas. É só uma conta de teste.
razao social/fantasia|O nome da empresa. Razão Social é o nome no papel. Fantasia é o nome da placa.
suframa|Só para empresas da Zona Franca de Manaus. Nos outros casos, deixe em branco.
cnae|Código do governo que diz o que a empresa faz. O contador sabe.
i municipal|Número da empresa na prefeitura.
regime;enquadramento|O jeito como a empresa paga imposto. O contador diz qual é.
i icms sub;ie substituto|Número usado por quem recolhe imposto para outro estado. Só com orientação do contador.
icms|Imposto do estado cobrado na venda de mercadoria.
consumidor final|Marque quando o cliente compra para usar, e não para revender.
funcao/parentesco|O que essa pessoa é do cliente.|Esposa, filho, pedreiro da obra.
plano de conta;plano de contas;plano;plano de conta caixa parcial;plano de conta duplicata|Uma gaveta com nome para cada gasto e cada ganho. Assim dá para saber para onde o dinheiro foi.|Luz e água vão na gaveta "Despesas fixas".
centro de custo;c custo|A parte da loja que gastou ou ganhou.|Depósito, escritório, caminhão.
valor;valor de cada parcela|A quantia em reais.
anexo;anexos|Um arquivo guardado junto do cadastro, como a foto do documento.
descricao;descricao lancamento|Escreva em poucas palavras o que é, para você reconhecer depois.
dt vencimento;vencimento;venc;vence|O último dia para pagar sem atraso.
responsavel financeiro|Marque quem cuida dos pagamentos desse cliente.
c c receita produto|Uso do contador. Pode deixar em branco.
filial|Cada loja da mesma empresa.
cor;descricao da cor|A cor do produto.
integracoes|Ligações com outros programas. Quase nunca precisa mexer.
codigo da anp;valor de partida;% glgni;% glgnn;% glp|Só para quem vende gás ou combustível. Se não é o caso da loja, deixe em branco.
codigo de barras;cod barra;cod barras;barras|Os números embaixo das listrinhas da embalagem. O leitor lê sozinho.
referencia;ref;# ref|O código que o fabricante usa para esta peça. Vem escrito na embalagem.
alterado pv|O dia em que o preço de venda mudou pela última vez.
nome reduzido|Um nome curto, para caber na etiqueta e no cupom.
fabricante|A marca, quem fez o produto.
categoria|O setor do produto. Ajuda a achar e a contar.|Cimento, Hidráulica, Elétrica.
categoria sub;sub categoria|Uma divisão menor dentro da categoria.|Dentro de Hidráulica: Tubos, Conexões, Torneiras.
fornecedor|De quem a loja compra a mercadoria.
localizacao;local|Onde o produto fica guardado.|"Corredor A, prateleira 3."
caracteristica|Um detalhe que diferencia o produto.|Piso polido ou piso antiderrapante.
unidade comercial;unidade;und;un|Como o produto é vendido: por saco, por metro, por peça. A sigla vem com o nome ao lado.|Cimento é "sc - Saco". Areia é "m³ - Metro cúbico". Tijolo pode ser "mil - Milheiro".
unidade tributavel|A unidade que vai na nota fiscal. Quase sempre é a mesma da venda: deixe como está.
fator de conversao;fator;un por sc;unidades por embalagem|Quantas unidades vêm dentro de uma embalagem.|A caixa vem com 50 parafusos e você vende um por um: o fator é 50.
codigo de barras tributavel|Código de barras da unidade que vai na nota. Se só existe um código, deixe em branco.
produto composto ippt|Marque se a própria loja monta este produto com outras peças.
imposto|O tipo de imposto do produto. O contador diz qual escolher.
tipo de item;genero|Separação usada pelo contador nos arquivos do governo.
ncm|Número de 8 algarismos que o governo dá para cada tipo de produto. Vem na nota do fornecedor.|É como o CEP, só que da mercadoria.
cest|Outro número do governo para alguns produtos. Vem na nota do fornecedor ou o contador informa.
nve|Número usado só em produto importado. Quase sempre fica em branco.
custo tabela|O preço da lista do fornecedor, antes do desconto dele.
custo;custo unitario;custo agora;custo simulado|Quanto a loja paga por uma unidade. O cliente não vê.
custo medio|A média do que você pagou nas compras.|Comprou 10 por R$ 30,00 e depois 10 por R$ 40,00: o custo médio é R$ 35,00.
custo m gerencial;c m gerencial;cmg;ult c gerencial;ultimo custo gerencial|O custo com frete e outras despesas já somados.
frete e outras %|Quanto o frete e as outras despesas aumentam o custo, de cada 100 reais.
margem fixa %|Quanto você quer ganhar em cima do custo. O sistema usa para sugerir o preço.|Custo R$ 100,00 e margem 30: o preço sugerido é R$ 130,00.
margem atual;margem;% margem;margem agora;margem media;mg seguranca %|Quanto o preço passa do custo, de cada 100 reais.|Comprou por R$ 100,00 e vende por R$ 130,00: a margem é 30%.
lucro liquido fixo %;lucro liquido atual|O que sobra para a loja depois de tirar custo e despesas.
preco de venda;p venda;preco;preco atual|Quanto o cliente paga por uma unidade.
sugestao;preco sugerido|O preço que o sistema calcula com base no custo e na margem. Você decide se usa.
comissao a vista %;comissao geral a vista %|Quanto o vendedor ganha, de cada 100 reais, quando o cliente paga na hora.
comissao a prazo %;comissao geral a prazo %|Quanto o vendedor ganha, de cada 100 reais, quando o cliente paga depois.
comissao que vale;comissao;comissao %;% comissao;comissao vem de|Quanto o vendedor ganha por vender.|Comissão de 2: em uma venda de R$ 1.000,00 ele ganha R$ 20,00.
estoque;saldo;saldo agora;qtd estoque;estoque disp;fisico|Quanto tem na loja agora.|Se aparecer com um tracinho na frente (-3), saiu mais do que entrou. Vale contar na prateleira.
entregar depois|Marque quando o cliente paga agora e recebe a mercadoria outro dia.|Comprou 50 sacos de cimento, mas a obra só começa segunda.
entrega futura;ent futura/ord entrega|Mercadoria que já foi vendida, mas o cliente ainda não levou.
estoque fisico;estoque f|Tudo o que está dentro da loja, contando o que já foi vendido e ainda não saiu.
reposicao minimo;reposicao;minimo|Quando o saldo fica abaixo desse número, o sistema avisa que é hora de comprar.|É como a luz da gasolina do carro: acende antes de acabar.
qde na embalagem;qde de emb volume|Quantos vêm em cada caixa. Quando preenchido, a venda fecha a caixa inteira.|Piso com 2,28 m² na caixa: quem pede 3 m² leva 2 caixas.
fracionamento;aceita quantidade quebrada|Diz se dá para vender um pedaço.|1,5 kg de prego pode. Meio registro, não.
peso;peso kg;peso bruto|O peso, em quilos. Ajuda a saber se cabe no caminhão. Peso bruto é com a embalagem.
volume m3;volumes|O espaço que ocupa, ou quantos pacotes são.
vida util produto dias|Quantos dias o produto dura antes de vencer.
em orcamento;orcado|Quanto deste produto está em orçamentos que o cliente ainda não fechou.
em nota a conferir;a conferir|Quanto está em nota de fornecedor que ainda não foi lançada.
em condicional|Quanto está com clientes que levaram para experimentar.
em p venda|Quanto está reservado em pedidos de clientes.
em p compra|Quanto já foi pedido ao fornecedor e ainda não chegou.
observacao na venda|Um recado que aparece para o vendedor quando ele escolhe este produto.
definir como principal;principal|Marque o que deve aparecer primeiro.
descritivo da aplicacao do produto|Explique para que o produto serve e onde se usa.|"Para assentar piso em área molhada."
produto com grades|Marque se o mesmo produto tem tamanhos ou cores diferentes.
produto com seriais/lote|Marque se cada peça ou cada remessa tem um número próprio para acompanhar.
produto com validade|Marque se o produto vence.|Cimento, cola e tinta vencem.
nome grade/serie/lote;grade/serie/lote;grade/lote/serie;grade serie ou lote;grade/lote;grade;serial;lote|O número ou o nome que separa um lote do outro, ou um tamanho do outro.
fabricacao|O dia em que o produto foi feito. Vem na embalagem.
validade|O último dia para usar o produto. Vem na embalagem.
dias para vencer|Quantos dias faltam para o produto passar da validade.
vender o produto vinculado a padroes de grade|Marque para escolher tamanho ou cor na hora da venda.
padrao;padrao da grade de produto|Uma lista pronta de tamanhos ou cores, para não digitar tudo de novo.
atributo;atributo produto;tipo atributo;detalhe|Uma informação a mais sobre o produto.|Voltagem: 220 V.
cadastro|O dia em que foi cadastrado.
home page|O endereço do site na internet.
cargo;funcao;funcionario tipo;atribuicao|O trabalho da pessoa na loja.|Vendedor, caixa, gerente.
meta;meta r$;meta mensal;objetivo|Quanto se quer vender no período.|É como a linha de chegada de uma corrida.
dados banco|Banco, agência e conta para pagar esta pessoa.
skype|Contato por chamada na internet. Pode deixar em branco.
libera fechamento pre venda|Marque se esta pessoa pode aprovar vendas que passaram do limite.
gerente financeiro|Marque se esta pessoa cuida do dinheiro da loja.
ocultar valores caixa parcial;ocultar servicos impressao da nota fiscal|Marque para esconder estas informações.
abrir caixa|Permite que esta pessoa comece um turno no caixa.
caixa restrito|A pessoa só vê o próprio caixa.
mes/ano;mes|O mês de que estamos falando.
qtd;qtde;quantidade;quantidade em;qtd acerto;qtd ajuste|Quantos são.|Para vender 10 sacos, a quantidade é 10.
rntrc;antt/rntc;tipo de proprietario;renavam;tara;capacidade kg;capacidade m3;tipo rodado;tipo carroceria;tipo veiculo;conjunto;prop veiculo|Dado do caminhão, que vai na nota de transporte. Está no documento do veículo.
placa|As letras e os números da placa do veículo.
motorista|Quem vai dirigir.
crc|O número de registro do contador.
sigla|Um nome bem curto, de poucas letras.|Saco vira "sc".
praca|A região onde o cliente fica. Ajuda a organizar visitas e entregas.
codigo ibge|O número do governo para cada cidade. O sistema usa na nota fiscal.
motivo;assunto|Escreva por que você está fazendo isto. Fica guardado com o seu nome.|"Saco furou na descarga."
codigo no fornecedor|O número que o fornecedor usa para este produto. Vem na nota dele.
descricao na nota|O nome do produto do jeito que o fornecedor escreve.
codigo no cliente;descricao para o cliente|O código ou nome que o cliente usa para este produto.
preco combinado|Um preço especial só para este cliente. Entra sozinho na venda.
opcao|Uma das escolhas da lista.|P, M, G. Ou branco, cinza, preto.
ordem|A posição na lista: 1 aparece primeiro.
% nacional;% importacao;imposto estadual %;imposto federal %|Quanto de imposto existe no preço, para mostrar na nota. O contador informa.
nome cest|O nome oficial desse grupo de produtos.
a vista/a prazo|À vista é pagar na hora. A prazo é pagar depois.
vencimentos em dias;vencimentos em dias ex 30 60;prazo dias;dias entre as parcelas;intervalo entre as parcelas|Quantos dias depois da compra cada parcela vence.|"30,60" cria duas parcelas: com 30 e com 60 dias.
parcela minima|O menor valor que cada parcela pode ter.
valor min pedido|O menor valor de compra para usar esta forma de pagar.
acrescer %|Quanto aumentar o preço para quem paga deste jeito.
reduzir %;% desconto|Quanto baixar o preço para quem paga deste jeito.
prazo medio|A média de dias até a loja receber tudo.
qtd max parcelas;maximo de parcelas|O maior número de vezes em que dá para dividir.
valor cubagem|Valor cobrado pelo espaço que a carga ocupa.
aceitar somente os tipos de pagamento selecionados|Marque para aceitar só as formas de pagamento escolhidas aqui.
tipo de pagamento;forma;tipo de pagamento padrao a vista;financeiro pagamento;financeiro recebimento|Como foi pago: dinheiro, Pix, cartão, cheque, crediário ou boleto.
% percentual;percentual %|A parte de cada 100.|50 quer dizer metade.
tp dupli;tipo duplicata;tipo de duplicata|O papel que cobra a parcela: duplicata, boleto, cheque ou promissória.
imprime comprovante|Marque para sair um papel com a prova do pagamento.
data fixa;dia fixo|Marque para vencer sempre no mesmo dia do mês.
abrir gaveta|Marque para a gaveta de dinheiro abrir sozinha neste pagamento.
no vias|Quantas cópias imprimir.
lancar;lancar item|O que o sistema deve registrar sozinho.
pessoa fixa|Se for sempre a mesma pessoa ou empresa, escolha aqui.
carne no fechamento;promissoria no fechamento|Marque para imprimir este papel quando a venda termina.
conta corrente;conta;contas correntes|A conta do banco, ou o caixa, de onde o dinheiro sai ou para onde vai.
emite boleto;carteira;nosso numero;emite|Dados do boleto. O banco informa.
credenciadora|A empresa da maquininha de cartão.
tef;pasta do tef|Liga a maquininha de cartão direto ao sistema. Quem instala a maquininha configura.
chave pix;gera pix estatico|A chave para receber Pix: CPF, CNPJ, telefone ou email.
tx adm %;tx adm r$;taxa do cartao|O que a maquininha cobra da loja em cada venda no cartão.|Taxa 3 em uma venda de R$ 100,00: a loja recebe R$ 97,00.
lancamento automatico|Marque para o sistema anotar sozinho, sem ninguém digitar.
patrimonio|Um bem da loja: caminhão, computador, prateleira.
depreciacao ao ano %|Quanto o bem perde de valor por ano.|Um caminhão usado vale menos que um novo.
moeda|O dinheiro usado. No Brasil, o Real.
tipo de meta;vale para|Diz para quem ou para o que a meta vale: loja, vendedor ou produto.
inicio;periodo inicial;final;fim;termina em;periodo final;periodo;mostrar ate|O primeiro e o último dia que valem.
dias a trabalhar;dia;dia da data de vencimento da obrigacao fcp e316|Os dias que contam.
promotor de venda;representante|Quem indica clientes para a loja, sem ser empregado.
tipo de produto|O jeito como o produto é vendido ou usado.
setor|Uma parte da loja.
prioridade|Quanta pressa tem: baixa, normal ou urgente.
fisica/juridica|Física é gente. Jurídica é empresa.
agencia;ag;digito/posto;banco;nome do banco;nome do gerente|Dados da conta. Estão no cartão, no cheque ou no aplicativo do banco.
conta superior;# conta ref|A gaveta maior onde esta fica dentro.|"Luz" fica dentro de "Despesas fixas".
credito/debito|Crédito é dinheiro que entra. Débito é dinheiro que sai.
movimenta banco|Marque se isto muda o saldo da conta no banco.
despesa|Marque se é gasto.
fixa/variavel|Fixa é igual todo mês, como o aluguel. Variável muda, como a luz.
despesa nao operacional;receita nao operacional|Dinheiro que não vem da venda de mercadoria.|Vender o caminhão velho da loja.
cfop;cfop no estado;cfop fora;cfop e csosn|Código que diz ao governo que tipo de venda é esta. O contador escolhe.|5.102 é venda dentro do estado. 6.102 é para fora do estado.
saida/entrada;saida;entrada|Saída é mercadoria ou dinheiro que vai embora. Entrada é o que chega.
mexe no estoque;movimento de caixa;gera duplicatas;neutra;operacao propria|Marque para o sistema fazer isto sozinho quando esta operação for usada.
nfc e;cupom fiscal;venda ao consumidor nfc e|A nota da venda no balcão, aquela com o quadradinho para ler no celular.
tabela de preco|A lista de preços que será usada.
auto calcula volumes produto|Marque para o sistema contar os pacotes sozinho.
condicao padrao a vista;condicao padrao a prazo;cliente padrao|O que já aparece escolhido quando você começa uma venda.
csosn|Código do imposto para lojas do Simples. O contador escolhe.
serie;serie nota;serie nfc e;subserie;modelo fiscal;modelo;no|Número que separa um talão de notas do outro.
tipo emissao nfe;alterar numero nfe proximo;tipo servico;cod trib issqn;issqn %;ja retido na compra st;natureza;indicador;cnpj est;finalidade|Dado da nota fiscal. Só mude com orientação do contador.
codigo do ajuste;codigo da obrigacao;codigo da receita;recolhida em|Dado de imposto. O contador informa.
nota fiscal;nota fiscal nf e;nf e;nota;no nota|O papel oficial da venda ou da compra, com número.
perfil|O conjunto de coisas que a pessoa já entra podendo fazer.|Atendente vende. Financeiro cuida das contas. Admin cuida de tudo.
vale ate;ate quando se for por um tempo|Último dia em que isto vale. Depois volta sozinho ao que era antes. Vazio quer dizer sem data para acabar.
para que|Escreva em poucas palavras. Quem recebe o pedido lê isto antes de decidir.|Cobrir as férias do Caio.
por dia;por dia em mil|Quanto a pessoa pode usar da Axia em um dia. Vira à meia-noite.|50 mil dá para várias perguntas comuns.
por semana;por semana em mil|Quanto a pessoa pode usar da Axia de segunda a domingo. Vale o limite que acabar primeiro.
limite por conta r$|O maior valor de conta que esta pessoa pode pagar sozinha.
teto em reais|O máximo que a loja gasta com a Axia no mês, somando todos. Chegou nele, ela para até o mês virar.
em quem|A pessoa que teve o acesso mudado.
era;ficou|Como estava antes e como ficou depois da mudança.
quem mudou|O admin que fez a mudança.
fora do padrao|O que foi liberado ou impedido só para esta pessoa, diferente do perfil dela.
axia hoje|Quanto a pessoa já usou da Axia hoje e quanto pode usar.
ultima entrada|A última vez que a pessoa entrou no sistema.
aparelho|O computador ou celular por onde a pessoa entrou.
atencao|Mostra o que foge do normal nesta entrada, como estar fora da loja ou ser de madrugada.
usa a axia|Liga ou desliga a Axia para esta pessoa.
gasto no mes|Quanto custou o uso desta pessoa neste mês. É uma estimativa.
desconto acima do perfil;estoque negativo|Marque para deixar esta pessoa aprovar este tipo de pedido.
visita;visitas|Ida até o cliente, para vender ou cobrar.
comprou|Se o cliente comprou alguma coisa, ou quanto comprou.
titulo;mensagem;comunicado|O texto do recado.
prevista;previsao;prev entrega;previsao saida;dt entrega;devolver ate;concluida|A data combinada.
de;para;origem;destino|De onde sai e para onde vai.
lida|Mostra se a pessoa já leu.
empresa|O nome e os dados da loja. Saem nos papéis impressos.
contador|A pessoa ou o escritório que cuida dos impostos da loja.
codigo padrao filial|O número desta loja.
email fechamento de caixa|Quem recebe um email quando o caixa é fechado.
notificacao sonora liberacao limite remoto|Toca um som quando alguém pede uma liberação.
servidor de envio smtp;porta;ssl;servidor de rec pop;porta de recebimento;ssl no recebimento;envio de email direto ao contador|Dados do email da loja. Quem cuida do computador sabe preencher.
certificado padrao;certificado;onde esta o certificado;n token/csc;no token/csc;xml bkp;ambiente;protocol type|Dados para a nota fiscal funcionar. O contador e o técnico ajudam a preencher.
banco de arquivo;pasta;backup pasta secundaria|O lugar do computador onde os arquivos ficam guardados.
custo operacional %|Quanto a loja gasta para funcionar, de cada 100 reais vendidos.
pede senha para excluir item nota fiscal;pede senha para excluir item;pede senha para cancelar|Marque para pedir a senha antes, e evitar que alguém apague sem querer.
processa previa imposto;indicador de atividade;indicador de periodo de apuracao do ipi;perfil da empresa;codigo recolhimento fcp e316;indicador de metodo de apropriacao de creditos;indicador do tipo de contribuicao;indicador do criterio de escrituracao e apuracao|Ajuste de imposto. Só mude com orientação do contador.
paisagem nf e|Imprime a nota com a folha deitada.
comercio b2x|Ajuste para vender pela internet. Se a loja não faz isso, deixe como está.
pedir observacao;pedir modelo de frete;pedir quantidade;pedir preco;confirma produto em promocao|Marque para o sistema perguntar isto em toda venda.
fechamento direto nfc e|Marque para tirar a nota do balcão assim que a venda termina.
trava selecao na pesquisa produto pre venda e orcamento;trava estoque condicional|Marque para não deixar vender o que não tem no estoque.
mostra qtde de produtos em orcamento|Mostra quanto do produto já está em orçamentos.
quantidade automatica|Marque para cada produto entrar com quantidade 1.
preco automatico|Marque para o preço de tabela entrar sozinho.
padrao de captura de produto 5 pesavel;numero de casas para leitura de codigos de balanca;codigo de barras com treze posicoes;le peso se produto for tipo 5 pesavel|Como o sistema lê a etiqueta da balança. O técnico configura.
verifica limite de credito e parcelas atrasadas|Marque para o sistema avisar quando o cliente deve demais ou está atrasado.
agrupar produtos por grade na impressao de itens|Junta os tamanhos e cores do mesmo produto em uma linha só.
juros ao dia %|Quanto a dívida cresce por dia de atraso.|0,14 ao dia: R$ 100,00 atrasados 10 dias viram R$ 101,40.
tolerancia de atraso / protesto dias;tolerancia de atraso|Quantos dias depois do vencimento a loja espera antes de cobrar juros.
bloqueio de juros apos atraso mais tolerancia|Marque para os juros pararem de crescer depois desse tempo.
desconto por antecipacao de pagamento;desconto por antecipacao ao dia %;abatimento por antecipacao de pagamento %;dias antes do vencimento para abatimento;desc antecipado|Desconto para quem paga antes do dia.
limite de atraso para bloqueio na venda dias|Com mais dias de atraso que isso, o cliente não compra fiado sem liberação.
desconto maximo na baixa de duplicatas a receber %|O maior desconto que pode ser dado quando o cliente vem pagar a conta.
multa / mora por atraso de duplicatas %|Valor cobrado uma vez só quando a conta atrasa.
enviar email com o boleto no fechamento|Marque para o boleto ir por email quando a venda termina.
juros recebidos;descontos recebidos;saque em c c;estorno de credito;duplicata a receber av;juros pagos;descontos concedidos;deposito em c c;estorno de debito;duplicata a pagar av;perda;outras saida;outras entrada;transferencia saida;transferencia entrada;devolucao de compra;devolucao de venda;contra partida|Escolha em qual gaveta do plano de contas este tipo de lançamento cai.
venda;venda de origem|O número da venda, ou o valor que foi vendido.
compra|O que foi comprado do fornecedor.
garantia|Tempo em que a loja ou o fabricante troca a peça com defeito.
estatistica automatica no fechamento do caixa;estatistica automatica do funcionario no fechamento do caixa;inventario diario de estoque;baixa validade automaticamente|Marque para o sistema fazer isto sozinho todo dia.
controlar flex do funcionario;zerar flex do funcionario mensalmente|Flex é uma sobra: quando o vendedor vende mais caro, ele ganha folga para dar desconto em outra venda.
tenta localizar codigo com letras nas pesquisas|Marque para achar produtos também por código que tem letras.
tratar produto fabricante x referencia;integracao construdata;usa construdata;api key construdata|Ligação com listas de fabricantes. O técnico configura.
tipo calculo margem;calculo preco de venda por;calcular sobre|A forma de fazer a conta do preço.
custo da transferencia|O custo usado quando a mercadoria vai para outra loja.
lancamento grade automatica nota fiscal entrada|Marque para criar tamanhos e cores sozinho quando a nota chega.
turno|O tempo de trabalho de uma pessoa no caixa, de quando abre até quando fecha.
horario entrada;horario saida;hora|A hora em que aconteceu ou deve acontecer.
balanca;porta com;taxa de transmissao;paridade;pariedade;data bits;bits de parada;conversao;leitor serial;baund rate|Ajuste do aparelho ligado no computador. O técnico configura.
sintegra/sped|A pasta dos arquivos que vão para o contador.
pre venda;orcamento;relatorio;impressora|A impressora usada para este papel.
visualizar|Marque para ver na tela antes de imprimir.
padrao sim|Marque para o "Sim" já vir escolhido na pergunta.
servico;svc rs;svc an|Um serviço do governo usado pela nota fiscal.
solicitante;quem pediu|Quem pediu a mercadoria.
analise;aprovacao;status;situacao;s;andamento|Em que ponto está: esperando, aprovado, pronto ou cancelado.
codigo codigo de barras ou nome;passe o leitor ou digite o codigo;o que o cliente quer digite o nome ou passe o leitor|Escreva um pedaço do nome ou passe o leitor na embalagem. Para mais de um, use o asterisco.|"10*cimento" coloca 10 sacos de uma vez, sem perguntar a quantidade.
dt emissao;emissao|O dia em que o papel foi feito.
dt movimento|O dia em que a mercadoria entrou ou saiu de verdade.
chave nfe|O número comprido, de 44 algarismos, impresso na nota do fornecedor.
movimenta duplicatas a pagar|Marque para criar as duplicatas a pagar desta nota.
nao movimenta estoque|Marque só se a mercadoria não vai entrar no estoque.
nao atualiza custos e preco de venda|Marque para manter o custo e o preço de antes.
bc icms;bc icms sub;icms sub;icms desoneracao;ipi;ii;pis;cofins;% icms do frete;% ipi do frete;% icms do seguro;% ipi do seguro;% icms de outras;% ipi de outras|Imposto que vem escrito na nota do fornecedor. Copie o número igual.
seguro;outras;outros;mo;financeiro|Outros valores que vieram na nota. Se não tiver, deixe zero.
nota de compra|O número da nota do fornecedor.
# transferencia de saida|O número do papel que saiu da outra loja.
data do inventario|O dia em que a mercadoria foi contada.
contado|Quanto você contou de verdade, com a mão.
quem levou;levou|A pessoa que saiu com a mercadoria.
tipo deste item|Escolha o motivo da saída deste produto.
ajustar por percentual em relacao ao valor de venda %|Muda todos os preços juntos.|10 aumenta tudo em 10%. -10 abaixa.
preco da promocao|O preço mais baixo, que vale só nos dias da promoção.
arredondar|Deixa o preço mais redondo.|R$ 12,37 vira R$ 12,40.
preco novo;preco depois|O preço que vai valer daqui para a frente.
pago antecipado|O que o cliente já pagou antes de levar.
condicional|Mercadoria que o cliente leva para experimentar e depois devolve ou compra.
# documento;documento;documento ou descricao;doc|O número do papel: venda, nota ou conta.
endereco da entrega|O lugar para onde a mercadoria vai.
nr conhecimento|O número do papel do transporte.
entrega montada;carga;entregas|A mercadoria separada para sair no caminhão.
km de saida|O número que aparece no painel do caminhão antes de sair.
solucao|O que foi feito: trocou, consertou ou devolveu o dinheiro.
numero inicial;numero final|O primeiro e o último número que não serão usados.
mostrar|O que deve aparecer na lista.
tipo de pessoa|Cliente, fornecedor ou funcionário.
projecao|Marque se ainda é só uma previsão.
dt aceite|O dia em que o cliente aceitou a dívida.
historico|O que aconteceu, em ordem, com a data e o nome de quem fez.
competencia|O mês a que a conta pertence, mesmo se for paga depois.|A luz de janeiro, paga em fevereiro, é de janeiro.
portador;obs portador|Onde o papel está guardado, ou com quem.
emitente;obs destinatario|Quem fez o papel ou assinou o cheque.
comp|Um número que vem impresso na folha de cheque.
depositar em|A conta em que o cheque vai entrar.
quebrar de quantos em quantos dias|Divide o arquivo em pedaços menores. O contador diz quantos dias.
p bruto|O preço de tabela, antes do desconto.
desc %;desc|O desconto só deste produto.
p liquido|O preço de cada um, já com o desconto.
subtotal|A quantidade vezes o preço.|3 sacos de R$ 40,00 dão R$ 120,00.
juros;juros ate hoje;com juros;juros e multa|O que cresceu na dívida por causa do atraso.
sera pago|A parte deste pagamento que vai para esta conta.
fica|O que ainda sobra para pagar depois.
vendas;vendas do turno;vendido;vendido no mes;total bruto|Tudo o que foi vendido, em reais.
recebido;recebido de clientes;recebimento;previsto receber|O dinheiro que os clientes pagaram de contas antigas.
esperado|Quanto deveria ter, somando tudo o que o sistema anotou.
diferenca;diferenca do realizado;com diferenca|O que você contou menos o que deveria ter.|Deveria ter R$ 200,00 e contou R$ 195,00: faltam R$ 5,00.
lancamento;lancamentos;movimento|Cada anotação de entrada ou saída, uma por linha.
entra;entrou;entrou a custo|O que chegou.
sai;saiu;saiu a custo|O que foi embora.
na nota|A quantidade do jeito que o fornecedor escreveu na nota.
dura;dura em dias|Por quantos dias o que tem na loja ainda dá, vendendo como nos últimos dias.
em estoque;valor a custo|Quanto vale a mercadoria guardada, pelo preço que a loja pagou.
valor a preco de venda|Quanto vale a mercadoria guardada, pelo preço que o cliente paga.
ultima compra|O último dia em que este produto chegou do fornecedor.
em aberto;valor em aberto|O que ainda não foi pago.
da;dias de atraso|Quantos dias passaram do dia de pagar.
total|A soma de tudo.
area;ver;criar;alterar;cancelar ou estornar|O que esta pessoa pode fazer em cada parte do sistema.
abatido;abatido da conta|A parte que diminuiu a dívida.
credito a receber|O que o fornecedor ainda deve para a loja.
importado|Mostra se o papel já foi usado na outra loja.
itens;no itens|Quantos produtos diferentes tem.
qtde itens|A soma de todas as peças.|2 sacos e 3 tubos são 5.
orc ref;# pedido de venda|O número do orçamento ou pedido que deu origem a este papel.
falta separar;falta entregar;ainda fora;falta|O que ainda falta.
conferido|O que já foi olhado e está certo.
retornado;voltou|O que o cliente trouxe de volta.
vai nesta entrega|Quanto vai no caminhão desta vez.
quem recebeu|O nome de quem recebeu a entrega.
aprovado|Quem conferiu e disse que está certo.
exportado;baixado|Mostra se já foi mandado para o banco ou já foi pago.
saldo anterior|Quanto tinha antes.
saldo do dia;saldo fechamento;saldo do periodo;saldo previsto|Quanto fica depois de somar as entradas e tirar as saídas.
ainda nao usado|O dinheiro adiantado que ainda pode ser usado.
codigo na balanca|O número que se digita na balança para este produto.
a prazo;vendido a prazo;prazo|Vendido para pagar depois.
mes atual;mes anterior;margem no mes anterior|Compara este mês com o mês passado.
% das vendas;parte das vendas;% da meta|Que pedaço do total é este.|50% é a metade.
lucro|O que sobra da venda depois de tirar o custo da mercadoria.|Comprou por R$ 30,00 e vendeu por R$ 38,00: sobraram R$ 8,00.
valor medio|Quanto vale cada venda, em média.
hereditario de|De qual venda ou cliente isto veio.
compras em 12 meses;comprado|Quanto foi comprado nesse tempo.
vencido;valor vencido|Contas em que o dia de pagar já passou.
pago em;pago|O dia, ou o valor, em que a conta foi paga.
saiu de|De que conta ou caixa o dinheiro saiu.
aberto as;fechado as|A hora em que o turno começou ou terminou.
retiradas e despesas|Dinheiro que saiu da gaveta: retirada, conta paga no caixa.
devolvido a clientes;devolvido ao cliente;devolvido;devolucao|Dinheiro ou mercadoria que voltou.
venda por semana|Quanto deste produto sai em uma semana, em média.
comprar|Quanto o sistema sugere comprar agora.
custo previsto|Quanto vai custar comprar o que foi sugerido.
custo antes;preco antes;antes|Como era antes da mudança.
preco agora;depois|Como ficou depois da mudança.
frete e outros|O frete e as despesas da compra.
o que fez;o que mudou|O que a pessoa mexeu no sistema.
descontos|Tudo o que foi tirado do preço.
gordura;gordura %|O quanto o preço passa do custo. É até onde dá para negociar.
fica para a loja|O que a loja recebe depois de tirar a taxa da maquininha.
percentual medio|A média das porcentagens.
custo do vendido;vendido menos comprado|Compara o que a loja vendeu com o que gastou para comprar.
atendimentos;clientes diferentes;itens por venda;orcamentos em aberto|Números para ver como anda o atendimento.
feito;precisa por dia|Quanto da meta já foi feito, e quanto falta vender por dia para chegar lá.
com nota fiscal;sem nota|Vendas com nota e vendas sem nota.
ajuste|A correção que foi feita.
base;faixa|O valor ou o grupo usado para fazer a conta.
a receber|O que os clientes ainda vão pagar para a loja.
a pagar;previsto pagar;fornecedor ou nome da conta|O que a loja ainda tem que pagar.
credito;creditos;previsao de credito|Dinheiro que entra.
debito;debitos;previsao de debito|Dinheiro que sai.
resultado|O que sobrou depois de pagar tudo.
pedidos de venda|O que os clientes encomendaram.
pedidos de compra|O que a loja encomendou dos fornecedores.
saldo em|Quanto tinha nesse dia.
produto e mudanca|Qual produto mudou, e o que mudou nele.
# produto filial|O número do produto na outra loja.
com compra;aproveitamento|Quantas visitas viraram venda.
idade que faz|Quantos anos a pessoa vai fazer.
limite restante|Quanto o cliente ainda pode comprar fiado.
nao entra na contagem|Este valor não é dinheiro na gaveta. Não precisa contar.
vence hoje|Contas que precisam ser pagas ainda hoje.
proximos 30 dias|O que vence daqui até um mês.
dinheiro nas contas|A soma do que a loja tem no banco e no caixa.
saldo negativo|Produtos em que saiu mais do que entrou. Quase sempre falta lançar uma compra.
abaixo do minimo|Produtos que estão acabando.
parado ha mais de 60 dias|Mercadoria que ninguém compra há mais de 2 meses. É dinheiro parado na prateleira.
em atraso|Contas em que o dia de pagar já passou.
caixa parcial em dinheiro|O dinheiro que está na gaveta agora.
valor em estoque a custo|Quanto dinheiro a loja tem em mercadoria, pelo preço que pagou.
dinheiro na gaveta|Quanto deve ter em notas e moedas na gaveta agora.
total da pre venda;total a pagar;total da nota;total pago|O valor final, já com desconto.
troco inicial;troco inicial na gaveta r$|O dinheiro que já estava na gaveta quando o turno começou, para dar troco.
para onde vai;de onde vem;o que foi pago|Escreva em poucas palavras. Assim, na hora de conferir, ninguém fica na dúvida.|"Levei para o cofre."
primeiro vencimento|O dia da primeira parcela. As outras vêm uma em cada mês.
repetir todo mes|Cria a mesma conta nos próximos meses.|Aluguel: escolha 12 vezes e não precisa digitar de novo.
de onde sai o dinheiro|A conta do banco, ou o caixa, que vai pagar.
senha inicial|A primeira senha da pessoa. Precisa de 8 caracteres ou mais, com letra maiúscula, letra minúscula, número e um caractere especial, como ! ou @.
desconto r$|O desconto em reais, e não em porcentagem.
preco tabela|O preço normal, sem desconto.
medida|Como o produto é vendido: saco, metro, peça.
categoria e localizacao|O setor do produto e o lugar onde ele fica.
nome do produto|O nome completo do produto escolhido.
custo medio depois|Como fica o custo com esta compra.
itens um por linha como codigo do produto quantidade custo unitario|Escreva um produto em cada linha: código, quantidade e quanto custou, separados por ponto e vírgula.|1001; 100; 32,40
frete r$|Quanto custou o frete desta compra.
numero da nota|O número que está no papel do fornecedor.
juros simples|Juros que crescem só sobre o valor da dívida.
vale so nestas condicoes vazio vale em todas|Escolha as formas de pagamento em que a promoção vale. Se não escolher nenhuma, vale para todas.
procurar;pesquisar;filtrar as funcoes|Escreva um pedaço do nome. A lista já vai mostrando o que combina.
pesquisar em|Escolha em qual informação procurar: nome, código, telefone.
comparacao|Escolha como procurar: que tenha esse pedaço, que comece com ele ou que seja igualzinho.
funcionario/vendedor|Quem fez a venda, e em nome de quem ela conta.
maior atraso|O maior número de dias que este cliente já atrasou.
media de atraso|Em média, quantos dias este cliente demora depois do dia de pagar.
vl a faturar|Pedidos deste cliente que ainda não viraram venda.
data inicial|O primeiro dia que você quer ver.
data final|O último dia que você quer ver.
escolher|Marque esta linha para usar os botões da tela com ela. Pode marcar várias.
incluir|Marque para imprimir a etiqueta ou o preço deste produto.
disponivel|Quanto dá para vender agora.
ultimo custo|Quanto a loja pagou na última compra. O cliente não vê.
quantas|Quantas notas ou moedas desse valor você tem na mão.
soma|O valor já multiplicado.|4 notas de R$ 50,00 somam R$ 200,00.
quando|O dia e a hora em que aconteceu.
vai para|Diz se o que voltou fica bom para vender de novo, ou se é defeito.
todos os clientes devem|A soma de tudo o que os clientes ainda não pagaram.
para pagar ate|A soma das contas da loja até esse dia.
item;total de itens|Quantos produtos diferentes estão nesta venda.
senha|A senha é só sua. Não empreste: tudo o que for feito fica no seu nome.
impresso|Mostra se este papel já foi impresso.
escurece as|A hora em que a tela fica escura.
clareia as|A hora em que a tela volta a ficar clara.
mostrar mais|A lista mostra só o começo, para abrir rápido. Toque aqui para ver os próximos.|É como virar a página de um caderno. Para achar logo, digite o nome na busca.
atualizar agora|O sistema ganhou uma versão nova. Toque aqui para usar. Se algo não foi salvo, eu aviso antes.|É como trocar a tabela de preços velha pela nova.
lembrar mais tarde|Esconde o aviso por 15 minutos. Depois ele volta.
origem da conta|Separa as contas pelo que elas são: venda, aluguel de máquinas, devolução ou de fornecedor.|Escolha Aluguel de máquinas para ver só o que falta receber de betoneiras, andaimes e outros alugados.
com data futura|Contas já lançadas com a data do documento depois de hoje. Ficam fora do total Em aberto até a data chegar.|Um financiamento com documento de março só entra no total em março.
%|Quanto, de cada 100 reais. 5 quer dizer R$ 5,00 em uma compra de R$ 100,00.
hoje|O que já foi usado hoje e o limite do dia.
nesta semana|O que já foi usado desde segunda-feira e o limite da semana.
limites|Quanto a pessoa pode usar. Toque para mudar.
o que|O que foi mudado no acesso.
admin master|A pessoa que cuida do sistema. Existe uma só, e ela pode tudo.
admin|Dono ou gerente. Vê a loja inteira e cuida da equipe.
atendente|Quem vende e atende no balcão. Vê só as próprias vendas.
financeiro|Quem cuida das contas a pagar, a receber e do resultado. Não vende.
rh|Quem cuida das pessoas, da escala e dos documentos. Essa parte ainda está sendo construída.
fornecedor ou nome da conta|Para quem a loja vai pagar.|"Companhia de luz", "Aluguel do galpão".
documento ou descricao|O número da nota ou do boleto, ou uma palavra que ajude a lembrar.|"Boleto 123", "Conta de janeiro".
de onde sai o dinheiro|O banco, o cofre ou o caixa que vai pagar. O saldo dele diminui.
pagar so uma parte|Marque quando a loja paga um pedaço agora e o resto depois.|A conta é de R$ 500,00 e hoje só dá para pagar R$ 300,00.
valor pago|Quanto saiu de verdade, já com juros ou desconto.
dia do pagamento|O dia em que o dinheiro saiu.
o resto vence em|A nova data para pagar o que faltou.
numero de parcelas|Em quantas vezes a conta foi dividida. O sistema cria uma conta para cada mês.
boleto ou nota foto ou pdf, se quiser;boleto ou nota (foto ou pdf, se quiser);foto ou pdf|Guarda o papel junto com a conta, para achar depois. Pode ser uma foto do celular.
chave pix|O Pix de quem vai receber. Um admin confere antes de valer.
em nome de quem|O nome que aparece no banco quando você digita a chave ou a conta.
ou banco, agencia e conta|Use quando o fornecedor não tem Pix.
recado para o admin se quiser;recado para o admin (se quiser)|Conte por que a conta precisa ser paga.
por que? quem pediu vai ler;por que? (quem pediu vai ler)|Explique o motivo. A resposta chega para quem pediu.
mudar tambem as proximas desta conta|Marque para a mudança valer também nos meses que ainda vão chegar.
parar de repetir: cancela tambem as proximas|Marque para esta conta parar de se repetir todo mês.
em qual conta|O banco onde o dinheiro caiu.
valor que entrou|Quanto o cliente pagou. Pode ser menos que a dívida.
dia em que entrou|O dia em que o dinheiro caiu no banco.
como|De que jeito o cliente pagou.
dispensar os juros|Marque para o cliente pagar sem os juros do atraso.
mensagem|O texto para mandar ao cliente. Pode mudar antes de copiar.
o que aconteceu|Escolha o que mais combina com o que houve.
para que dia|O dia em que o cliente prometeu pagar. No dia, ele volta para a lista.
quanto se for so uma parte;quanto (se for so uma parte)|Preencha se o cliente prometeu só um pedaço.
do que se trata|Diga de onde vem a dívida.|"Aluguel da betoneira", "Frete combinado".
valor de cada parcela|Quanto o cliente paga em cada vez.
parcelas|Em quantas vezes o cliente vai pagar.
novo vencimento|A nova data combinada.
saldo de hoje|Quanto tem nesta conta agora. Olhe no aplicativo do banco.
saldo no banco|O número que aparece agora no aplicativo do banco.
esta no negativo;a conta esta no negativo|Marque se o banco mostra o saldo com sinal de menos.
o pix recebido no caixa cai nesta conta|Marque no banco que recebe o Pix das vendas. O saldo dele passa a subir sozinho.
encerrar esta conta. o saldo precisa estar zerado|A conta some das listas. O extrato antigo continua guardado.
quantas vezes|Se a conta vem uma vez só, dividida em parcelas ou todo mês.|A internet é todo mês. A geladeira nova foi em 5 parcelas.
sai de|De onde o dinheiro sai.
entra em|Para onde o dinheiro vai.
quem|A pessoa da loja a que isto se refere.
quem e qual periodo|A pessoa e o ano de trabalho que deu direito a estas férias.
primeiro dia|O dia em que as férias começam.
quantos dias|Quantos dias seguidos de descanso. Cada parte tem de 5 a 30.
dias vendidos|Dias que a pessoa trabalha e recebe em dinheiro. No máximo um terço das férias.|De 30 dias, dá para vender 10.
de;ate|O primeiro e o último dia. Se foi um dia só, deixe os dois iguais.
foto ou pdf do atestado|Tire uma foto do papel. Só abre para quem tem essa permissão.
nome completo|O nome igual ao do documento.
cpf|O número do documento da pessoa, com 11 algarismos.
nascimento|O dia em que a pessoa nasceu.
cargo|O que a pessoa faz na loja.|"Vendedora", "Entregador".
setor;setores, separados por virgula|A parte da loja onde a pessoa trabalha.|Balcão, Caixa, Depósito.
vinculo|O tipo de contrato: CLT, estágio, aprendiz, temporário ou sócio.
admissao|O primeiro dia de trabalho, igual ao do contrato.
fim da experiencia|O último dia do contrato de experiência. O sistema avisa antes.|Em geral, 45 ou 90 dias.
avisar em emergencia nome e telefone;avisar em emergencia (nome e telefone)|Para quem ligar se a pessoa passar mal.|"Maria, mãe, 11 90000-0000".
rg|O número do documento de identidade.
pis|O número do trabalhador no governo. Está na carteira de trabalho.
carteira de trabalho|O número da carteira. Na digital, é o próprio CPF.
onde recebe pix ou conta;onde recebe (pix ou conta)|Onde a pessoa recebe o salário.
horas por semana, se for diferente|Preencha só se esta pessoa trabalha menos ou mais horas que a regra da loja.
proximo exame|O dia do próximo exame médico do trabalho.
usuario do axis|O acesso desta pessoa no sistema. Com ele ligado, ela vê a própria escala.
segunda;terca;quarta;quinta;sexta;sabado;domingo|O turno de costume neste dia da semana.
horas por semana|O máximo de horas que uma pessoa trabalha na semana. Confira com o contador.
folgas por semana|Quantos dias de folga cada pessoa tem, no mínimo.
aviso de ferias, em dias antes|Com quantos dias a pessoa precisa ser avisada das férias. A lei pede 30.
entrada|A hora em que o turno começa.
saida|A hora em que o turno termina.
pausa, em minutos|O tempo de almoço ou de descanso. Não conta como hora trabalhada.
nao usar mais este turno|O turno some das escolhas. As escalas antigas não mudam.
o que|Escolha o que lançar na folha desta pessoa.
horas;minutos|O tempo a mais que a pessoa trabalhou.
pagar no dia|Quando o Financeiro deve pagar este adiantamento.
salario por mes|O valor do contrato, sem descontos.
a partir de|O primeiro dia em que o valor novo vale.
total a pagar|O total que o contador calculou, somando a equipe inteira.
ultimo dia de trabalho|Até este dia a pessoa trabalha. Depois dele, o acesso acaba sozinho.
motivo so o rh e os admins leem;motivo (so o rh e os admins leem)|Conte o que houve, em poucas palavras.
para confirmar, escreva|É uma trava contra engano. Escreva o nome igual ao da tela.
comissoes conferido|Marque depois de olhar as comissões na lista de baixo.
faltas e atestados conferido|Marque depois de olhar as faltas e os atestados.
horas extras conferido|Marque depois de olhar as horas a mais.
adiantamentos conferido|Marque depois de olhar os adiantamentos.
descontos e bonus conferido|Marque depois de olhar os descontos e os bônus.
salario|O valor do mês, sem comissão nem descontos.
faltas|Dias que a pessoa faltou sem justificar.
afastado;dias afastado|Dias de atestado, licença ou falta justificada.
ferias;dias de ferias|Dias de férias dentro deste mês.
horas extras|O tempo trabalhado além do turno.
adiantamento|Dinheiro que a pessoa já recebeu antes do dia do pagamento.
bonus|Um valor a mais, combinado com a loja.
escolher|Marque as contas que quer pagar juntas.
fornecedor|Para quem a loja paga.
buscar funcionario|Procure pelo nome, pelo cargo ou pelo setor.
buscar cliente na cobranca|Procure um cliente na lista de atrasados.`;
// ---------- cadastros e documentos: código | explicação | exemplo ----------
const MODS=String.raw`pes|Mostra todas as pessoas cadastradas em um lugar só: clientes, fornecedores e funcionários.|É como a agenda de telefones da loja.
for|Guarda os dados de quem vende mercadoria para a loja.|O depósito de cimento, a fábrica de tintas.
fun|Guarda os dados de quem trabalha na loja: cargo, comissão e o que a pessoa pode aprovar.
pro|Guarda quem indica clientes para a loja, sem ser empregado dela.
tra|Guarda quem leva a mercadoria e os caminhões usados.
con|Guarda os dados do contador, para mandar os arquivos dele.
fil|Guarda os dados de cada loja da empresa.
fti|Lista de cargos, para usar no cadastro de funcionário.|Vendedor, caixa, motorista.
cla|Separa os clientes pelo quanto compram.|A compra todo mês, B compra às vezes, C comprou uma vez.
gru|Junta clientes parecidos, para vender e cobrar melhor.|Pedreiros, construtoras, prefeitura.
pra|Separa os clientes por região, para organizar visitas e entregas.
uf|Lista dos estados do Brasil que a loja usa nos endereços.
cid|Lista das cidades que a loja usa nos endereços.
bai|Lista dos bairros que a loja usa nos endereços.
cat|Separa os produtos por setor.|Cimento, Hidráulica, Elétrica. É como as placas dos corredores da loja.
csu|Uma divisão menor dentro da categoria.|Dentro de Hidráulica: Tubos, Conexões, Torneiras.
fab|Lista das marcas dos produtos.
loc|Lista dos lugares onde a mercadoria fica guardada.|Corredor A, Depósito 1, Pátio.
uni|Lista das formas de vender: saco, metro, peça, milheiro. Cada uma tem uma sigla curta e o nome ao lado.|"sc - Saco", "mil - Milheiro, 1.000 unidades".
gmo|Lista dos defeitos mais comuns, para usar na garantia.|Quebrado, não liga, veio faltando peça.
pxf|Liga o nome que o fornecedor usa ao produto da sua loja. Assim, quando a nota chega, o sistema já reconhece.|O fornecedor escreve "CIM CP2 50" e você chama de "Cimento 50 kg".
pxc|Guarda o preço especial que um cliente tem em um produto.|A construtora sempre paga R$ 35,00 no cimento.
pgr|Listas prontas de tamanhos ou cores, para usar em vários produtos.
gra|Os tamanhos, cores ou lotes de um produto, cada um com seu saldo.
car|Lista de detalhes que diferenciam um produto do outro.|Polido, acetinado, antiderrapante.
ncm|Lista dos números que o governo dá para cada tipo de produto.|É como o CEP, só que da mercadoria.
ces|Outra lista de números do governo, usada em alguns produtos.
atr|Lista de informações a mais que um produto pode ter.|Voltagem, material, tamanho da boca.
cnd|Diz em quantas vezes e em quantos dias o cliente pode pagar.|"30/60 dias": duas parcelas, uma por mês.
tpg|Lista das formas de pagar que a loja aceita: dinheiro, Pix, cartão, crediário.
tdu|Lista dos papéis usados para cobrar: duplicata, boleto, cheque, promissória.
cdc|Separa os gastos por parte da loja.|Quanto gastou o caminhão, quanto gastou o escritório.
pat|Lista dos bens da loja e quanto valem.|Caminhão, computador, empilhadeira.
moe|Lista das moedas usadas. No Brasil, só o Real.
met|Quanto a loja, ou cada vendedor, precisa vender no período.|É como a linha de chegada de uma corrida.
set|Lista das partes da loja.
pri|Diz o que comprar primeiro: baixa, normal ou urgente.
cco|As contas de banco e os caixas onde o dinheiro da loja fica.
plc|As gavetas com nome para cada gasto e cada ganho.|Aluguel, luz, salário, venda de mercadoria.
cfop|Códigos que dizem ao governo que tipo de venda ou compra foi feita. O contador ajuda a escolher.
opr|Diz o que cada tipo de saída faz: se mexe no estoque, na conta do cliente e na nota.
ser|Os talões de nota da loja, cada um com sua contagem.
ori|Diz se o produto é do Brasil ou veio de fora.
imp|Os tipos de imposto dos produtos. O contador diz qual usar.
pcc|A lista de contas que o contador usa.
aju|Ajustes de imposto. Só para lojas fora do Simples. O contador diz se precisa.
obr|Impostos do estado que a loja precisa pagar ou já pagou.
usu|Mostra quem usa o sistema e o que cada um pode fazer.|É como o molho de chaves: cada pessoa abre só as portas que precisa.
vis|Anota as idas até o cliente e se ele comprou.
age|Marca as próximas visitas, com dia e vendedor.
rec|Recados entre as pessoas da loja.
com|Um aviso que aparece para toda a equipe.|É como o papel colado no mural.
cfg|As regras que valem para a loja toda: juros, comissão, como a venda funciona.|É como o quadro de luz: mexa com calma, porque muda a loja inteira.
cfl|Os ajustes só deste computador: impressora, balança e pastas.
sol|Um pedido interno para comprar mercadoria. Alguém pede e outra pessoa aprova.
pco|A lista do que a loja encomendou do fornecedor. O estoque só muda quando a mercadoria chega.
ndg|Serve para dar entrada em uma compra quando você só tem a nota de papel.
dco|Registra a mercadoria que a loja mandou de volta para o fornecedor.
tsa|Registra a mercadoria que saiu desta loja para outra loja da empresa.
ten|Registra a mercadoria que chegou de outra loja da empresa.
inv|Uma contagem anotada em lista. O saldo de cada produto passa a ser o que você contou.
ace|Mostra os saldos que foram corrigidos e o motivo de cada um.
oen|Mercadoria que entrou sem ser compra.|Um brinde do fornecedor.
osa|Mercadoria que saiu sem ser venda.
prd|Registra o que quebrou, foi doado ou foi usado na própria loja.|O saco que rasgou, a tinta usada para pintar a parede.
prm|Coloca um preço mais baixo por alguns dias. Quando o prazo acaba, o preço volta sozinho.
rea|Muda o preço de muitos produtos de uma vez.|Aumentar todos os tubos em 5%.
orc|O preço que você passa para o cliente antes de ele decidir comprar. Não tira do estoque.|É o papelzinho com o preço, só que guardado no sistema.
pve|A encomenda do cliente. Reserva a mercadoria, mas só a venda tira do estoque.
sep|Mostra o que foi separado no depósito para cada pedido, e o que faltou.
cnf|Compara o que foi vendido com o que está no balcão, antes de o cliente ir embora.
cdi|Mercadoria que o cliente leva para experimentar. Depois ele devolve ou compra.|Levou 3 torneiras para ver qual combina.
cdr|Registra o que voltou da mercadoria que foi para experimentar.
efm|Separa a mercadoria já vendida e marca o dia de entregar.
efe|Registra que a mercadoria saiu para o cliente.
cmo|Junta as entregas que vão no mesmo caminhão.
cex|Dá a saída do caminhão, com todas as entregas de uma vez.
gar|Registra a peça com defeito que o cliente trouxe, e o que foi resolvido.
inu|Avisa o governo que alguns números de nota não serão usados. Não dá para desfazer.
dup|Mostra juntas todas as contas que os clientes devem e que a loja deve.
dar|Cria uma dívida para o cliente sem ter uma venda.|Um dinheiro que ele pegou emprestado.
dap|Cria uma conta para a loja pagar, sem nota de compra.
ccl|O que entrou e saiu de cada conta de banco da loja.
cxg|Entradas e saídas de dinheiro da loja fora da gaveta do caixa.
aud|Serve para outra pessoa conferir os lançamentos do caixa, um por um.
bol|Os boletos que a loja fez para os clientes.
chq|Os cheques que a loja recebeu, com o dia de depositar.
acx|Corrige a data de um caixa que foi fechado no dia errado.
adi|Dinheiro que o cliente deixou antes, ou que a loja adiantou. Depois desconta da conta.
bal|Manda para a balança a lista do que é vendido por peso.
dsr|Mostra os lotes que já acabaram, para tirar da lista.
crn|Imprime o carnê e a promissória do cliente que comprou fiado.
spd|Gera os arquivos de imposto que vão para o contador.
imt|Traz clientes, produtos e preços de uma planilha, sem digitar um por um.
liv|Mostra os pedidos de liberação: venda acima do limite, cliente atrasado ou desconto grande.`;
// ---------- relatórios: código | explicação | exemplo ----------
const RELS=String.raw`res|Mostra se a loja ganhou ou perdeu dinheiro no mês.|É como a conta de casa: o que entrou menos o que saiu.
luc|Mostra quais setores da loja dão mais lucro.
ven|Mostra quanto cada vendedor vendeu no mês.
orc|Mostra os orçamentos que o cliente ainda não fechou.
mai|Mostra os produtos que mais saem.
cli|Mostra quem compra mais e quem está atrasado.
rec|Mostra tudo o que os clientes ainda têm que pagar.
rcb|Mostra o que os clientes pagaram das contas antigas.
pag|Mostra as contas que a loja ainda tem que pagar.
pgs|Mostra as contas que a loja já pagou.
flx|Mostra se vai sobrar ou faltar dinheiro nos próximos 30 dias.|É como olhar a previsão do tempo, só que do dinheiro.
cxs|Mostra cada turno do caixa de hoje e se o dinheiro bateu.
cxd|Mostra todo dinheiro que entrou e saiu do caixa hoje.
inv|Mostra tudo o que tem na loja e quanto vale.
lpr|Mostra o preço de todos os produtos, para imprimir.
rep|Mostra o que está acabando e quanto comprar.
per|Mostra o que quebrou, sumiu ou foi usado na loja.
mvt|Mostra tudo o que entrou e saiu do estoque no mês.
prc|Mostra os produtos que ficaram mais caros na compra e os que mudaram de preço.
nfr|Mostra as notas fiscais que a loja fez no mês.
cfo|Soma as notas por tipo de venda. O contador usa.
ncm|Soma as notas por tipo de produto. O contador usa.
log|Mostra quem fez o quê no sistema. Ninguém consegue apagar.|É como a câmera da loja, só que do sistema.
alt|Mostra as vendas que foram corrigidas ou canceladas, com o nome e o motivo.
dev|Mostra o que os clientes devolveram.
vsi|Lista as vendas, uma por linha, com o valor de cada uma.
van|Lista as vendas com todos os produtos de cada uma.
dsc|Mostra em quais vendas teve desconto, e de quanto.
gor|Mostra quanto o preço de venda passou do custo.|É a folga que você tem para negociar.
vgr|Mostra as vendas por tamanho, cor ou lote.
tpa|Mostra quanto foi pago em dinheiro, Pix, cartão e fiado.
cve|Mostra a comissão de cada vendedor.
dvc|Mostra as devoluções em que a loja devolveu dinheiro ou abateu da conta.
gpr|Mostra quanto cada produto vendeu e quanto deu de lucro.
gcl|Mostra quanto cada cliente comprou e quanto deu de lucro.
gfu|Mostra o resultado de cada vendedor e quanto falta para a meta.
vcl|Compara o que foi vendido com o que foi comprado.
apv|Mostra as vendas em desenho, dia por dia.
atv|Mostra quantas vendas cada vendedor fez e para quantos clientes.
mtv|Mostra quanto falta para chegar na meta de venda.
mtp|Mostra quanto falta para chegar na meta de cada produto.
dia|Um resumo de tudo o que aconteceu hoje na loja.
dnf|Compara o que foi vendido com nota e sem nota.
gpa|Lista os bens da loja e quanto valem.
gse|Mostra quem separou cada pedido.
gcf|Mostra quem conferiu cada venda.
gcg|Mostra as cargas que saíram e quem levou.
amv|Mostra quanto entrou e quanto saiu de cada produto.
rpv|Lista as encomendas dos clientes.
rcd|Lista o que os clientes levaram para experimentar.
rcr|Lista o que voltou da mercadoria levada para experimentar.
rca|Lista os caminhões carregados.
rga|Lista as peças com defeito que os clientes trouxeram.
ref|Lista as entregas separadas.
rex|Lista as entregas que já saíram.
rpm|Lista os produtos em promoção e até quando.
rso|Lista os pedidos internos de compra.
rpc|Lista o que foi encomendado dos fornecedores.
rdc|Lista o que a loja devolveu aos fornecedores.
riv|Lista as contagens de estoque já feitas.
rts|Lista o que saiu para outra loja da empresa.
rte|Lista o que chegou de outra loja da empresa.
rof|Mostra o que foi vendido e ainda falta entregar.
rnc|Lista as notas de compra que já deram entrada.
oes|Mostra as entradas e saídas que não foram venda nem compra.
acr|Mostra os saldos corrigidos e o motivo.
nfa|Lista as notas fiscais com todos os produtos.
pis|Mostra os impostos Pis e Cofins das notas. O contador usa.
ipi|Mostra o imposto Ipi das notas. O contador usa.
rdu|Lista cada parcela que os clientes devem.
rsm|Soma o que a loja tem para receber e para pagar.
rxp|Mostra quais produtos estão nas dívidas dos clientes.
rdo|Lista os cheques e outros papéis guardados.
rbo|Lista os boletos feitos pela loja.
rad|Lista o dinheiro que foi adiantado.
ecc|Mostra o que entrou e saiu de cada conta do banco.
cxr|Soma todo o dinheiro que entrou e saiu da loja.
rcc|Mostra quanto cada parte da loja gastou.
flp|Mostra se vai sobrar ou faltar dinheiro, contando também os pedidos.
prl|Compara o que era para entrar e sair com o que entrou e saiu de verdade.
hpr|Mostra a vida de um produto: cada entrada e cada saída.
ivm|Mostra quanto tinha de cada produto no fim do mês passado.
alp|Mostra os preços que mudaram, quem mudou e quando.
pim|Mostra o imposto de cada produto. O contador confere.
vcm|Mostra os produtos que estão perto de vencer.
pfo|Mostra de quem a loja comprou cada produto.
pfc|Mostra o fornecedor marcado no cadastro de cada produto.
pcl|Mostra o que cada cliente comprou.
rcl|Lista todos os clientes cadastrados.
rpp|Lista todos os produtos cadastrados.
rfo|Lista todos os fornecedores.
rfu|Lista todos os funcionários.
rpl|Lista as gavetas do plano de contas.
rva|Lista as visitas marcadas.
rvi|Mostra quantas visitas viraram venda.
ani|Mostra os clientes que fazem aniversário no mês.|Bom para mandar um parabéns e chamar o cliente de volta.
lcv|Mostra quanto cada venda deu de lucro.`;
// ---------- telas: código | nome | explicação | exemplo | passo a passo | nome no sistema antigo ----------
const TELAS=String.raw`painel|Início|Mostra como está a loja agora: quanto vendeu, quanto tem para receber e o que precisa da sua atenção.|É como o painel do carro: com uma olhada você sabe se está tudo bem.|inicio|Painel do dono
venda|Vender|Aqui você faz a venda: escolhe o cliente, põe os produtos e recebe.|É como passar as compras no caixa do mercado.|vender|Pré-venda
conta|Receber|Aqui o cliente paga o que comprou fiado. Mostra quanto ele deve e o que já venceu.|É a caderneta do fiado, com a conta feita sozinha.|receber|Duplicatas a receber
caixa|Caixa|Mostra o dinheiro da gaveta neste turno. Aqui você coloca troco, tira dinheiro e fecha o dia.|O sistema anota tudo o que entra e sai, como um caderninho.|fecharcaixa|Caixa Parcial, do turno
dev|Devolução de venda|Aqui você registra a mercadoria que o cliente trouxe de volta.|Levou 5 sacos, usou 4 e devolveu 1.|devolver|Devolução de venda
nota|Chegou mercadoria|Aqui você confere a nota do fornecedor. Quando termina, o produto entra no estoque e a duplicata a pagar é criada.|É conferir a entrega do caminhão com o papel na mão.|chegou|Nota de terceiros
pagar|Duplicatas a pagar|Mostra as contas da loja: fornecedor, luz, aluguel. Aqui você anota uma conta nova e marca o que já pagou.|É a pilha de contas em cima da mesa, já em ordem de data.|pagar|Duplicatas a pagar
estoque|Estoque|Mostra quanto tem de cada produto, o que está acabando e o que está com erro.|É olhar a prateleira sem sair do lugar.|verestoque|Estoque
estoque.p|Saldos|Mostra quanto tem de cada produto agora.|É olhar a prateleira sem sair do lugar.|verestoque|Saldos e produtos
estoque.m|Movimentos|Mostra cada entrada e cada saída de um produto. Serve para descobrir por que o saldo está errado.|É como o extrato do banco, só que da mercadoria.|movimentos|Movimentos do produto
estoque.c|Contagem|Aqui você conta o que tem na prateleira, e o sistema acerta o saldo.||contar|Acerto de estoque
estoque.e|Etiquetas e preços|Aqui você imprime a etiqueta da prateleira ou a lista de preços.||etiqueta|Etiquetas e lista de preço
fiscal|Nota fiscal|É o papel oficial da venda, que vai para o governo. Esta parte ainda precisa ser ligada com o contador.|É como a certidão da venda.|notafiscal|Nota fiscal
rel|Relatórios|São listas prontas que respondem perguntas sobre a loja.|"Quem me deve?", "O que mais vende?", "Quanto sobrou?"|relatorio|Relatórios
cad.c|Clientes|A lista de todos os clientes. Aqui você cadastra gente nova e muda telefone, endereço e limite.|É a agenda da loja.|novocliente|Cadastro de clientes
cad.p|Produtos|A lista de tudo o que a loja vende. Aqui você cadastra produto novo e muda o preço.|É o catálogo da loja.|novoproduto|Produto
cad.v|Pré-vendas|A lista de todas as vendas já feitas. Toque em uma para ver o que foi vendido.||corrigir|Consultar pré-vendas
aut|Ajuda|Aqui você aprende sozinho, no seu tempo, sem precisar ligar para ninguém.|É como ter alguém do lado mostrando onde clicar.|usarajuda|
mapa|Todas as funções|Abre a lista com tudo o que o sistema faz. Use quando não achar alguma coisa no menu.|É como o índice no fim de um livro.|acharfuncao|
vhj|Vendas feitas|Mostra as vendas que já foram feitas. Daqui você corrige, cancela ou recebe uma devolução.||corrigir|Reabrir, corrigir ou cancelar venda
prod|Preço e estoque|Procure um produto para saber o preço e quanto tem, sem abrir uma venda.|Quando o cliente pergunta "quanto custa?".|verpreco|Consulta produto
ia|Assistente|Pergunte sobre a loja com as suas palavras. Ele procura nos dados e responde.|"Quanto o João me deve?"|usaria|
menu|Mais funções|Mostra tudo o que dá para fazer nesta parte da loja. O menu mostra só o que se usa todo dia.||acharfuncao|
apa|Aparência|Aqui você deixa o sistema do seu jeito: cor, tamanho da letra, ícones, gráficos e tabelas.|É como arrumar a sua mesa: cada pessoa gosta de um jeito.|aparencia|
equipe|Equipe|Aqui os admins cuidam de quem entra no sistema e do que cada pessoa pode fazer.|É o quadro de chaves da loja.|acessos|Usuários e permissões
meu|Minha escala e férias|Mostra os dias em que você trabalha e as suas férias. O que o seu acesso inclui aparece no menu.||minhaescala|
fin|Financeiro|Junta as contas a pagar, o que os clientes devem e o saldo dos bancos em um lugar só.|É o caderno de contas da loja, com a conta já feita.|previsao|Controle bancário
fin.resumo|Visão do dinheiro|Mostra quanto dinheiro a loja vai ter nos próximos dias e avisa se vai faltar.|É como olhar a previsão do tempo antes de sair de casa.|previsao|
fin.cobranca|Cobrança|Mostra quem está com a conta atrasada, em ordem de quem cobrar primeiro.|É a caderneta do fiado, aberta na página de quem atrasou.|cobrar|Duplicatas a receber
zap|Conversas|Aqui aparece o que os clientes escrevem no WhatsApp da loja, e a equipe responde. Também é onde se registra quem autorizou os lembretes.|É como o caderno de recados do balcão, só que cada cliente tem a sua página.||
zapauto|Lembretes automáticos|Aqui o admin escolhe quando o cliente é avisado de uma conta: antes de vencer, no dia e em atraso. Também mostra quem vai receber e o que já foi enviado.|É como programar o despertador: você ajusta uma vez e ele toca na hora certa.||
fin.bancos|Contas bancárias|Mostra o saldo de cada banco e do cofre, com tudo o que entrou e saiu.|É o extrato do banco, só que anotado pela loja.|contasbanco|Controle bancário
rh|RH|Cuida da equipe: quem está na loja, escala, fichas, férias e folha do mês.|É o armário de pastas dos funcionários.|fichafunc|Funcionários
rh.hoje|Hoje na loja|Mostra quem trabalha hoje, em que horário, e os prazos que estão chegando.|É o quadro de horários da parede, sempre em dia.|ausencia|
rh.escala|Escala|Mostra o turno de cada pessoa, dia por dia. Toque em um dia para mudar.|É a folha da escala que fica no mural.|escala|
rh.pessoas|Funcionários|A lista de quem trabalha na loja. Toque no nome para abrir a ficha.||fichafunc|Funcionários
rh.ficha|Ficha do funcionário|Junta tudo sobre uma pessoa: dados, documentos, horário, férias e ausências.|É a pasta do funcionário, no computador.|fichafunc|Funcionários
rh.ferias|Férias|Mostra quem tem férias para tirar e até quando. Depois da data, a loja paga em dobro.||feriasrh|
rh.folha|Folha do mês|Junta comissão, faltas, horas extras e adiantamentos de cada pessoa para mandar ao contador.|É conferir a lista antes de ir ao mercado: o contador só faz a conta.|folhames|`;
// ---------- quadros, abas e títulos ----------
const PARTES=String.raw`vendidos hoje|A soma de todas as vendas de hoje. Clique em "Abrir" nos quadros para ver mais.
no mes|Tudo o que a loja vendeu neste mês, comparado com o mês passado.
margem do mes|De cada 100 reais de custo, quanto a loja ganhou em cima neste mês.|26% quer dizer: o que custou R$ 100,00 foi vendido por R$ 126,00.
a pagar em 7 dias|O que a loja precisa pagar na próxima semana, junto com o que já venceu.
estoque para conferir|Produtos com o saldo errado ou acabando. Vale ir até a prateleira olhar.
liberacoes|Vendas paradas, esperando alguém dizer sim ou não.
conferencia por forma de pagamento|Compare o que o sistema anotou com o que você tem na mão, para cada forma de pagar.
lancamentos do turno|Tudo o que entrou e saiu da gaveta desde que o turno abriu.
fechar o turno|O fim do seu trabalho no caixa. Conte o dinheiro, digite o valor e feche.
caixa geral de hoje|A soma de todos os turnos de hoje.
contas da loja|Quanto tem em cada conta do banco e no caixa.
faltarao;o menor saldo sera|Aviso: nesse dia pode faltar dinheiro para pagar as contas. Dá tempo de se preparar.
espera conferencia;esperam conferencia|Notas de fornecedor que ainda não foram conferidas. O produto só entra no estoque depois disso.
produto tem saldo negativo;produtos tem saldo negativo|Saiu mais do que entrou no sistema. Quase sempre é uma compra que não foi lançada.
etiquetas de prateleira;etiquetas|O papelzinho com nome e preço que fica na prateleira.
lista de preco|Uma folha com todos os preços, para imprimir ou mandar para o cliente.
meus relatorios|Os relatórios que você marcou com a estrela, para achar rápido.
gerencial|Relatórios para quem cuida da loja: lucro, metas e resultado.
venda saida|Relatórios do que saiu da loja.
compra entrada|Relatórios do que chegou na loja.
fiscal;impostos;impostos e outros|Relatórios e dados de imposto. O contador usa.
caixa|Tudo o que é do dinheiro da gaveta.
sistema|Mostra quem mexeu no quê.
transferencia|Mercadoria que foi de uma loja para outra.
contagem|Contar a mercadoria da prateleira e acertar o saldo.
dados principais;sobre o produto;pessoa|As informações mais importantes. Comece por aqui. O resto você completa depois.
estatistica|Números deste cliente: quanto compra, quanto deve e se paga em dia.
condicoes permitidas|As formas de pagar que esta pessoa pode usar. Se não escolher nenhuma, pode usar todas.
simular parcelas|Um teste para ver como ficam as parcelas. Não grava nada.
historico de pagamentos|Todos os pagamentos que este cliente já fez.
autorizados contatos e referencias;autorizado s /contatos/referencia;autorizado s contatos referencia|Quem pode comprar no nome deste cliente, e quem pode dar referência dele.
imagem e assinatura digital;imagem/assinatura;imagem;imagens;imagens do produto|Fotos guardadas junto do cadastro.
lancamentos fixos do cliente;lancamentos fixos|Uma cobrança que se repete todo mês.
duplicatas em aberto;duplicata|As contas que este cliente ainda não pagou.
contratos;contrato|Papéis assinados com este cliente.
dados tipo juridico|Dados que só empresa tem.
contabil e filial|Dados que o contador usa.
informacoes adicionais|Dados que quase nunca são usados. Pode deixar em branco.
combustivel|Só para quem vende gás ou combustível.
historico de venda e de compra|As últimas vezes em que o produto foi vendido e comprado.
outros codigos de barras;codigos|Use quando o mesmo produto tem mais de um código de barras.
grade dentro do produto;grade/lote/validade|Tamanhos, cores, lotes e datas de validade deste produto.
padroes de grade;padrao de grade;opcoes deste padrao|Listas prontas de tamanhos ou cores.
preco por condicao;condicao p venda|Um preço diferente para cada forma de pagar.|À vista sai R$ 35,00; a prazo sai R$ 38,00.
desconto e comissao por condicao;condicao desc/comissao|Desconto e comissão diferentes para cada forma de pagar.
mensagens que aparecem na operacao;msg alerta operacao|Um recado que aparece quando alguém usa este cadastro.
atributos|Informações a mais sobre o produto.
aplicacao|Para que o produto serve e onde se usa.
trabalho|O cargo, a comissão e a meta desta pessoa.
pode liberar;o que esta pessoa pode fazer;acessos|O que esta pessoa pode ver, fazer e aprovar.
veiculos|Os caminhões e carros desta transportadora.
cidades desta praca|As cidades que fazem parte desta região.
tipos de pagamento desta condicao|As formas de pagar aceitas nesta condição.
licenca e certificado;certificado|A chave digital da loja, usada para fazer nota fiscal.|É como a assinatura da loja, só que no computador.
sped fiscal;sped fiscal pis cofins;config fiscais;nf e e nfc e;nf e/nfc e;pagamento fis;web services;servicos da receita;envio|Ajustes de nota e imposto. Só mude junto com o contador.
padroes de opcao de fechamento venda e orcamento;padroes para lancamento de itens;venda rapida;venda automacao;padroes|O que já vem escolhido quando você começa uma venda.
padroes visuais|Como a tela aparece.
lancamentos plano de conta entrada;lancamentos plano de conta saida;lancamentos padrao das operacoes|Em qual gaveta cada tipo de dinheiro cai sozinho.
meta e caixa;flex|Regras de meta e de desconto dos vendedores.
custo e preco|Como o sistema calcula o custo e sugere o preço.
turnos por dia da semana;horario de trabalho|A que horas cada turno começa e termina.
impressos saida;impressos financeiro;impressos entrada;outros impressos|Qual impressora usar para cada papel.
pastas|Onde os arquivos ficam no computador.
leitor de codigo de barras|Ajuste do aparelho que lê as listrinhas.
opcoes adicionais;outros;geral|Outras informações, menos usadas.
em digitacao|Você ainda está escrevendo. Nada mudou no estoque nem no dinheiro.
entregas da carga|As entregas que vão neste caminhão.
gerar sintegra;gerar sped icms e ipi;gerar sped pis/pasep e cofins|Cria o arquivo de imposto deste período para o contador.
o que voce quer importar|Escolha o que está na sua planilha: clientes, produtos, preços ou estoque.
em aberto|O que ainda não foi pago.
extrato|Tudo o que o cliente comprou e pagou, em ordem de data.|Igual ao extrato do banco.
pagas|As contas que já foram pagas.
saldos|Quanto tem de cada produto agora.
movimentos|Cada entrada e saída, uma por linha.
etiquetas e precos|Imprime etiqueta de prateleira ou lista de preço.
clientes|As pessoas e empresas que compram na loja.
pre vendas|Todas as vendas já feitas.
receber|Regras para quando o cliente paga.
recebimento|Regras para cobrar juros, multa e dar desconto.
conta c|Dados de banco desta forma de pagar.
produto/compra|Regras de produto e de compra.
promocao|Preço mais baixo por alguns dias.
das vendas ao resultado|Mostra, passo a passo, como o dinheiro das vendas vira lucro, depois de pagar tudo.
onde esta o dinheiro do estoque|Mostra em quais setores está a mercadoria mais cara.
saldo previsto para 30 dias|Um desenho de como o dinheiro deve subir e descer no próximo mês.
lucro por cliente|Mostra quais clientes dão mais lucro.
cadastro novo;novo cliente;novo produto|Você está criando um cadastro. Ele só é guardado quando aperta "Salvar".
gestao|Mostra tudo da loja. É para quem administra.
balcao|Mostra só o que se usa no atendimento: vender, receber e caixa. É mais simples.
claro ou escuro|Escolha tela branca ou tela escura. "Por horário" troca sozinha: clara de dia e escura de noite.|À noite, a tela escura cansa menos os olhos.
visuais prontos|Conjuntos já combinados de cor, letra e formas. Toque em um para usar.|É como escolher uma roupa pronta, sem precisar combinar peça por peça.
cor dos botoes principais|A cor dos botões mais importantes, como Salvar e Vender.
cor dos links e do que esta escolhido|A cor das palavras em que dá para clicar e do que está marcado.
cor dos quadros escuros e do item aberto no menu|A cor do quadro do total da venda e do nome da tela em que você está.
fundo do menu|A cor atrás do menu, no lado esquerdo.
tom do fundo da tela|Uma corzinha leve no fundo de tudo.
estilo do fundo|Liso é uma cor só. Degradê é uma cor que vai virando outra, como o céu no fim da tarde.
tamanho da letra|Aumente se estiver difícil de ler. Diminua para caber mais coisa na tela.
letra dos textos|O desenho das letras das palavras.
letra dos numeros|O desenho dos números. Pode ser diferente das palavras, para o preço chamar mais atenção.
grossura da letra|Letra mais grossa é mais fácil de ler de longe.
contraste da letra|A diferença entre a letra mais grossa e a mais fina. No menor, todas ficam parecidas. No maior, os títulos ficam bem fortes e o resto bem fino.|É como falar tudo no mesmo tom, ou gritar o título e cochichar o detalhe.
espaco entre as letras|Separe um pouco se as letras parecem grudadas.
estilo dos icones|Ícones são os desenhos dos botões. Escolha se eles são só riscados, cheios ou coloridos.
grossura do traco|Deixa o risco dos desenhos mais fino ou mais grosso.
cores dos graficos|As cores das barras e das linhas dos gráficos.
preenchimento|Como a barra do gráfico é pintada: uma cor só, uma cor que clareia, ou listras.
grossura das barras|Deixa as barras dos gráficos mais finas ou mais grossas.
ponta das barras|Deixa a ponta da barra reta ou arredondada.
quanto a tela se mexe|Escolha se as coisas aparecem paradas ou com movimento.|Se o movimento incomoda ou o computador é lento, escolha "Nada".
velocidade|Deixa os movimentos mais devagar ou mais rápidos.
altura das linhas|O tamanho de cada linha das tabelas. Mais alta é mais fácil de ler. Mais baixa mostra mais linhas de uma vez.
espaco entre as colunas|A distância entre uma coluna e a outra.
linhas|Mude como as linhas da tabela se separam.
cantos|Deixa as pontas dos quadros e botões retas ou arredondadas.
sombra dos quadros|A sombra faz o quadro parecer solto do fundo.
espaco entre os quadros|A distância entre um quadro e o outro.
icone de informacao|Escolha se o (i) aparece sempre ou só quando você passa o mouse.
levar o meu visual para outro aparelho|Copie um código aqui e cole no outro computador. O visual fica igual.
vendas de hoje|É só um exemplo, para você ver como fica a tela.
adicionar pessoa|Aqui você dá acesso ao sistema para uma pessoa da equipe.|É como dar uma chave da loja: cada um tem a sua.|novousuario
Copiar|Copia este texto, para colar no WhatsApp ou em outro lugar.
Mais curto|Mostra a mesma resposta com menos palavras.
Ver inteira|Volta a mostrar a resposta completa.
Detalhar|Pede a mesma resposta com mais detalhes.
Por que assim?|Mostra de onde vieram os números desta resposta.
Está errada|Anota que esta resposta está errada e por quê.
logo da loja|O desenho da marca da sua loja, que fica no alto da tela para toda a equipe.|É como a placa na frente da loja.
ficou boa|Veja como a logo vai aparecer no tema claro e no escuro, antes de usar.
icones do menu|Os desenhos do menu podem ser em traço simples ou em fita 3D colorida.|O traço é o de fábrica. Na fita 3D, cada área tem a sua cor.
efeito de vidro|Deixa o menu e as janelas parecendo vidro, com o fundo desfocado.|Computador antigo e lento? Escolha "Sem vidro".
vender e fazer orcamento|Se a pessoa pode abrir orçamento, pré-venda e venda.
dar desconto|Até quanto de desconto a pessoa dá sozinha. Acima disso, a venda pede liberação.
cancelar venda|Se a pessoa pode desfazer uma venda já fechada. A mercadoria volta para o estoque.
liberar credito ou desconto|Se a pessoa pode dizer sim a uma venda que passou do limite. Quem pede nunca aprova o próprio pedido.
total de vendas|Se a pessoa vê quanto a loja vendeu. "Só as próprias" mostra só o que ela mesma vendeu.
custo e margem|Se a pessoa vê quanto a loja pagou e quanto ganha em cada produto.
total a receber e vencido|Se a pessoa vê a soma do que os clientes devem. "Só do cliente atendido" mostra uma conta por vez.
trava de aparelho novo|Ligada, um computador ou celular que o Axis não conhece só entra com o código do celular ou com a liberação de um admin.|Mesmo que alguém descubra uma senha, não entra.|ligatrava
rede da loja|A internet que a loja usa. Quem entra por outra não é barrado, mas os admins recebem um aviso.|Marque quando estiver dentro da loja.
so entra por aparelho liberado|A trava está ligada. A lista mostra cada aparelho e quem entra por ele.||liberaaparelho
aparelhos que entram no axis|A lista de computadores e celulares por onde a equipe já entrou.||ligatrava
aparelhos|Por quais computadores e celulares esta pessoa entra no Axis.
ultimas entradas|Quem entrou, quando e por qual aparelho. O sinal de atenção mostra entrada de fora da loja ou de madrugada.
nome do aparelho|Um nome fácil de reconhecer na lista.|Balcão 1, Escritório, Celular da Ana.
este aparelho e novo|O Axis ainda não conhece este computador ou celular. Um admin da loja libera.||aparelhonovo
duas etapas para entrar|Além da senha, os admins digitam um código do celular.
teto da loja|O máximo que a loja gasta com a Axia no mês, somando todos.
menor saldo nos proximos dias|O dia em que a loja vai ter menos dinheiro, e quanto vai sobrar nele. Vermelho quer dizer que vai faltar.|Se faltar, adie uma conta ou cobre quem deve.|previsao
e se adiar uma conta|Marque uma conta para ver no gráfico como ficaria pagando depois. Nenhuma conta muda de verdade.
pendencias para resolver;pendencia para resolver|O que está parado esperando alguém: pagamento para aprovar, Pix para conferir, dívida antiga.
nenhuma pendencia|Está tudo resolvido por enquanto.
contas a pagar|O que vence nos próximos dias.
quem cobrar primeiro|Os clientes atrasados, em ordem. Quem deve mais e há mais tempo vem antes.||cobrar
prometeram pagar|Clientes que marcaram um dia para pagar. Se o dia passar, eles voltam para a lista.
dividas antigas a conferir|Contas que vieram do sistema antigo. Confira no papel antes de cobrar.||dividasantigas
baixadas nos ultimos dias|Dívidas que saíram da lista sem pagamento, com o motivo.
contas que se repetem todo mes|O sistema lança estas contas sozinho, até você parar.
extrato de|Tudo o que entrou e saiu desta conta, do mais novo para o mais antigo.||contasbanco
arquivos|O boleto, a nota e o comprovante guardados nesta conta.
contatos anteriores|As vezes em que alguém da loja já falou com este cliente.
mudancas|Quem mudou esta conta, quando e por quê.
lancar conta a pagar|Anota uma conta que a loja vai pagar.||novaconta
pagar contas;pagar|Anota o pagamento e diminui o saldo do banco. O pagamento em si você faz no aplicativo do banco.||pagar
pedir aprovacao para|O valor passa do que você paga sozinho. Um admin diz sim ou não.||pediraprovacao
para onde pagar|O Pix ou a conta do fornecedor. Uma mudança só vale depois que outra pessoa confere.|É o jeito de não cair no golpe do Pix trocado.|pixfornecedor
estornar o pagamento de|Desfaz o pagamento. A conta volta a ficar aberta, e o dinheiro volta para o saldo.
conferir as dividas de|Diga quais dívidas antigas ainda valem e quais já foram pagas.||dividasantigas
contato com|Anote o que o cliente respondeu. Assim ninguém cobra duas vezes.||cobrar
recebido de|O cliente pagou direto no banco. As contas dele são baixadas.||recebernobanco
baixar contas;baixar conta|Tira da lista uma dívida que não vai ser paga. Fica guardado quem fez e por quê.
desfazer a baixa|A dívida volta para a conta do cliente.
lancar conta avulsa|Uma dívida que não veio de uma venda.|Aluguel de betoneira, frete combinado.
mudar o vencimento|Combina uma data nova para esta conta.
lancar movimento|Anota dinheiro que entrou, saiu ou mudou de lugar.||movimentobanco
estornar este lancamento|Desfaz o lançamento. Ele continua no extrato, riscado.
cadastrar conta|Um banco, um cofre ou outro lugar onde a loja guarda dinheiro.||contasbanco
anexar em|Guarda um papel junto desta conta.
prazos e avisos|O que o RH precisa resolver, em ordem de data. O que está perto fica destacado.
folha de|Mostra quantos itens da folha do mês já foram conferidos.||folhames
aniversarios|Quem faz aniversário nos próximos 15 dias.
registrar ausencia|Anota uma falta, um atestado ou uma licença.||ausencia
turnos e regras|Os horários que a loja usa e o limite de horas da semana.||escala
regras da loja|Vale para todos os funcionários. Confira com o contador.
criar turno;turno|Um horário com nome, para usar na escala.|"Manhã", das 8h às 17h.
publicar com avisos|A escala tem alguém com horas demais ou folgas de menos. Confira antes.
semana de costume de;semana de costume|O horário que se repete toda semana. A escala já vem pronta com ele.||escala
sair sem guardar a escala|Você mudou a escala e ainda não guardou.
adicionar funcionario|Cria a ficha de uma pessoa da equipe.||fichafunc
dados de;dados|Documento, telefone, endereço e outros dados da pessoa.
trabalho|Dia da admissão, horário e o usuário desta pessoa no sistema.
meu salario|O valor registrado pelo RH. Só você e quem cuida da folha veem.
salario de|O valor antigo continua guardado, com a data e o motivo da mudança.||salariorh
documentos|Fotos e PDFs guardados nesta ficha.
guardar documento de|Põe uma foto ou um PDF na ficha.
ausencias|Faltas, atestados e licenças dos últimos dois anos.
quem olhou|Quem abriu o salário, um atestado ou um documento desta pessoa.
admissao feitos|Os passos para contratar alguém, cada um com o seu prazo.||admissao
saida feitos|Os passos para encerrar o contrato, cada um com o seu prazo.||desligar
marcar ferias|Escolha a pessoa, o primeiro dia e quantos dias.||feriasrh
quem tem dias para tirar|Quem já completou um ano de trabalho e ainda não descansou. A data é o último dia para terminar as férias.
marcadas|Férias que já têm data.
desmarcar estas ferias|Tira a data. Os dias voltam para a pessoa.
estas ferias ja foram tiradas|Use para férias de antes do Axis Manager.
conferir|Olhe cada item na lista de baixo e marque o que está certo.||folhames
enviar|Fecha a conferência e baixa o arquivo para o contador.||folhames
situacao|Em que ponto está a folha deste mês.
por pessoa|O que vai para o contador, uma linha por funcionário.
lancar em|Põe na folha uma hora extra, um adiantamento, um desconto ou um bônus.||folhames
enviar a folha de|Depois de enviar, o mês fica guardado do jeito que está.
total da folha de|O valor que o contador calculou. Vira uma conta a pagar.
reabrir a folha|Volta a permitir mudanças. Se já virou conta a pagar, ela é cancelada.
desligar|Registra a saída da pessoa e abre a lista de prazos.||desligar
desfazer a saida de|A pessoa volta para a equipe, com o mesmo acesso.
usuario de|Liga a ficha ao acesso da pessoa no sistema.
continua na loja|A experiência acabou e a pessoa vai ficar.
exame de|Anota quando é o próximo exame médico do trabalho.
pedir acesso para|Um admin recebe o pedido e cria o convite.||admissao
atestado|Os dias do atestado e a foto do papel.
tirar este documento;tirar esta ausencia|Sai da ficha. O histórico guarda quem tirou.
esta semana;semana de|Os seus dias de trabalho, um por um.||minhaescala
o que aconteceu na conta|O histórico desta conta.`;
// ---------- botões: ação ou ação:valor | explicação | exemplo ----------
const BOTOES=String.raw`ir|Abre esta parte do sistema.
fecha|Fecha esta janela. Nada é gravado.
fechar|Fecha esta janela. Nada é gravado.
volta|Volta para a tela em que você estava antes.
pal|Procura em tudo: cliente, produto, venda ou função. Escreva um pedaço do nome.|Digite "cim" e aparece o cimento.
modo|Troca entre a tela completa (Gestão) e a tela simples de atendimento (Balcão).
avisos|Mostra o que está esperando você: contas vencidas, notas para conferir e pedidos de liberação.
eu|Abre os seus ajustes: cor da tela, equipe e o botão de sair.
rec|Deixa o menu mais estreito, só com os desenhos, para sobrar espaço. Clique de novo para voltar.
oque|Liga o modo de explicação. Depois, toque em qualquer coisa para saber o que é.
aut|Abre a Ajuda, com o passo a passo de tudo.
mais|Abre mais opções.
tira|Tira da venda só o produto escolhido. Os outros continuam.|É tirar um item do carrinho.
canc|Apaga tudo o que está nesta venda e começa outra do zero.
cred|Mostra se o cliente pode comprar fiado: quanto deve, se está atrasado e quanto ainda pode levar.
prod|Procura um produto para ver preço e saldo.
esp|Guarda esta venda para terminar depois. Não tira do estoque.|O cliente foi buscar a carteira e você atende o próximo.
fim|Termina a venda. Abre a janela para dizer como o cliente vai pagar.
concluir|Grava a venda. O estoque baixa e o dinheiro entra no caixa.
pedir|Manda um pedido para quem libera crédito aprovar esta venda.
kfic|Abre a ficha completa deste cadastro.
vpara|Começa uma venda nova já com este cliente.
perg|Faz esta pergunta ao assistente. A resposta aparece aqui mesmo.
rep|Junta as contas marcadas e divide em novas parcelas.|Devia tudo hoje, e combinou pagar em 3 vezes.
svenc|Põe no campo só o que já passou da data, com os juros.|Deve três parcelas e uma atrasou: entra só a atrasada.
tudo|Põe no campo o valor total da dívida, sem precisar digitar.
receber|Grava o pagamento do cliente. A dívida diminui e o dinheiro entra no caixa.
avu:s|Anota o dinheiro que você tirou da gaveta.|Levou R$ 500,00 para o cofre.
avu:u|Anota o dinheiro que você colocou na gaveta para dar troco.
avu:d|Anota uma conta paga com o dinheiro da gaveta.|Pagou R$ 20,00 de água.
favu|Grava este movimento da gaveta.
fecx|Termina o seu turno. Antes, conte o dinheiro e digite os valores.
abcx|Começa um turno novo. Você diz quanto tem de troco na gaveta.
dia|Fecha o dia inteiro da loja, depois que todos os turnos terminaram. Se foi sem querer, um admin reabre no mesmo dia.
diap|Encerra um dia que passou e ficou sem encerrar.
novac|Anota uma conta nova da loja, como luz ou aluguel.
fnovac|Grava esta conta na lista.
pagv|Paga de uma vez todas as contas que você marcou.
pg1|Abre a janela para dizer que esta conta foi paga.
util|Abre outras tarefas desta tela.
axxml|Abre o arquivo da nota que o fornecedor mandou por email. O sistema lê tudo sozinho.
axnota|Para digitar a nota quando você só tem o papel.
vn|Escolhe esta nota para conferir.
dnt|Mostra os dados da nota: número, data e fornecedor.
sgp|Mostra o preço que o sistema sugere para cada produto, com base no novo custo.
mant|Ajusta os preços para continuar ganhando a mesma margem de antes.
lancar|Termina a conferência. O estoque aumenta e as duplicatas a pagar são criadas.
cferr|Use quando o custo que estava no cadastro é que estava errado. O custo passa a ser só o desta nota. Fica no histórico.
acer|Registra uma perda, um uso na loja ou outra entrada e saída.
facer|Grava esta entrada ou saída no estoque.
esq:c|Abre a contagem: você conta a prateleira e o sistema acerta o saldo.
esq:e|Abre a parte de etiquetas e lista de preço.
esq:m|Mostra as entradas e saídas do produto.
esq:p|Mostra quanto tem de cada produto.
eqt|Marca todos os produtos da lista.
eql|Desmarca tudo.
impr|Manda para a impressora.
rfav|Guarda este relatório em "Meus relatórios". Toque de novo para tirar.|É a estrela dos favoritos.
rord|Põe a lista em ordem por esta coluna. Clique de novo para inverter.
cgc|Compara o que você contou com o sistema e mostra as diferenças. Ainda não muda nada.
cgv|Volta para a contagem, para corrigir um número.
cgf|Grava a contagem. O saldo passa a ser o que você contou.
knovo|Começa um cadastro em branco.
ksai|Sai da ficha e volta para a lista.
ksalva|Guarda o que você escreveu. Enquanto não apertar, nada muda.
kladd|Põe esta linha na lista.
kldel|Tira esta linha da lista.
kclona|Faz uma cópia deste cadastro, para você mudar só o que é diferente.|Para cadastrar o tubo de 32 mm, copie o de 25 mm.
kpri|Abre o primeiro da lista.
kabre|Abre a ficha para ver ou mudar.
rola|Mostra as outras abas, que não couberam na tela.
conta|Mostra as contas deste cliente.
emv|Mostra todas as entradas e saídas deste produto.
ketq|Prepara a etiqueta de prateleira deste produto.
contn2|Abre a contagem já no setor deste produto.
mnovo|Começa um cadastro ou documento em branco.
msai|Sai e volta para a lista.
msalva|Guarda o que você escreveu. Enquanto não apertar, nada muda.
minat|Tira de uso sem apagar. O que já foi feito com ele continua guardado.
madd|Põe este produto na lista.
mladd|Põe esta linha na lista.
mproc|Termina este documento e faz ele valer. Em Entrega futura já funciona. Nos outros, avisa e não grava nada.
mcanc|Cancela este documento. Nesta versão, ainda não está ligado.
mreab|Volta atrás em um documento terminado. Em Entrega futura já funciona e pede o motivo. Nos outros, ainda não está ligado.
mabre|Abre para ver ou mudar.
mx|Faz uma tarefa ligada a este cadastro.
simu|Esta parte depende de outro aparelho ou serviço. Ao tocar, aparece uma explicação.
cfxm|Volta as colunas das tabelas ao tamanho de fábrica.
plcn|Cria uma gaveta principal no plano de contas.
cximp|Traz os valores do caixa do turno para cá.
audm|Marca todos os lançamentos da lista.
audap|Diz que os lançamentos marcados estão certos. Fica o seu nome.
bolx|Cria o arquivo de boletos para mandar ao banco.
dser|Tira da lista os lotes que já acabaram.
pega|Escolhe o cliente.
impk|Escolhe o que você vai trazer da planilha.
imp|Traz para a venda um orçamento ou uma venda guardada.
dupr|Divide a conta marcada em novas parcelas.
dupe|Desfaz o pagamento desta conta. Ela volta a ficar em aberto.
dupx|Cancela o boleto desta conta.
dupg|Cria um boleto para esta conta.
dupb|Diz que esta conta foi paga.
dupi|Muda dados simples da conta, sem abrir tudo.
acerk|Começa um novo lançamento.
rcsv|Baixa a lista em um arquivo que abre no Excel.
rfil|Escolhe o período e o que aparece na lista.
rlimpa|Tira todos os filtros e mostra tudo.
rel|Abre este relatório.
rg|Mostra os relatórios deste assunto.
fis|Abre esta parte de nota fiscal.
kd|Abre este cadastro.
mod|Abre esta parte do sistema.
nfv|Prepara a nota fiscal de uma venda. Ainda depende de ligar a nota com o contador.
vhj|Mostra as vendas feitas, para corrigir, cancelar ou devolver.
vver|Mostra o que foi vendido nesta venda.
corr|Abre uma venda pronta para corrigir um erro, mesmo se ela for de outro dia. A versão antiga fica guardada.
cvd|Cancela a venda inteira. O produto volta para o estoque.
dev|Registra os produtos que o cliente trouxe de volta desta venda.
dvn|Começa uma devolução. Você escolhe a venda e o que voltou.
dve|Desfaz esta devolução.
clonv|Faz uma venda nova igual a esta.|O cliente quer "o mesmo de sempre".
desf|Desfaz o que você acabou de fazer.
lib|Aprova o pedido. A venda é concluída.
neglib|Não aprova o pedido. A venda fica guardada em espera.
axusuarios|Dá acesso ao sistema para mais uma pessoa da equipe.
axacesso|Corta ou devolve o acesso de uma pessoa. Vale na hora.
axequipe|Muda a função e o desconto máximo de quem já tem acesso.|O caixa virou gerente.
axsenha|Troca a sua senha de entrada.|É trocar o segredo do seu cadeado.
axlimites|Calcula o limite de fiado de todos os clientes pela média de compras. Mostra antes de gravar.
crlib|Deixa este cliente comprar a prazo por alguns dias, até um valor, mesmo devendo.|Até R$ 500,00, por 30 dias.
crenc|Termina a liberação agora. Volta a valer o limite normal.
sai|Sai do sistema, para outra pessoa entrar com o nome dela.|Faça isto sempre que deixar o computador.
atalhos|Mostra as teclas que fazem as coisas mais rápido.
tema|Muda a cor da tela: clara, escura ou igual à do computador.
dens|Deixa as linhas das tabelas mais juntas ou mais separadas.
mov|Liga ou desliga os movimentos da tela.
instalar|Coloca o Axis Manager na tela do celular, como um aplicativo.
cli|Abre a lista para escolher o cliente. Digite parte do nome, ande com as setas e aperte Enter.
precos|Mostra os produtos que ficaram mais caros na compra e ainda têm o preço antigo.
neg|Mostra os produtos com saldo errado, com tracinho na frente.
contn|Abre a contagem só com os produtos que estão com saldo negativo.
estn|Desfaz a entrada desta nota.
est|Desfaz este pagamento. A dívida volta como era.
estp|Desfaz este pagamento. A conta volta a ficar em aberto.
estm|Desfaz este movimento de estoque.
addp|Põe este produto na venda.
novacli|Cadastra um cliente novo.
vcli|Coloca este cliente na venda.
vnovo|Cadastra este nome sem sair da venda. Só o nome é obrigatório.
vgrava|Guarda o cliente novo e continua a venda com ele.
notas|Abre a contagem de notas e moedas: você diz quantas tem de cada uma, e o sistema soma.
tudo2|Escolhe tudo.
add|Põe este produto na venda.
ligar|Diz que este produto da nota é o mesmo produto da sua loja. O sistema aprende e não pergunta na próxima vez.|O fornecedor escreve "CIM CP2 50" e você chama de "Cimento 50 kg".
pag1|Abre a janela para anotar que esta conta foi paga. O pagamento em si você faz no banco.
iaon|Abre o assistente, para você perguntar escrevendo do seu jeito.
dvv|Abre esta devolução, para ver o que voltou.
mldel|Tira esta linha da lista.
oimp|Imprime este papel.
pcli|Escolhe este cliente.
unot|Coloca o valor que você somou no campo do dinheiro contado.
festd|Desfaz a devolução. A mercadoria sai do estoque de novo.
mtv|Toque no motivo que combina. Fica guardado junto com o seu nome.
mot|Toque no motivo que combina. Fica guardado junto com o seu nome.
fcvd|Cancela a venda de verdade. Confira o motivo antes.
dvtd|Preenche tudo de uma vez: o cliente devolveu a compra inteira.
fdev|Grava a devolução. O estoque e a conta do cliente mudam agora.
frep|Troca as contas antigas pelas parcelas novas.
falar|Abre o assistente, para você perguntar escrevendo do seu jeito.
pg|Escolhe esta forma de pagar. Pode juntar mais de uma.
apa|Abre a tela de Aparência, para mudar cor, letra, ícones e tabelas.
av|Muda a tela na hora. Não gostou? É só escolher outro.
avp|Aumenta ou diminui um pouquinho.
avpr|Usa este visual pronto. Dá para desfazer.
avfab|Deixa a tela como veio de fábrica. Nenhum dado da loja muda.
avdes|Volta para o visual que estava antes.
avex|Mostra o movimento de novo, para você ver como ficou.
avcop|Copia um código com o seu visual, para usar em outro aparelho.
avcol|Cole o código que você copiou no outro aparelho.
avarq|Escolha um arquivo de letra do seu computador. Ele fica guardado só aqui.
fmapa|Fecha esta lista e volta para a tela em que você estava.
iajb|Abre as opções do assistente: começar outra conversa, ver as guardadas e escolher o jeito de responder.
iajm|Escolhe como o assistente responde: mais curto, mais detalhado e qual inteligência usar.
iajm:0|Volta para as opções do assistente.
iaamp|Aumenta ou diminui o espaço da conversa. Nada se perde.
ianova|Começa uma conversa nova. A atual fica guardada até você sair do sistema.
iaaba|Muda o que aparece no assistente.
iaaba:h|Mostra as conversas que você já teve com o assistente.
iaaba:g|Mostra quanto o assistente já gastou neste mês e o limite.|É como olhar a conta de luz antes de ela chegar.
iaaba:c|Volta para a conversa.
iapara|Para a resposta no meio. O que já apareceu continua na tela.
iaj|Muda o jeito de o assistente responder. Vale a partir da próxima pergunta.
iaha|Abre esta conversa de novo, para você continuar de onde parou.
iahp|Apaga a conversa. Nenhum dado da loja muda.
lgarq|Abre os arquivos do seu computador para você escolher a logo da loja.|Serve PNG, SVG ou PDF.
lgusa|Coloca esta logo no alto da tela de toda a equipe.
lgnao|Não usa esta e deixa você escolher outra.
lgtira|Tira a logo da loja do alto da tela. Dá para colocar de novo depois.
inim|Volta para a primeira tela do sistema.
aream|Abre esta área. Passe o ponteiro em cima para ver as telas dela e o que está mais urgente.|É como abrir uma gaveta com etiqueta.
tudom|Mostra todas as funções do sistema, separadas por assunto.
rapido|Escolhe até três ações para ficarem sempre à mão no alto da tela.|É como deixar no balcão as ferramentas que você mais usa.
qvai|Abre esta ação. Foi você que a colocou no alto.
qpoe|Coloca esta ação no alto da tela. Se ela já estiver lá, tira.
qtira|Tira esta ação do alto da tela. Ela continua no menu.
qtecla|Cria uma tecla para esta ação: clique aqui e aperte uma letra. Depois é só usar Alt junto com a letra.|Alt e K abrindo o Caixa, por exemplo.
qletra|Usa esta letra junto com a tecla Alt.
gespera|Volta para esta venda que estava em espera.
gnota|Abre esta nota para você conferir.
atr|Mostra os clientes com conta vencida.
cotap|Abre os limites da Axia: quem usa e quanto cada pessoa pode gastar por dia e por semana.|É como a franquia de internet do celular.
cotapede|Pede a um admin para usar mais a Axia hoje. A resposta chega aqui mesmo.
equipe|Abre a parte de quem entra no sistema e do que cada pessoa pode fazer.
eqadd|Cria o acesso de uma pessoa nova. No fim, sai um link para ela criar a própria senha.|É dar uma chave da loja.
eqpf|Mostra só as pessoas deste perfil.
eqlimpa|Tira a busca e os filtros, e mostra todas as pessoas de novo.
eqconv|Abre este convite, para fazer outro link ou cancelar.
eqver|Mostra o sistema do jeito que esta pessoa vê. Nada do que você fizer é gravado.|É olhar pela janela dela.
comosai|Volta para o seu acesso.
eqperfil|Muda o conjunto de coisas que a pessoa pode fazer.|O atendente passou a cuidar das contas: vira Financeiro.
eqsenha|Cria um link para a pessoa escolher outra senha. Você nunca vê a senha dela.
eqfator|Apaga o aplicativo de códigos desta pessoa, para ela configurar de novo.|Use quando ela trocou de celular.
eqbloq|Fecha ou abre a entrada desta pessoa. Nada do que ela fez é perdido.
eqexc|Acaba com o acesso desta pessoa para sempre. As vendas dela continuam guardadas.
eqperm|Padrão segue o perfil. Liberar deixa fazer. Impedir não deixa. Só vale depois de Salvar.
eqata|Ajusta várias linhas de uma vez. Confira e toque em Salvar.
eqdesf|Joga fora as mudanças que ainda não foram salvas.
eqsalva|Grava as mudanças. Valem na hora na tela da pessoa.
eqpad|Tira o limite próprio desta pessoa e usa o do perfil.
eqcol|Mostra o que este perfil pode fazer.
eqposto|Passa o posto de admin master para um dono. Existe um só.
eqemer|Cria o código para um dono assumir, se o admin master perder o acesso. Guarde fora do computador.
eqassume|Para um dono virar admin master com o código de emergência.
eq2f|Liga ou desliga a exigência do código do celular para todos os admins.
eqap|Abre este aparelho: o nome dele, quem entra por ele e o que dá para mudar.
eqapdia|Deixa a pessoa entrar por este aparelho só até o fim do dia.|Bom para quem está usando o computador de um colega.
eqapsim|Deixa a pessoa entrar por este aparelho sempre. Confira o número com ela antes.
eqapnao|Não deixa entrar por este aparelho. Se não for a pessoa, dá para bloquear a conta junto.
eqtrava|Liga ou desliga a trava. Desligada, o Axis só anota os aparelhos.
eqrede|Mostra as redes da loja e marca a rede em que você está agora.
eqapm|Mostra as entradas mais antigas.
ax2emer|Para o admin master ou um dono entrar por um aparelho novo quando ninguém pode liberar.
eqteto|Muda o máximo que a loja gasta com a Axia no mês.
eqlim|Muda quanto esta pessoa pode usar da Axia por dia e por semana.
eqaxl|Liga ou desliga a Axia para esta pessoa.
eqaceita|Diz sim ao pedido. Vale na hora.
eqnega|Diz não ao pedido. A pessoa é avisada.
eqhmais|Mostra as mudanças mais antigas.
eqle|Tenta buscar a equipe de novo.
axpede|Pede a um admin alguma coisa que o seu acesso não tem.
axpessoa|Pede a um admin o acesso de uma pessoa nova.
ax2f|Liga o código do celular na sua entrada. Assim, só a senha não basta.
vbusca|Procura esta venda, mesmo que seja de um colega. A consulta fica anotada.
fin|Abre esta parte do Financeiro.
finle|Tenta buscar os dados de novo.
finpz|Muda até quando a previsão vai.
finfx|Mostra só os clientes desta faixa de atraso. Toque de novo para ver todos.
finmais|Mostra mais linhas da lista.
finmaisf|Mostra mais clientes da lista.
finsol|Desmarca as contas escolhidas.
finbc|Mostra o extrato desta conta.
finextm|Mostra os lançamentos mais antigos.
finvc|Mostra só as contas que já venceram.
finver|Abre a conta, com arquivos, histórico e o Pix do fornecedor.
finnova|Anota uma conta que a loja vai pagar.
finpg|Anota que esta conta foi paga.
finpgv|Paga de uma vez todas as contas marcadas.
finpe|O valor passa do que você paga sozinho. O pedido vai para um admin.
finest|Desfaz este pagamento. A conta volta a ficar aberta.
finap|Diz sim ao pagamento. Quem pediu já pode pagar.
finre|Diz não ao pagamento. Quem pediu lê o motivo.
finde|Desiste do pedido. Nada é pago.
finfs|O Pix está certo e passa a valer para este fornecedor.|Ligue para o fornecedor antes, no telefone de sempre.
finfn|O Pix não vale. Continua o que já estava.
fincob|Abre a dívida do cliente, com uma mensagem pronta para mandar.
finck|Diz quais dívidas antigas ainda valem.
finavu|Lança uma dívida que não veio de uma venda.
finrea|A dívida volta para a conta do cliente.
finbco|Cadastra ou muda um banco ou um cofre.
finmov|Anota dinheiro que entrou, saiu ou mudou de lugar.
finconf|Compara o saldo do sistema com o do aplicativo do banco.
finesb|Desfaz este lançamento. Ele continua no extrato, riscado.
rh|Abre esta parte do RH.
rhle|Tenta buscar os dados de novo.
rhmle|Tenta buscar os dados de novo.
rhex|Escolhe entre quem está na loja e quem já saiu.
rhsem|Muda a semana que aparece na tela.
rhmes|Muda o mês que aparece na tela.
rhdia|Muda o turno desta pessoa neste dia.
rhgra|Grava as mudanças da escala.
rhdes|Joga fora as mudanças que ainda não foram gravadas.
rhpub|Mostra esta semana para a equipe. Cada pessoa vê só os próprios dias.
rhtur|Mostra os horários da loja e o limite de horas da semana.
rhcos|Muda o horário que se repete toda semana.
rhnovo|Cria a ficha de uma pessoa da equipe.
rhedi|Muda os dados desta ficha.
rhaus|Anota uma falta, um atestado ou uma licença.
rhsai|Registra a saída desta pessoa da loja.
rhsaic|Desfaz a saída. A pessoa volta para a equipe.
rhlig|Escolhe qual usuário do sistema é desta pessoa.
rhexp|A experiência acabou e a pessoa vai ficar.
rhexa|Anota que o exame foi feito e marca o próximo.
rhtar|Marca este passo como feito.
rhace|Pede a um admin o acesso desta pessoa.
rhsal|Mostra o salário. Fica anotado que você olhou.
rhsam|Registra o salário ou um aumento.
rhmsa|Mostra o seu salário, só para você.
rhfer|Marca as férias de uma pessoa.
rhfav|Anota que a pessoa já recebeu o aviso de férias.
rhfex|Tira a data destas férias.
rhfan|Use para férias de antes do Axis Manager.
rhane|Guarda uma foto ou um PDF nesta ficha.
rhdoc|Abre o documento. Fica anotado que você olhou.
rhdox|Tira o documento da ficha.
rhaux|Tira esta ausência da ficha. Fica guardado o motivo.
rhatv|Abre o atestado. Fica anotado que você olhou.
rhate|Abre o atestado para você dizer se está certo.
rhlan|Põe na folha uma hora extra, um adiantamento, um desconto ou um bônus.
rhlis|Mostra o que foi lançado para esta pessoa no mês.
rhvsa|Mostra ou esconde os salários. Fica anotado que você olhou.
rhenv|Fecha a conferência e baixa o arquivo para o contador.
rharq|Baixa de novo o arquivo do contador.
rhtot|Informa o total que o contador calculou. Vira uma conta a pagar.
rhrea|Volta a permitir mudanças na folha.
meu|Mostra os seus dias de trabalho e as suas férias.`;
// ---------- passo a passo ----------
// # código | assunto | título | resumo | comparação | ação que abre a tela | valor | 1 = só na Gestão
// > passo | onde fica na tela (* na frente: abrir a tela já faz este passo)      ! dúvida | resposta
const GUIAS=String.raw`# vender|venda|Vender para um cliente|Do primeiro produto até receber o dinheiro.|É como passar as compras no caixa do mercado: um item de cada vez, e no fim o cliente paga.|ir|venda
> *No menu, toque em Vender.|[data-a=ir][data-v=venda]
> Escolha o cliente pelo nome. Se ele vai pagar agora e não tem cadastro, deixe "Consumidor final".|#vcl,#main [data-a=cli]
> Escreva o nome do produto, ou passe o leitor na embalagem. Escolha na lista e aperte Enter.|#ent
> No computador, o sistema pergunta a quantidade: escreva o número e aperte Enter. No celular, mude o número na lista.|#vqt,#ent
> Repita para cada produto. O total aparece sozinho.
> Toque em Encerra (no Balcão, "Encerrar venda").|#main [data-a=fim]
> Escolha como o cliente vai pagar: dinheiro, Pix, cartão. Pode usar mais de uma forma.|#dc [data-a=pg]
> Toque em Concluir venda. Pronto: o produto saiu do estoque e o dinheiro entrou no caixa.|#dc [data-a=concluir]
! O botão Concluir venda está apagado|Falta dizer como o cliente vai pagar. Olhe o quadro "Falta": ele precisa chegar em zero.
! Coloquei o produto errado|Toque no X do lado dele. Só ele sai da venda.
! O caixa está fechado|Abra um turno em Caixa e volte. Sua venda continua na tela.
# teclado|venda|Vender só com o teclado|No computador, do cliente ao troco sem pegar no mouse.|É como a calculadora: quem acostuma com as teclas faz a conta sem olhar.|ir|venda||vender
> *Aperte F7 para abrir a venda. O cursor já começa no cliente.|[data-a=ir][data-v=venda]
> Escreva parte do nome e aperte Enter. Para vender sem nome, aperte só Enter.|#vcl,#main [data-a=cli]
> Escreva parte do nome do produto e aperte Enter. As setas andam na lista.|#ent
> Escreva a quantidade ou mude com as setas para cima e para baixo. Aperte Enter: o produto entra na venda e o cursor volta para o próximo.|#vqt,#ent
> Acabou? Com o campo do produto vazio, aperte Enter para receber.|#ent
> Aperte o número da forma: 1 é dinheiro, 2 é Pix. Em dinheiro, escreva quanto recebeu e veja o troco.|#dc [data-a=pg]
> Aperte Enter para concluir e Enter de novo para começar outra venda.|#dc [data-a=concluir]
! Não lembro das teclas|Olhe a linha logo acima do total. Ela mostra o que cada tecla faz naquela hora.
! Quero voltar|Esc volta um passo. A venda continua na tela.
! O cliente não tem cadastro|Escreva o nome dele e escolha Cadastrar na lista. Só o nome é obrigatório, e a venda continua no mesmo lugar.
! Errei a quantidade|Com o produto vazio, aperte a seta para cima para entrar no último item. Ali, as setas para cima e para baixo mudam a quantidade, e você também pode escrever o número. Aperte Enter para voltar. Com zero, o item sai da venda.
! Quero dar desconto em um produto|Na quantidade, aperte a seta para a direita. Escreva o desconto ou use as setas: para cima dá mais 0,5%, para baixo tira 0,5%. Aperte Enter.
! Escolhi o produto errado|Na quantidade, aperte a seta para a esquerda. O nome volta marcado: escreva outro por cima ou aperte a seta para baixo e veja os parecidos. Se os dois são vendidos na mesma unidade, a quantidade que você escreveu continua.
! Quero voltar para outro campo|Use as setas para os lados. Exemplo: da quantidade, a seta para a esquerda vai para o produto, e mais uma vai para o cliente.
! Quero corrigir só um pedaço do nome|Aperte End. O cursor vai para o fim do texto, e as setas passam a andar letra por letra.
! Quero mudar outro item da venda|Dentro de um item, aperte Page Up ou Page Down.
! Quero dividir o pagamento|Escolha a primeira forma, aperte a seta para cima e escreva quanto vai nela. Depois escolha a outra.
! Quero trocar o vendedor ou a condição|Aperte F9. As setas mudam a escolha e Enter passa para o próximo campo.
# fiado|venda|Vender fiado (a prazo)|O cliente leva agora e paga depois.|É a caderneta de antigamente, só que o sistema soma e avisa quem atrasou.|ir|venda||vender
> *Comece a venda normalmente, em Vender.|[data-a=ir][data-v=venda]
> Escolha o cliente pelo nome. Fiado só funciona com cliente cadastrado.|#vcl,#main [data-a=cli]
> Quer saber se ele pode comprar fiado? Toque em Analisa crédito.|#main [data-a=cred]
> Coloque os produtos e toque em Encerra.|#main [data-a=fim]
> Toque em Crediário. O sistema mostra o dia de cada parcela.|#dc [data-a=pg][data-v=cr]
> Toque em Concluir venda. A dívida já aparece em Receber.|#dc [data-a=concluir]
! Apareceu "Pedir liberação"|O cliente passou do limite ou está atrasado. Toque no botão: o pedido vai para quem libera crédito na loja, que diz sim ou não.
! Falta o cliente|Volte e escolha o nome dele. Não dá para vender fiado para "Consumidor final".
# espera|venda|Guardar uma venda ou fazer um orçamento|Para quando o cliente ainda vai pensar ou foi buscar a carteira.|É como deixar o carrinho separado no canto, com o nome do cliente.|ir|venda||vender
> Coloque o cliente e os produtos, como em uma venda.|#ent
> Toque em Deixar em espera. Nada sai do estoque.|#main [data-a=esp]
> Quando o cliente voltar, abra Vender e toque em Importar.|#main [data-a=imp]
> Escolha a venda guardada. Os produtos voltam para a tela.|#dc [data-a]
> Termine normalmente, em Encerra.|#main [data-a=fim]
# desconto|venda|Dar desconto|No total da venda ou em um produto só.|Desconto 5 em R$ 100,00: o cliente paga R$ 95,00.|ir|venda
> Com os produtos na tela, ache o campo Desconto geral % (no Balcão, "Desconto %").|#desc
> Escreva o número. O total já muda na hora.
> Para dar desconto em um produto só, escreva na coluna Desc. % da linha dele.
! Pediu liberação|Cada pessoa tem um desconto máximo. Passou dele, alguém com permissão precisa aprovar.
# corrigir|venda|Corrigir uma venda que saiu errada|Quantidade, produto, preço, cliente ou pagamento errado.|É como passar corretivo, mas guardando a folha antiga: ninguém perde a história.|vhj|||vender
> *Abra Vendas feitas. No modo Gestão, ela fica em Vender e receber, "ver mais".|[data-a=vhj]
> Toque na venda que está errada.|#dc [data-a=vver]
> Toque em Reabrir para corrigir.|#dc [data-a=corr]
> Escolha o motivo e toque em Abrir para corrigir.
> Mude o que estava errado e encerre de novo.|#main [data-a=fim]
! E se eu desistir no meio?|A venda antiga continua valendo até você concluir a correção.
! A venda é de outro dia|Corrija do mesmo jeito, até 90 dias depois. Ela continua no dia em que foi feita, e só a diferença entra no caixa e no estoque de hoje. O caixa daquele dia não muda.
! Um exemplo de outro dia|Na segunda você vendeu 12 sacos, mas o cliente levou 10. Na quarta você corrige: 2 sacos voltam hoje para o estoque, e o valor deles sai hoje do caixa.
! Apareceu "Pedir liberação"|Quem só vende não muda sozinho uma venda de outro dia. Peça, e alguém com permissão aprova. Até lá, vale a venda como estava.
! O botão está apagado|O motivo aparece embaixo dele. Se já houve devolução ou parcela paga, ou se passou do prazo, use a devolução.
# cancelar|venda|Cancelar uma venda inteira|O cliente desistiu ou a venda foi feita duas vezes.|A venda não some: fica riscada na lista, com seu nome e o motivo.|vhj|
> Abra Vendas feitas e toque na venda.|[data-a=vhj]
> Toque em Cancelar venda.|#dc [data-a=cvd]
> Leia o que vai acontecer: o que volta para o estoque e quanto devolver ao cliente.
> Escolha o motivo e toque em Cancelar venda.
> Devolva o dinheiro ao cliente, se ele já tinha pagado.
! A venda é de outro dia|Cancele do mesmo jeito, até 90 dias depois. O dinheiro sai do caixa de hoje, e o caixa daquele dia não muda.
# devolver|venda|O cliente trouxe mercadoria de volta|Devolver tudo ou só uma parte.|Levou 5 sacos, usou 4 e devolveu 1.|vhj|||vender
> Abra Vendas feitas e toque na venda em que ele comprou.|[data-a=vhj]
> Toque em Devolver itens.|#dc [data-a=dev]
> Digite quanto voltou de cada produto. Voltou tudo? Toque em Voltou tudo.|#dc [data-a=dvtd]
> Escolha se o produto vai para o estoque ou se está com defeito.
> Escolha o motivo e toque em Concluir devolução.|#dc [data-a=fdev]
! O cliente ainda devia essa compra|O valor desconta primeiro da dívida. Só o que sobrar é devolvido em dinheiro.
! Não acho a venda|Procure pelo nome do cliente na busca, no alto da tela.
# verpreco|venda|Ver o preço e quanto tem|Sem abrir uma venda.|Para quando o cliente só pergunta "quanto custa?".|prod|
> *Aperte F10, ou abra Preço e estoque no menu do Balcão.|[data-a=prod]
> Escreva um pedaço do nome do produto.
> Veja o preço e o saldo na linha dele.
> Se o cliente quiser levar, toque em Vender na mesma linha.
# receber|receber|Receber de um cliente que comprou fiado|Ele pode pagar tudo ou só uma parte.|Deve R$ 150,00 e trouxe R$ 50,00: a dívida cai para R$ 100,00.|ir|conta||caixa
> *No menu, toque em Duplicatas a receber (no Balcão, Receber).|[data-a=ir][data-v=conta]
> Procure o nome do cliente e toque nele.|#cf
> Confira o que está marcado na lista. É isso que vai ser pago.
> Escreva quanto ele pagou. Vai pagar tudo? Toque em Valor total.|#main [data-a=tudo]
> Escolha se foi dinheiro, Pix, cartão ou cheque.
> Toque em Baixar recebimento. Pronto: a dívida diminuiu.|#main [data-a=receber]
! Quero tirar os juros|Marque "Dispensar juros" antes de receber.
! Recebi errado|Abra a aba Extrato, ache o pagamento e toque em Estornar. Diga o motivo e a dívida volta como era.
# parcelar|receber|Dividir uma dívida em parcelas|Quando o cliente não consegue pagar tudo de uma vez.|Devia R$ 300,00 hoje e combinou 3 vezes de R$ 100,00.|ir|conta||admin
> Em Duplicatas a receber, escolha o cliente.|#cf
> Marque as contas que entram no acordo.
> Toque em Reparcelar selecionadas.|#main [data-a=rep]
> Escolha em quantas vezes e o dia da primeira parcela.
> Confira os valores e confirme. As contas antigas saem e as parcelas novas aparecem.
# abrircaixa|caixa|Abrir o caixa|O primeiro passo do dia para quem recebe.|É contar as moedas da gaveta antes de abrir a porta da loja.|ir|caixa||caixa
> *No menu, toque em Caixa.|[data-a=ir][data-v=caixa]
> Conte o dinheiro que já está na gaveta.
> Toque em Abrir turno.|#main [data-a=abcx]
> Escreva o valor em Troco inicial e confirme.
! Já tem um turno aberto|Então é só trabalhar. Só abra outro depois de fechar esse.
# gaveta|caixa|Tirar ou colocar dinheiro na gaveta|Levar dinheiro para o cofre, pôr troco ou pagar uma conta pequena.|Se tirou da gaveta, anote. Assim o caixa bate no fim do dia.|ir|caixa||caixa
> *Abra o Caixa.|[data-a=ir][data-v=caixa]
> Toque em Retirar dinheiro, Colocar troco ou Pagar despesa.|#main [data-a=avu]
> Escreva o valor e para que foi.
> Toque em Confirmar. Fica anotado com a hora e o seu nome.|#dc [data-a=favu]
# fecharcaixa|caixa|Fechar o caixa|Conferir o dinheiro no fim do turno.|O sistema diz quanto deveria ter. Você conta quanto tem. Os dois números precisam ser iguais.|ir|caixa||caixa
> *Abra o Caixa.|[data-a=ir][data-v=caixa]
> Conte as notas e moedas da gaveta.
> Escreva o valor na coluna Contado. Se preferir, toque em Contar notas e o sistema soma para você.|#main [data-a=notas]
> Faça o mesmo com o Pix e os cartões, olhando o papel da maquininha.
> Veja a coluna Diferença. Zero quer dizer que está certo.
> Toque em Fechar turno.|#main [data-a=fecx]
! Não bateu|Conte de novo. Depois procure: faltou anotar uma retirada? Um troco saiu errado? Se não achar, escreva o que aconteceu e feche. A diferença fica registrada.
# encerrardia|caixa|Encerrar o dia|Fechar a loja no sistema, depois do último turno.|É apagar a luz e trancar a porta: depois disso, ninguém vende até amanhã.|ir|caixa|1|admin
> *Abra o Caixa.|[data-a=ir][data-v=caixa]
> Veja se todos os turnos estão fechados. Se tiver um aberto, feche primeiro.|#main [data-a=fecx]
> No quadro Caixa geral de hoje, toque em Encerrar o dia e confirme.|#main [data-a=dia]
! Encerrei sem querer|Um admin toca em Reabrir o dia, no mesmo lugar, e escreve o motivo. Só vale para o dia de hoje.
! Esqueci de encerrar ontem|Aparece um botão com a data do dia que ficou aberto. É só tocar nele.
# entregadepois|venda|Vender agora e entregar depois|O cliente paga hoje e recebe a mercadoria outro dia.|É guardar a compra com o nome do cliente até a hora de levar.|ir|venda
> *No menu, toque em Vender.|[data-a=ir][data-v=venda]
> Coloque o cliente e os produtos.|#ent
> Marque Entregar depois. No modo Gestão, em Operação, escolha "Venda com entrega futura".|#entd,#oper
> Receba e conclua como em qualquer venda. O estoque baixa na hora, para ninguém vender de novo o que já é do cliente.|#main [data-a=fim]
> Para separar a mercadoria, no modo Gestão, abra Montagem, em Entrega futura, e toque em Novo.
> Escolha a venda, a data e quanto vai nesta entrega. Pode entregar em partes. Toque em Montar entrega.|#main [data-a=mproc]
> Quando a mercadoria sair, abra essa entrega e toque em Expedir agora.
! O cliente desistiu|Se a entrega já foi montada, cancele a entrega primeiro. Depois devolva ou cancele a venda.
! Marquei a saída errado|Em Expedição, abra a entrega e toque em Desfazer a saída. Precisa de permissão para cancelar venda.
# novocliente|clientes|Cadastrar um cliente novo|Precisa de cadastro quem vai comprar fiado.|É escrever um nome novo na agenda.|kd|c|1
> *No menu, toque em Clientes.|[data-a=kd][data-v=c]
> Toque em Novo.|#main [data-a=knovo]
> Escreva o nome, o CPF e o telefone.|#kf_n
> Vai vender fiado? Abra a aba Cliente e preencha o Limite de Crédito.|#main .abas [data-v="1"]
> Toque em Salvar.|#main [data-a=ksalva]
! Não tenho todos os dados|Só o nome já serve para começar. O resto você completa outro dia.
# limite|clientes|Mudar o limite de fiado de um cliente|Quanto ele pode dever para a loja.|Limite R$ 500,00: quando a dívida chega lá, a próxima venda fiada pede liberação.|ir|conta|1
> Em Duplicatas a receber, escolha o cliente.|#cf
> Abra a aba Crédito.|#main [data-a=ab][data-v=cad]
> Mude o Limite de crédito e os Dias de atraso permitidos.
> Confira o valor na tela. Ele já vale para a próxima venda.
! O sistema não aceitou o limite|Limite muito alto só um admin da loja define. Peça para ele mudar.
# liberarcliente|clientes|Liberar um cliente por alguns dias|Ele tem dívida antiga ou passou do limite, mas você confia e quer vender.|É dar um crédito com data para acabar: até R$ 500,00, por 30 dias.|ir|conta|1|credito
> Em Duplicatas a receber, escolha o cliente.|#cf
> Abra a aba Crédito.|#main [data-a=ab][data-v=cad]
> Toque em Liberar este cliente.|#main [data-a=crlib]
> Escreva até quanto ele pode comprar, por quantos dias e o motivo.
> Toque em Liberar cliente. A equipe já pode vender para ele sem pedir a cada compra.
! Eu liberei e a venda ainda pede liberação|É de propósito. Quem libera o cliente não faz a venda: outra pessoa precisa vender.
! Quero parar antes|No mesmo lugar, toque em Encerrar agora.
# limitestodos|equipe|Definir o limite de todos os clientes|O sistema olha quanto cada um compra a prazo e sugere o limite.|Quem compra R$ 200,00 por mês fica com R$ 300,00 de limite.|eu||1|dono
> *Toque na sua letra, no alto da tela, à direita.|#quem
> Toque em Limites de crédito de todos. Só o admin master e os donos veem esse botão.|#pop [data-a=axlimites]
> Diga quantas vezes a média do mês o cliente pode dever, o maior limite e os dias de atraso.
> Toque em Ver como fica. Nada é gravado ainda.
> Leia os números. Se estiver bom, toque em Aplicar.
! Fiz e me arrependi|Abra de novo e toque em Desfazer a última. Os limites voltam como estavam.
! Mudei o limite de um cliente à mão|O sistema respeita. Quem você ajustou não muda junto com os outros.
# novoproduto|produtos|Cadastrar um produto novo|Para poder vender e controlar o estoque.|É dar nome e preço para a mercadoria antes de pôr na prateleira.|kd|p|1|estoque
> Antes, procure se ele já existe, para não ficar repetido.|[data-a=kd][data-v=p]
> Toque em Novo.|#main [data-a=knovo]
> Escreva o nome completo, com medida e marca.|#kf_n
> Escolha a categoria e a unidade: "sc - Saco", "m - Metro", "un - Unidade".|#kf_u
> Escreva o Preço de Venda.|#kf_pr
> Preencha a Reposição (mínimo), para o sistema avisar quando estiver acabando.
> Toque em Salvar.|#main [data-a=ksalva]
! O saldo está zero|É normal. O estoque aumenta quando você lança a nota da compra ou faz a contagem.
# unidade|produtos|Escolher a unidade certa|Saco, metro, peça, milheiro: como o produto é vendido.|Pergunte: "como o cliente pede?". "Me vê 10 sacos" é Saco. "Quero 3 metros" é Metro.|kd|p|1
> Abra Produtos e toque no produto.|[data-a=kd][data-v=p]
> Ache o campo Unidade Comercial.|#kf_u
> Escolha na lista. Cada sigla vem com o nome ao lado: "mil - Milheiro, 1.000 unidades".|#kf_u
> Toque em Salvar.|#main [data-a=ksalva]
! Não achei a minha unidade|Abra Todas as funções, Cadastros, Unidade. Toque em Novo, escreva a sigla e o nome, e salve. Ela já aparece na lista.
! O produto já tem saldo|Cuidado: 10 caixas não viram 10 peças sozinhas. Depois de trocar a unidade, faça a contagem.
# mudarpreco|produtos|Mudar o preço de um produto|O preço novo vale para as próximas vendas.|Vendas já feitas não mudam.|kd|p|1|estoque
> Abra Produtos e procure pelo nome.|#kdq
> Toque no produto.
> Mude o Preço de Venda. A margem é calculada na hora.|#kf_pr
> Toque em Salvar.|#main [data-a=ksalva]
> Imprima a etiqueta nova, para o preço da prateleira ficar igual.|#main [data-a=ketq]
# etiqueta|produtos|Imprimir etiqueta de prateleira|O papelzinho com nome e preço.||esq|e|1
> *Abra Estoque e toque na aba Etiquetas e preços.|#main .abas [data-v=e]
> Marque os produtos que você quer.
> Toque em Imprimir.|#main [data-a=impr]
> Na janela da impressora, confira e confirme.
# verestoque|estoque|Saber o que tem na loja|E o que está acabando.|É olhar a prateleira sem sair do lugar.|esq|p|1
> *No menu, toque em Estoque.|[data-a=ir][data-v=estoque]
> Olhe os quadros no alto: Saldo negativo e Abaixo do mínimo pedem atenção.
> Use a busca para achar um produto só.
> Toque em Ver o que comprar para ter a lista de compras pronta.|#main [data-a=rel]
! O que é saldo negativo?|É quando saiu mais do que entrou, como -3. Quase sempre alguém esqueceu de lançar uma compra.
# movimentos|estoque|Descobrir por que o saldo está errado|Ver cada entrada e saída de um produto.|É como olhar o extrato do banco para achar um gasto estranho.|esq|m|1
> *Abra Estoque e toque na aba Movimentos.|#main .abas [data-v=m]
> Escolha o produto.
> Leia de cima para baixo: cada linha diz o que aconteceu, quando e quem fez.
> Achou uma perda ou acerto errado? Toque em Estornar nessa linha.
# contar|estoque|Contar a prateleira e acertar o saldo|Conte um pedaço da loja por vez.|É melhor contar um corredor por dia do que a loja toda uma vez por ano.|esq|c|1
> *Abra Estoque e toque na aba Contagem.|#main .abas [data-v=c]
> Escolha o que contar: um setor, ou só os produtos com saldo negativo.
> Conte com a mão e escreva o número na coluna Contado.
> Não contou algum? Deixe em branco. Ele não muda.
> Toque em Conferir e veja as diferenças.|#main [data-a=cgc]
> Escreva o motivo e grave. O saldo passa a ser o que você contou.|#main [data-a=cgf]
# perda|estoque|Anotar uma perda ou uso na loja|Quebrou, molhou, venceu ou foi usado aqui mesmo.|O saco que rasgou na descarga.|esq|p|1
> Abra Estoque e toque em Lançar perda ou saída.|#main [data-a=acer]
> Escolha o produto e o tipo: Perda ou quebra, Uso na loja, Outra saída.
> Escreva a quantidade e o motivo.
> Veja o Saldo depois e toque em Lançar.|#dc [data-a=facer]
# chegou|compras|Chegou mercadoria: dar entrada na nota|O produto entra no estoque e a duplicata a pagar é criada.|É conferir a entrega do caminhão com o papel na mão.|ir|nota|1
> *No menu, toque em Chegou mercadoria.|[data-a=ir][data-v=nota]
> Tem o arquivo da nota? Toque em Abrir arquivo XML. Ele vem no email do fornecedor.|#main [data-a=simu]
> Só tem o papel? Toque em Digitar uma nota.|#main [data-a=axnota]
> Em cada linha, confira se o produto da nota é mesmo o produto da sua loja. Se faltar, escolha na lista.|#main [data-a=ligar]
> Confira quantas unidades vêm em cada embalagem. A coluna Entra mostra quanto vai para o estoque.
> Olhe o preço. Se o custo subiu, toque em Manter as margens de antes.|#main [data-a=mant]
> Toque em Lançar nota.|#main [data-a=lancar]
! O botão Lançar nota está apagado|Ainda falta ligar algum produto, ou existe um aviso para conferir na lista. Se a quantidade está certa e o custo antigo é que estava errado, um admin toca em O custo antigo está errado.
! Lancei errado|Abra a nota e toque em Estornar. Ela volta para a conferência.
# oquecomprar|compras|Saber o que comprar|A lista dos produtos que estão acabando.|É a lista do mercado feita sozinha.|rel|rep|1
> *Abra Estoque e toque em Ver o que comprar.|#main [data-a=rel]
> A coluna Comprar mostra quanto pedir, para 3 semanas de venda.
> Baixe a planilha ou imprima para mandar ao fornecedor.|#main [data-a=rcsv]
! Um produto não aparece|Só entram os que têm Reposição (mínimo) no cadastro. E quem está com saldo negativo precisa ser contado antes.
# novaconta|pagar|Anotar uma conta da loja|Luz, água, aluguel, salário.|Anote no dia em que ela chega. O sistema lembra você antes de vencer.|novac||1
> *No menu, toque em Duplicatas a pagar.|[data-a=ir][data-v=pagar]
> *Toque em Lançar conta.|#main [data-a=novac],#main [data-a=finnova]
> Escreva o nome da conta, o valor e o dia de pagar.
> É igual todo mês? Em Quantas vezes, escolha Todo mês. O sistema lança sozinho até você parar.
> Tem o boleto? Guarde uma foto junto da conta.
> Toque em Lançar conta.
! O aluguel mudou de valor|Toque no nome da conta e em Mudar. Marque para valer também nos próximos meses.
# pagar|pagar|Marcar que uma conta foi paga|O sistema anota. O pagamento em si você faz no banco.||ir|pagar|1
> *No menu, toque em Duplicatas a pagar.|[data-a=ir][data-v=pagar]
> Ache a conta e toque em Pagar, na mesma linha.|#main [data-a=pag1],#main [data-a=finpg]
> Escolha de onde o dinheiro saiu: banco, cofre ou caixa.
> Teve juros ou desconto? Mude o valor pago.
> Toque em Confirmar pagamento.
! Só tenho uma parte do dinheiro|Marque Pagar só uma parte e diga quando paga o resto.
! Aparece Pedir aprovação no lugar de Pagar|O valor passa do que você paga sozinho. Toque ali e um admin responde.
! Quero pagar várias juntas|Marque cada uma na lista e toque em Pagar escolhidas.
! Marquei a conta errada|Abra a aba Pagas, ache a conta e toque em Estornar.
# notafiscal|pagar|Nota fiscal|Por enquanto, a nota não sai pelo Axis Manager.|É como uma linha de telefone nova: precisa ser ligada pela empresa antes de usar.|ir|fiscal|1
> Continue fazendo as notas do jeito que a loja faz hoje.
> Para ligar aqui, é preciso contratar um serviço de nota fiscal e ter o certificado digital da loja.
> Fale com o contador. Ele sabe o que pedir.
# relatorio|relatorios|Abrir e entender um relatório|São listas prontas que respondem perguntas.|"Quem me deve?" "O que mais vende?" "Quanto sobrou?"|ir|rel|1
> *No menu, toque em Relatórios.|[data-a=ir][data-v=rel]
> Leia os nomes e toque no que você quer saber.
> Quer outro período? Toque em Filtros e ordem.|#main [data-a=rfil]
> Toque no nome de uma coluna para pôr em ordem: do maior para o menor.|#main [data-a=rord]
> Quer guardar? Toque em Baixar planilha ou em Imprimir.|#main [data-a=rcsv]
> Usa sempre o mesmo? Toque na estrela. Ele fica em Meus relatórios.|#main [data-a=rfav]
# inicio|relatorios|Entender a tela Início|Os números que mostram a saúde da loja.|É como o painel do carro: uma olhada e você sabe se está tudo bem.|ir|painel|1
> O número grande no alto é quanto a loja vendeu hoje.
> No mês mostra o total do mês e compara com o mês passado.
> Margem do mês mostra quanto você ganhou em cima do custo.
> A receber é o que os clientes devem. A pagar é o que a loja deve.
> Estoque para conferir são produtos com saldo errado ou acabando.
> Em cada quadro, toque em Abrir para ver a lista completa.
# liberar|equipe|Aprovar um pedido de liberação|Um vendedor pediu para passar do limite.|É o vendedor perguntando "posso vender?" e você respondendo sim ou não.|ir|painel|1|credito
> *Quando alguém pede, aparece um aviso no alto da tela. Toque em Ver pedido. Se fechou o aviso, vá ao Início.|[data-a=ir][data-v=painel]
> Leia quem pediu, para qual cliente e por quê.
> Toque em Liberar para a venda ser concluída.|#main [data-a=lib]
> Ou toque em Recusar. A venda fica guardada em espera.|#main [data-a=neglib]
! Eu pedi e estou esperando|A resposta chega sozinha, no alto da sua tela. Não precisa sair do lugar.
! O mesmo cliente pede toda hora|Libere o cliente por alguns dias, na aba Crédito da conta dele.
! Eu fiz o pedido e não consigo aprovar|É de propósito. Outra pessoa precisa aprovar, para a loja ficar mais segura.
# novousuario|equipe|Dar acesso para uma pessoa nova|Cada pessoa entra com o próprio nome e a própria senha.|É dar uma chave da loja: cada um tem a sua.|equipe|pessoas|1|admin
> *No menu, abra Equipe. Só os admins veem essa parte.|[data-a=equipe][data-v=pessoas]
> Toque em Adicionar pessoa.|#main [data-a=eqadd]
> Escreva o nome e o email, e escolha o perfil. O quadro mostra o que a pessoa vai poder e o que não vai.
> Se precisar, marque algo além do perfil, como operar o caixa.
> Toque em Criar convite e envie o link pelo WhatsApp ou por email. A pessoa abre o link e cria a própria senha.
! O link venceu|Ele vale por 48 horas. Na lista, toque no convite e depois em Fazer outro link.
! Toquei em Enviar por email e nada abriu|Este aparelho não tem um programa de email. Toque em Copiar o link e cole na mensagem.
! Mandei para a pessoa errada|Toque no convite e em Cancelar o convite. O link para de funcionar na hora.
! O perfil Admin está apagado|Só o admin master e os donos criam outros admins.
# acessos|equipe|Mudar o que uma pessoa pode fazer|Impedir vendas, esconder totais, liberar o caixa e outros.|O perfil é o uniforme: todo atendente começa igual. O ajuste é a exceção de uma pessoa.|equipe|pessoas|1|admin
> *Abra Equipe e toque no nome da pessoa.|[data-a=equipe][data-v=pessoas]
> Em cada linha, deixe em Padrão, ou escolha Liberar ou Impedir.
> Quer esconder o total de vendas, a margem e o vencido? Use o atalho Esconder todos os valores.
> Se for só por um tempo, preencha Vale até. Depois da data, volta ao padrão sozinho.
> Confira a faixa no pé da tela e toque em Salvar. Vale na hora.
! O botão Liberar está apagado|Você só libera o que o seu próprio acesso também tem.
! Quero ver como ficou|Toque em Ver como, no alto da ficha.
! Quem mudou isto?|Em Equipe, abra Histórico. Cada mudança fica com autor, dia e hora.
# sairequipe|equipe|Uma pessoa saiu da loja ou de férias|Bloquear, desbloquear ou excluir.|Bloquear é guardar a chave na gaveta. Excluir é jogar a chave fora.|equipe|pessoas|1|admin
> *Abra Equipe e toque no nome da pessoa.|[data-a=equipe][data-v=pessoas]
> Para um tempo, toque em Bloquear. Em até um minuto ela sai do sistema.
> Para sempre, toque em Excluir e escreva o nome para confirmar.
! E as vendas que ela fez?|Continuam guardadas, com o nome dela.
! Bloqueei sem querer|Toque em Desbloquear. O acesso volta igual.
# limiteaxia|equipe|Definir quem usa a Axia e quanto|Um limite por dia e outro por semana.|É como a franquia de internet do celular.|equipe|axia|1|admin
> *Abra Equipe e depois Axia.|[data-a=equipe][data-v=axia]
> Ligue ou desligue a Axia na linha de cada pessoa.
> Toque em Mudar limites para escolher quanto a pessoa usa por dia e por semana.
> O teto da loja vale por cima de todos os limites. Só o admin master e os donos mudam.
! O que é um token?|É o tanto que a Axia lê e escreve. Uma pergunta comum gasta alguns milhares.
! Acabou o limite de alguém|A pessoa toca em Pedir mais e o pedido chega em Equipe, Pedidos.
# vercomo|equipe|Ver o sistema como outra pessoa|Para conferir o que ela vê antes de entregar o acesso.|É olhar pela janela dela, sem mexer em nada.|equipe|pessoas|1|admin
> *Abra Equipe e toque no nome da pessoa.|[data-a=equipe][data-v=pessoas]
> Toque em Ver como. A tela muda para a visão dela.
> Ande pelo sistema. Nada do que você fizer é gravado.
> Toque em Sair desta visão para voltar.
# pediracesso|equipe|Pedir um acesso que eu não tenho|Um botão não aparece ou uma parte está fechada.|É pedir a chave de uma sala.|eu||
> *Toque na sua letra, no alto da tela, à direita.|#quem
> Toque em Pedir um acesso.|#pop [data-a=axpede]
> Escolha o que você precisa, escreva para quê e envie.
> A resposta aparece sozinha na sua tela.
! Sou admin e não vejo esse botão|Quem é admin pede direto para o admin master ou para um dono.
# duasetapas|equipe|Entrar com duas etapas|Além da senha, um código do celular.|É como o banco, que pede o cartão e a senha.|eu||
> *Toque na sua letra, no alto da tela, à direita.|#quem
> Toque em Entrar com duas etapas.|#pop [data-a=ax2f]
> Instale no celular o Google Authenticator ou outro aplicativo de códigos, e aponte para o desenho da tela.
> Digite os 6 números que aparecerem e toque em Ligar.
! Para que mais serve?|Com a trava de aparelho ligada, o código do celular deixa você entrar por um aparelho novo sem esperar ninguém.
! Troquei ou perdi o celular|Peça a um admin para tocar em Zerar duas etapas, na sua ficha em Equipe.
! O código não funciona|Ele muda a cada 30 segundos. Espere o próximo, e veja se a hora do celular está certa.
# liberaaparelho|equipe|Liberar um aparelho novo|Alguém entrou por um computador ou celular que o Axis não conhece.|É olhar pelo olho mágico antes de abrir a porta.|equipe|pedidos|1|admin
> *Abra Equipe e depois Pedidos.|[data-a=equipe][data-v=pedidos]
> Fale com a pessoa e pergunte o número que aparece na tela dela.
> O número é igual ao do pedido? Toque em Só hoje ou em Sempre. A tela dela abre sozinha.
> A pessoa não está tentando entrar? Toque em Recusar e escolha Recusar e bloquear a conta.
! Bloqueei a conta. E agora?|Alguém descobriu a senha da pessoa. Desbloqueie na ficha dela e toque em Link de senha nova.
! Não posso aprovar o meu aparelho|É de propósito. Outro admin libera, ou você usa as duas etapas e entra com o código do celular.
! O computador do balcão é usado por todos|Em Equipe, Aparelhos, abra o computador e toque em É da loja. Ninguém mais espera nele.
# aparelhonovo|equipe|O Axis diz que o meu aparelho é novo|A senha está certa, mas falta alguém liberar.|É como chegar em uma casa nova: alguém precisa abrir para você.|eu||
> Ligue para um admin da loja e diga o número que está na tela.
> Espere sem fechar. Quando ele liberar, a tela abre sozinha.
! Sempre entrei por aqui|Limpar os dados do navegador, ou usar a janela anônima, faz o aparelho voltar a ser novo.
! Não quero esperar da próxima vez|Ligue as duas etapas na sua conta. Com o código do celular, você mesmo libera.
! Diz que o aparelho foi recusado|Fale com um admin. Ele pode liberar em Equipe, Aparelhos.
# ligatrava|equipe|Ligar a trava de aparelho novo|Para ninguém entrar só com uma senha roubada.|É trocar a porta: quem já tem a chave continua entrando.|equipe|aparelhos|1|dono
> *Abra Equipe e depois Aparelhos. Por uma semana, deixe o Axis só anotando.|[data-a=equipe][data-v=aparelhos]
> Confira a lista. Não conhece um aparelho? Toque nele e recuse.
> Ligue as duas etapas na sua conta. É o que deixa você entrar por um aparelho novo.
> Crie o código de emergência em Equipe, Perfis, e deixe com um dono.
> Volte em Aparelhos e ligue a chave Trava de aparelho novo.
! Quem vai ficar de fora?|A tela mostra o nome de quem ainda não tem aparelho liberado. Essa pessoa espera a liberação na próxima entrada.
! Deu confusão|Desligue a chave. Tudo volta a ser como antes na hora, menos para quem foi recusado.
# sumiuaparelho|equipe|Perdi ou roubaram um aparelho|Feche a entrada por ele agora.|É trocar o segredo do cofre.|equipe|aparelhos|1|admin
> *Abra Equipe e depois Aparelhos.|[data-a=equipe][data-v=aparelhos]
> Toque no aparelho e depois em Bloquear aparelho. Só o admin master e os donos veem esse botão.
> Quem estava com ele aberto sai em até um minuto.
! O aparelho era da pessoa, e não da loja|Toque em Tirar, ao lado do nome dela. Depois mande um link de senha nova.
# emergencia|equipe|O admin master perdeu o acesso|Um dono assume com o código de emergência.|É a chave reserva guardada no cofre.|equipe|perfis|1|dono
> *Um dono abre Equipe e depois Perfis.|[data-a=equipe][data-v=perfis]
> Toque em Usar código de emergência e escreva o código guardado.
> Pronto: o dono vira admin master, e os outros admins são avisados.
! Ainda não temos o código|O admin master cria em Equipe, Perfis. Imprima e deixe com um dono, fora do computador.
# trocar|equipe|Trocar de pessoa no computador|Para cada venda ficar no nome certo.|É como passar o crachá.|eu|
> *Toque na sua letra, no alto da tela, à direita.|#quem
> Toque em Sair.|#pop [data-a=sai]
> A outra pessoa entra com o email e a senha dela.
# config|equipe|Mudar uma regra da loja|Juros, comissão, o que a venda pergunta.|É o quadro de luz da loja: mexa com calma, porque muda tudo.|mod|cfg|1|dono
> *No menu, toque em Configurações.|[data-a=mod][data-v=cfg]
> Escolha a aba do assunto. Juros ficam em Recebimento.
> Não sabe o que é um campo? Toque no (i) do lado dele.
> Mude só o que você entende e toque em Salvar.|#main [data-a=msalva]
# comissao|equipe|Definir e ver a comissão|Quanto cada vendedor ganha pelo que vendeu.|Comissão de 2: em uma venda de R$ 1.000,00 ele ganha R$ 20,00.|mod|cat|1
> *Abra Categoria, no menu de produtos.|[data-a=mod][data-v=cat]
> Toque em uma categoria e escreva a Comissão à Vista e a Comissão a Prazo.|#mf_cav
> Toque em Salvar. Vale para as próximas vendas. As antigas não mudam.|#main [data-a=msalva]
> Para ver quanto cada um ganhou, abra o relatório Comissão.
! Quero outra regra|Em Configurações, no campo Comissão vem de, dá para trocar por Produto, Funcionário ou Geral.
! A comissão aparece zero|A venda é antiga, de antes desta mudança, ou o percentual ainda não foi preenchido.
# aparencia|aparelho|Deixar a tela do meu jeito|Cor, letra, ícones, gráficos, movimento e tabelas.|É como arrumar a sua mesa de trabalho: cada um gosta de um jeito.|apa|
> *Toque na sua letra, no alto da tela, à direita, e depois em Aparência.|#quem
> Em Prontos, toque em um visual que você gostou. A tela muda na hora.|#main .avg
> Quer mudar só uma coisa? Toque na aba dela: Cores, Letras, Ícones, Gráficos.|#main .abas
> A letra está pequena? Na aba Letras, toque no + até ficar boa.|#main .abas [data-v=letra]
> As linhas da tabela estão muito juntas? Na aba Tabelas, mude a altura.|#main .abas [data-v=tab]
> Olhe o quadro "Como está ficando" para conferir.|#main .avv
! Estraguei tudo|Toque em "Voltar ao de fábrica", no alto. A tela fica como veio, e nenhum dado da loja muda.
! Quero igual no outro computador|Na aba Prontos, toque em "Copiar o código". No outro computador, toque em "Colar um código".
! Mudou para os outros também?|Não. Cada pessoa tem o seu visual, e ele fica só neste aparelho.
# celular|aparelho|Usar no celular|Fica igual a um aplicativo.||eu|
> Abra o Axis Manager no navegador do celular.
> No Android, abra o menu do Chrome (três pontinhos) e toque em Instalar aplicativo.
> No iPhone, abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início.
> Pronto: o desenho do Axis Manager aparece junto dos outros aplicativos.
# acharfuncao|aparelho|Achar qualquer coisa no sistema|Quando você não sabe onde fica.|É como perguntar "onde fica?" para alguém da loja.|pal|
> *Toque em Buscar em tudo, no alto da tela.|#abre
> Escreva um pedaço do nome: um cliente, um produto ou uma tarefa.
> Toque no que apareceu.
> Prefere ver a lista inteira? No modo Gestão, toque em Todas as funções.|[data-a=mapa]
# usarajuda|aparelho|Como pedir explicação de qualquer coisa|Quatro jeitos, escolha o mais fácil.|É como ter alguém do lado para perguntar.|aut|
> Viu um (i)? Toque nele. Abre uma explicação curta.
> No menu e nos botões, clique com o botão direito do mouse e escolha Informações. No celular, segure o dedo.
> Toque em "O que é isto?", no alto da tela, e depois em qualquer coisa.|#oque
> Está escrevendo em um campo? Aperte a tecla F1.
> Quer mais? Dentro da explicação, toque em Ver passo a passo.
# atalhorapido|aparelho|Criar um atalho rápido|Deixe no alto da tela o que você mais usa, com uma tecla só sua.|É como deixar no balcão as ferramentas do dia a dia.|ir|venda
> Clique em Atalho rápido, no alto da tela. Se já tiver um, clique no mais ao lado dele.|.qk .qm
> Procure a ação na lista e clique nela. Ela já aparece no alto.|#rl
> Quer uma tecla? Clique em Criar tecla e aperte uma letra.|#rm
> Pronto: aperte Alt junto com a letra, de qualquer tela.
! Quantos posso ter?|Três na Gestão e três no Balcão. Cada pessoa tem os seus, neste computador.
! No celular não aparece|O atalho rápido é do computador. No celular, o menu já fica embaixo.
# usaria|aparelho|Perguntar ao assistente|Você escreve e ele procura a resposta nos dados da loja.|É como perguntar para um funcionário que conhece todos os papéis.|ia|||axia
> *Toque em Assistente. O campo de escrever aparece embaixo, no meio da tela.|#perg
> Escreva a pergunta do seu jeito, como em uma mensagem, ou toque em uma pergunta pronta.
> Aperte Enter ou toque na seta.|#iaenv
> Leia a resposta. Para saber de onde veio o número, toque em Por que assim?
> Para fechar, toque no X ou fora da conversa. Ela continua lá quando você voltar.
! O que é a Axia?|É o nome do assistente. A bolinha de vidro no canto é ela: toque para perguntar.
! Não achei o Assistente|Ele aparece quando um dono liga e o seu acesso inclui a Axia. Peça a um admin.
! Apareceu que a minha cota acabou|Cada pessoa tem um limite por dia e outro por semana. O dia vira à meia-noite e a semana, na segunda-feira. Se precisar antes, toque em Pedir mais: o pedido vai para um admin.
! Ele pode mudar alguma coisa?|Não. Ele só consulta. Quem grava é sempre você.
# seminternet|problemas|A internet caiu|O que fazer enquanto não volta.|É como o telefone sem sinal: não adianta falar, espere voltar.|ir|venda
> Veja se outros sites abrem. Se não abrem, o problema é a internet.
> Desligue o aparelho da internet da tomada, conte até 10 e ligue de novo.
> Enquanto isso, anote as vendas em um papel.
> Quando voltar, confira em Vendas feitas se a última venda foi gravada, antes de fazer de novo.|[data-a=vhj]
! Apareceu "não sei se gravou"|A internet caiu bem na hora. Confira a lista antes de repetir, para não lançar duas vezes.
# engano|problemas|Fiz uma coisa errada. E agora?|Calma: quase tudo tem volta.|Nada se perde. O sistema guarda o que era antes, e quem mudou.|vhj|
> Apareceu Desfazer embaixo da tela? Toque nele. É o jeito mais rápido.
> Foi uma venda? Abra Vendas feitas, toque nela e use Reabrir para corrigir.|[data-a=vhj]
> Foi um pagamento de cliente? Em Duplicatas a receber, aba Extrato, toque em Estornar.
> Foi uma conta da loja? Em Duplicatas a pagar, aba Pagas, toque em Estornar.
> Foi no estoque? Em Estoque, aba Movimentos, toque em Estornar.
# apagado|problemas|Um botão está apagado e não funciona|Falta alguma coisa antes dele.|É como a porta do elevador: só abre quando ele chega no andar.|aut|
> Olhe se ficou algum campo em branco na tela.
> Olhe se aparece uma frase em vermelho ou amarelo. Ela diz o que falta.
> Clique com o botão direito no botão e leia para que ele serve.
> Se ainda não funcionar, o seu acesso pode não incluir isto. Toque na sua letra, no alto, e em Pedir um acesso.
# senha|problemas|Esqueci a senha|Ou o sistema não deixa entrar.||aut|
> Veja se a tecla Caps Lock está ligada. Ela deixa todas as letras grandes.
> Toque no desenho do olho para ver o que você escreveu.
> Ainda não entrou? Peça a um admin da loja um link de senha nova. Ele faz isso em Equipe, na sua ficha.
! A senha nova não foi aceita|Ela precisa de 8 caracteres ou mais, com letra maiúscula, letra minúscula, número e um caractere especial, como ! ou @. A lista embaixo do campo mostra o que falta.
# logo|aparelho|Colocar a logo da loja|Ela aparece no alto da tela para toda a equipe.|É como pôr a placa na frente da loja.|apa|
> Tenha o arquivo da logo no computador. Serve PNG, SVG ou PDF.
> Em Aparência, toque em Logo da loja.
> Toque em Colocar a logo da loja e escolha o arquivo.|[data-a=lgarq]
> Olhe como ficou no claro e no escuro. Gostou? Toque em Usar esta logo.|[data-a=lgusa]
# previsao|financeiro|Ver se vai faltar dinheiro|A previsão dos próximos 7, 30 ou 90 dias.|É como saber que vai chover antes de sair de casa.|fin|resumo|1
> *No menu, abra Visão do dinheiro.|[data-a=fin][data-v=resumo]
> Leia a frase do alto. Ela já diz se vai faltar e em que dia.
> No gráfico, a linha mostra quanto dinheiro vai sobrar em cada dia.
> Vai faltar? Marque uma conta em "E se adiar uma conta?" e veja como fica. Nada muda de verdade.
> Toque em 7, 30 ou 90 dias para ver mais perto ou mais longe.|#main [data-a=finpz]
! O número não bate com o banco|Abra Contas bancárias e toque em Conferir saldo.
! As vendas de amanhã entram na conta?|Entram depois de algumas semanas de uso, pela média de cada dia da semana.
# contasbanco|financeiro|Cadastrar os bancos da loja|Para o sistema saber quanto dinheiro existe.|É como anotar quanto tem em cada bolso.|fin|bancos|1
> *No menu, abra Contas bancárias.|[data-a=fin][data-v=bancos]
> Toque em Cadastrar conta.|#main [data-a=finbco]
> Escreva o nome do banco e os últimos números da conta.
> Escreva o saldo que aparece agora no aplicativo do banco.
> É a conta que recebe o Pix das vendas? Marque a caixinha. O saldo passa a subir sozinho.
> Toque em Guardar.
! Preciso pôr a senha do banco?|Não. O Axis nunca pede senha de banco e não mexe no dinheiro.
# conferirsaldo|financeiro|Conferir o saldo com o banco|Uma vez por semana já ajuda muito.|É contar o dinheiro da gaveta, só que do banco.|fin|bancos|1
> *No menu, abra Contas bancárias.|[data-a=fin][data-v=bancos]
> Toque no banco e em Conferir saldo.|#main [data-a=finconf]
> Abra o aplicativo do banco e escreva o saldo que está lá.
> Bateu? Pronto. Não bateu? O sistema mostra a diferença.
! O que costuma dar diferença?|Tarifa do banco, um Pix que ninguém anotou ou uma conta paga e não marcada.
# movimentobanco|financeiro|Anotar tarifa, transferência ou depósito|Dinheiro que mudou de lugar.|Tirou R$ 500,00 do caixa e pôs no banco.|fin|bancos|1
> *No menu, abra Contas bancárias.|[data-a=fin][data-v=bancos]
> Toque em Lançar movimento.|#main [data-a=finmov]
> Escolha o que aconteceu e de onde o dinheiro saiu ou entrou.
> Escreva o valor e toque em Lançar.
! Lancei errado|No extrato, toque em Estornar. O lançamento fica riscado, com o motivo.
# cobrar|financeiro|Cobrar quem está atrasado|A lista já vem na ordem certa.|É ligar primeiro para quem deve mais e há mais tempo.|fin|cobranca|1
> *No menu, abra Cobrança.|[data-a=fin][data-v=cobranca]
> Toque em Cobrar no primeiro da lista.|#main [data-a=fincob]
> Leia a mensagem pronta. Mude se quiser e toque em Copiar mensagem, ou em Abrir no WhatsApp.
> Depois de falar com o cliente, toque em Registrar o contato e diga o que ele respondeu.
> Ele prometeu um dia? Escreva a data. O cliente some da lista e volta se não pagar.
! Ele diz que já pagou|Confira no extrato do banco. Se pagou, toque em Recebi no banco.
! A mensagem vai sozinha?|Não. Só vai quando você envia.
# recebernobanco|financeiro|O cliente pagou direto no banco|Pix ou boleto que não passou pelo caixa.|O cliente mandou o comprovante pelo WhatsApp.|fin|cobranca|1
> *No menu, abra Cobrança.|[data-a=fin][data-v=cobranca]
> Toque no nome do cliente e em Recebi no banco.
> Confira no banco se o dinheiro caiu. Comprovante sozinho não vale.
> Escolha o banco, escreva quanto entrou e confirme.
! Ele pagou só uma parte|Escreva o valor que entrou. O resto continua na conta dele.
# dividasantigas|financeiro|Conferir as dívidas do sistema antigo|Antes de cobrar, veja se ainda valem.|É olhar a caderneta velha e riscar o que já foi pago.|fin|cobranca|1
> *No menu, abra Cobrança.|[data-a=fin][data-v=cobranca]
> Ache Dívidas antigas a conferir e toque em Conferir.|#main [data-a=finck]
> Marque as que ainda valem e confirme. Elas entram na cobrança.
> Já foram pagas? Marque, escolha "As marcadas já foram pagas" e escreva o motivo.
# pediraprovacao|financeiro|Pagar uma conta acima do meu limite|Um admin precisa dizer sim.|É mostrar o boleto para o dono antes de pagar.|ir|pagar|1|contas
> *No menu, toque em Duplicatas a pagar.|[data-a=ir][data-v=pagar]
> Na conta, toque em Pedir aprovação.|#main [data-a=finpe]
> Escreva um recado, se quiser, e envie.
> Quando o admin aprovar, o botão Pagar aparece na mesma linha.
! Quanto eu posso pagar sozinho?|O valor está na sua ficha. Só um admin muda.
# aprovarpagamento|financeiro|Aprovar um pagamento|Alguém pediu para pagar uma conta alta.|É assinar o cheque que o Financeiro preencheu.|fin|resumo|1|admin&contas2
> *Quando alguém pede, o sino mostra um aviso. Abra Visão do dinheiro.|[data-a=fin][data-v=resumo]
> Em pendências para resolver, toque no nome da conta para ver o boleto e o histórico.
> Toque em Aprovar, ou em Recusar e diga o motivo.
! Aprovei. Já foi pago?|Ainda não. Quem pediu paga e marca a conta.
# pixfornecedor|financeiro|Trocar o Pix de um fornecedor|Uma pessoa muda e outra confere.|Um golpe comum é o email falso dizendo "mudamos de conta".|ir|pagar|1|contas
> *No menu, toque em Duplicatas a pagar.|[data-a=ir][data-v=pagar]
> Toque no nome da conta e em Para onde pagar.
> Escreva a chave Pix e o nome que aparece no banco.
> Um admin liga para o fornecedor, no telefone de sempre, e toca em Está certo.
! Enquanto isso, qual Pix vale?|O de antes. O novo aparece com a palavra conferir.
# minhaescala|rh|Ver a minha escala e as minhas férias|Os dias em que você trabalha.|É a folha da escala, só com o seu nome.|meu||
> *Toque na sua letra, no alto da tela, e em Minha escala e férias.|#quem
> A primeira frase já diz o seu horário de hoje.
> Embaixo, veja as próximas semanas e até quando tirar as férias.
! Não aparece nada|O RH ainda não publicou a semana, ou não ligou o seu usuário à sua ficha.
! Outras pessoas veem o meu salário?|Só quem cuida da folha. E o sistema anota quem olhou.
# escala|rh|Montar a escala da semana|A semana já vem pronta. Você muda só o que foge.|É a folha do mural, sem precisar escrever tudo de novo.|rh|escala|1
> *No menu, abra Escala.|[data-a=rh][data-v=escala]
> Toque no dia de uma pessoa e escolha o turno ou a folga.|#main [data-a=rhdia]
> Toque em Guardar escala, no pé da tela.
> Está certa? Toque em Publicar semana. Cada pessoa vê os próprios dias.|#main [data-a=rhpub]
! Apareceu um aviso de horas|A pessoa passou do limite da semana. Mude um turno, ou publique assim mesmo com o seu nome.
! O horário dela mudou para sempre|Abra a ficha da pessoa e mude a Semana de costume.
! Preciso de um horário novo|Toque em Turnos e regras e em Criar turno.
# ausencia|rh|Registrar falta, atestado ou licença|A escala e a folha se ajustam sozinhas.|A pessoa ligou avisando que está doente.|rh|hoje|1
> *No menu, abra Hoje na loja.|[data-a=rh][data-v=hoje]
> Toque em Registrar ausência.|#main [data-a=rhaus]
> Escolha a pessoa, o tipo e os dias.
> É atestado? Tire uma foto do papel e guarde junto.
> Toque em Registrar.
! Escrevo a doença?|Não. Isso é particular da pessoa. A foto já fica protegida.
! Registrei errado|Abra a ficha da pessoa e, em Ausências, toque em Tirar.
# fichafunc|rh|Criar a ficha de um funcionário|Cada pessoa da equipe tem uma.|É a pasta do funcionário, no computador.|rh|pessoas|1
> *No menu, abra Funcionários.|[data-a=rh][data-v=pessoas]
> Toque em Adicionar funcionário.|#main [data-a=rhnovo]
> Já trabalha na loja? Deixe a primeira opção marcada.
> Escolha o usuário dela no Axis, se já tiver. Assim ela vê a própria escala.
> Escreva nome, cargo e o dia da admissão, e toque em Criar ficha.
> Na ficha, defina a Semana de costume e guarde os documentos.
! Férias antigas aparecem como atrasadas|Na ficha, toque em Já foram tiradas.
# admissao|rh|Contratar uma pessoa|O sistema lembra cada passo e o prazo.|É a lista de tarefas presa na porta da geladeira.|rh|pessoas|1
> *No menu, abra Funcionários.|[data-a=rh][data-v=pessoas]
> Toque em Adicionar funcionário e escolha Está entrando agora.|#main [data-a=rhnovo]
> Escreva os dados e o dia em que a pessoa começa.
> A ficha mostra os passos: documentos, exame, contador, contrato. Marque cada um quando terminar.
> Vai usar o sistema? Toque em Pedir acesso. Um admin cria o convite.
! Quem pode convidar alguém para o RH?|Só o admin master, ou um admin que também vê salários.
# feriasrh|rh|Marcar férias|Veja quem precisa tirar logo.|Depois do limite, a loja paga os dias em dobro.|rh|ferias|1
> *No menu, abra Férias.|[data-a=rh][data-v=ferias]
> A lista começa por quem tem o prazo mais perto. Toque em Marcar.|#main [data-a=rhfer]
> Escolha o primeiro dia e quantos dias.
> Apareceu um aviso? Leia e ajuste. Se for isso mesmo, toque de novo.
> Entregue o aviso para a pessoa assinar e toque em Entreguei o aviso.
! Posso dividir?|Sim, em até três partes. Uma delas precisa ter 14 dias ou mais.
! Quem calcula o pagamento?|O contador.
# folhames|rh|Fechar a folha do mês|Você confere, o contador calcula.|É separar os papéis antes de levar ao contador.|rh|folha|1
> *No menu, abra Folha do mês.|[data-a=rh][data-v=folha]
> Teve hora extra, adiantamento, desconto ou bônus? Toque em Lançar na folha.|#main [data-a=rhlan]
> Olhe a lista por pessoa e marque os cinco itens.
> Toque em Enviar ao contador. O arquivo é baixado, e você manda para ele.|#main [data-a=rhenv]
> Quando o contador devolver, toque em Informar o total. Vira uma conta a pagar.
! De onde vem a comissão?|Das vendas que a pessoa fez no mês, menos as devoluções.
! Esqueci uma coisa e já enviei|Toque em Reabrir, corrija e envie de novo.
! O Financeiro vê o salário de cada um?|Não. Ele recebe uma conta só, com o total.
# salariorh|rh|Registrar ou ver um salário|Tudo o que é olhado fica anotado.|É uma gaveta com chave e caderno de visitas.|rh|pessoas|1|salario2
> *No menu, abra Funcionários e toque no nome da pessoa.|[data-a=rh][data-v=pessoas]
> Toque em Mostrar salário. Fica guardado que você olhou.
> Mudou? Toque em Registrar mudança, escreva o valor, a data e o motivo.
! Posso mudar o meu?|Não. Outra pessoa do RH ou um admin registra o seu.
# desligar|rh|Uma pessoa saiu da loja|Registrar a saída e seguir os prazos.|É devolver a chave e fechar a pasta.|rh|pessoas|1
> *No menu, abra Funcionários e toque no nome da pessoa.|[data-a=rh][data-v=pessoas]
> Toque em Desligar.
> Escolha o último dia e o tipo de saída, e escreva o nome para confirmar.
> Siga a lista de prazos na ficha: exame, contas, documentos.
! E o acesso dela ao sistema?|Acaba sozinho no fim do último dia. Se a pessoa é admin, peça ao admin master.
! Mudou de ideia|Na ficha, toque em Desfazer a saída.`;

const {A,I,AX,AJ,MD,RL,DICA,ic,esc,$,abrir,fechar,fpop,avisa,tudo,chefe,trilha}=x;
const S=new Proxy({},{get:(_,k)=>x.S()[k],set:(_,k,v)=>{x.S()[k]=v;return true}}), D=()=>x.D();
const cria=(t,a={},h='')=>{const e=document.createElement(t);for(const k in a)e.setAttribute(k,a[k]);e.innerHTML=h;return e};
const nz=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/[º°]/g,'o').replace(/ª/g,'a').replace(/²/g,'2').replace(/³/g,'3').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9%#$\/]+/g,' ').replace(/ +/g,' ').trim();
const lin=t=>t.trim().split('\n').filter(Boolean).map(l=>l.split('|'));
const mapa=(t,f=nz)=>{const m=new Map();for(const[k,a,e]of lin(t))for(const c of k.split(';')){const z=f(c);if(z&&!m.has(z))m.set(z,{x:a,e})}return m};
const TM=mapa(TERMOS), PT=mapa(PARTES), BT=mapa(BOTOES,k=>k), MO=mapa(MODS,k=>k), RE=mapa(RELS,k=>k);
const TE=new Map(lin(TELAS).map(([k,t,a,e,g,ant])=>[k,{t,x:a,e,g,ant}]));
const DC=new Map(Object.entries(DICA).map(([k,v])=>[nz(k),{x:v}]));

const ASS=[['venda','Vender','venda'],['receber','Receber','livro'],['caixa','Caixa','dinheiro'],['clientes','Clientes','pessoa'],['produtos','Produtos','caixa'],['estoque','Estoque','lista'],['compras','Compras','baixar'],['pagar','Contas da loja','data'],['financeiro','Financeiro','painel'],['rh','RH','clientes'],['relatorios','Relatórios','barras'],['equipe','Equipe e regras','cadeado'],['aparelho','Este aparelho','tela'],['problemas','Deu problema?','lampada']];
const GU=new Map();{let g;for(const l of GUIAS.trim().split('\n')){const p=l.slice(1).trim().split('|');if(l[0]=='#'){const[k,as,t,s,m,a,v,ges,pm]=p;GU.set(k,g={k,as,t,s,m,a,v:v||'',ges:ges=='1',pm,p:[],d:[]})}else if(l[0]=='>')g.p.push({x:p[0].replace(/^\*/,''),s:p[1]||'',ok:p[0][0]=='*'});else if(l[0]=='!')g.d.push({q:p[0],r:p[1]})}}
// palavras que as pessoas usam e que não estão nos títulos
const FALAS={previsao:'fluxo caixa futuro falta sobra saldo dinheiro proximos dias',contasbanco:'banco conta corrente cofre saldo cadastrar',conferirsaldo:'conciliar banco nao bate diferenca extrato',movimentobanco:'tarifa transferencia deposito retirada saque pix sangria',cobrar:'inadimplente atrasado devendo whatsapp mensagem cobranca ligar',recebernobanco:'pix boleto caiu comprovante transferencia cliente pagou',dividasantigas:'pitagoras antigo caderneta velha conferir baixar',pediraprovacao:'limite pagar nao deixa aprovar valor alto',aprovarpagamento:'autorizar pagamento pedido boleto sim',pixfornecedor:'chave conta banco fornecedor golpe trocar',minhaescala:'horario turno folga trabalho ferias meu salario quando trabalho',escala:'turno horario folga semana trabalho domingo',ausencia:'falta faltou atestado doente medico licenca maternidade',fichafunc:'funcionario cadastro documentos pasta empregado',admissao:'contratar contratacao novo funcionario exame contrato',feriasrh:'descanso vencida dobro vender dias',folhames:'pagamento salario contador hora extra adiantamento vale holerite',salariorh:'aumento reajuste ganha quanto',desligar:'demitir demissao rescisao saiu mandar embora pediu conta',vender:'venda balcao atender passar produto fazer',fiado:'prazo caderneta pendurar pendura crediario conta depois',espera:'orcamento reserva guardar carrinho preco cotacao depois segurar',desconto:'abatimento abaixar barato menos',corrigir:'errado errei erro mudar alterar trocar reabrir editar consertar',cancelar:'desistiu apagar excluir anular estornar desfazer',devolver:'devolver devolveu devolucao troca trocar voltar defeito quebrado trouxe',verpreco:'quanto custa valor tem saldo consulta',receber:'pagou pagamento divida deve devendo fiado baixa quitar cobrar',parcelar:'dividir vezes acordo renegociar parcela reparcelar',abrircaixa:'troco comecar dia turno troco iniciar',gaveta:'dinheiro troco sangria retirada retirar cofre troco despesa suprimento tirar',fecharcaixa:'caixa nao bateu fechamento bateu falta sobra diferenca conferir turno fim',encerrardia:'fechar loja fim do dia encerrar reabrir ontem',entregadepois:'entrega futura entregar levar outro dia caminhao separar guardar expedir montar buscar',comissao:'vendedor ganha percentual porcentagem quanto ganhou premio',novocliente:'cadastro cadastrar pessoa freguesa fregues',limite:'credito bloquear liberar quanto pode',novoproduto:'cadastro cadastrar mercadoria item',unidade:'saco metro peca milheiro medida sigla quilo caixa',mudarpreco:'trocar preco mudo mudar preco aumentar abaixar valor reajuste margem',etiqueta:'prateleira imprimir adesivo codigo barras',verestoque:'produto saldo quantidade tem acabando acabou falta faltando sem zerado negativo',movimentos:'historico extrato sumiu saldo errado',contar:'inventario contagem acertar acerto saldo errado conferir',perda:'saco quebrado quebrou estragou molhou venceu sumiu uso consumo doacao',chegou:'nota fornecedor xml entrada compra caminhao descarga recebi mercadoria',oquecomprar:'reposicao pedido lista falta acabando',novaconta:'boleto luz agua aluguel salario despesa lancar',pagar:'paguei quitar fornecedor boleto baixa',notafiscal:'nf nfe nfce cupom danfe emitir contador',relatorio:'planilha excel imprimir lista numeros lucro filtro',inicio:'painel numeros lucro margem dono',liberar:'aprovar autorizar permissao gerente pedido aviso esperando resposta',liberarcliente:'fiado devendo divida antiga atrasado confiar periodo dias credito prazo',limitestodos:'credito fiado media calcular lote todos clientes regra',novousuario:'funcao cargo gerente promover desconto saiu funcionario acesso login senha bloquear demitido equipe pessoa convite convidar admin atendente financeiro rh',acessos:'permissao permissoes bloquear venda esconder valores totais margem lucro impedir liberar perfil acesso funcionario',sairequipe:'demitido demitir saiu ferias bloquear excluir remover funcionario',limiteaxia:'axia tokens cota limite dia semana gasto assistente',vercomo:'testar conferir ver tela outra pessoa',pediracesso:'nao aparece sumiu botao permissao liberar pedir',duasetapas:'seguranca celular codigo aplicativo autenticador senha',emergencia:'master perdeu acesso codigo dono',trocar:'sair usuario outra pessoa login',config:'configuracao juros multa comissao regra ajuste',aparencia:'cor cores escuro claro noite letra fonte tamanho maior aumentar tema icone visual enxergar pequena personalizar',celular:'aplicativo app instalar telefone android iphone',acharfuncao:'onde procurar buscar menu',usarajuda:'informacao explicacao duvida suporte',seminternet:'caiu conexao rede wifi lento gravou',engano:'errado errei desfazer apagar querer',apagado:'nao funciona cinza travado clicar',senha:'trocar mudar entrar esqueci login acesso'};

// ---------- do que trata cada coisa e qual passo a passo combina ----------
const GT=new Map(Object.entries({liberarcliente:'pode comprar a prazo ate r$,por quantos dias',limitestodos:'quantas vezes a media do mes,maior limite automatico r$,dias de atraso aceitos',limite:'limite credito,limite de credito,limite,limite de atraso dias,dias de atraso permitidos,limite restante',mudarpreco:'trocar preco preco de venda,preco atual,preco novo,margem atual,margem fixa %,sugestao',unidade:'unidade comercial,unidade tributavel,unidade,und,un,medida',oquecomprar:'reposicao minimo,reposicao,minimo,abaixo do minimo,comprar,dura,venda por semana',fiado:'crediario,condicao,condicao padrao,a prazo,primeiro vencimento',desconto:'desconto geral %,desconto geral,desc %,desconto,desconto maximo %',contar:'saldo negativo,contado,o que contar,produtos tem saldo negativo',abrircaixa:'troco inicial,troco inicial na gaveta r$',fecharcaixa:'esperado,diferenca,nao entra na contagem',entregadepois:'entregar depois,entrega futura,ent futura/ord entrega',comissao:'comissao,comissao a vista %,comissao a prazo %,comissao vem de',novousuario:'perfil,senha inicial 8 caracteres ou mais',movimentos:'saldo depois,tipo de movimento',devolver:'devolvido,voltou'}).flatMap(([g,l])=>l.split(',').map(t=>[t,g])));
const GB=Object.fromEntries(Object.entries({previsao:'fin:resumo,finpz',contasbanco:'fin:bancos,finbco,finbc,finextm',conferirsaldo:'finconf',movimentobanco:'finmov,finesb',cobrar:'fin:cobranca,fincob,finfx',dividasantigas:'finck,finrea',pediraprovacao:'finpe,finde',aprovarpagamento:'finap,finre',pixfornecedor:'finfs,finfn',minhaescala:'meu,rhmsa',escala:'rh:escala,rhdia,rhgra,rhdes,rhpub,rhtur,rhcos,rhsem',ausencia:'rh:hoje,rhaus,rhaux,rhatv,rhate',fichafunc:'rh:pessoas,rhnovo,rhedi,rhlig,rhane,rhdoc,rhdox',admissao:'rhtar,rhace,rhexp,rhexa',feriasrh:'rh:ferias,rhfer,rhfav,rhfex,rhfan',folhames:'rh:folha,rhlan,rhlis,rhenv,rharq,rhtot,rhrea,rhvsa,rhmes',salariorh:'rhsal,rhsam',desligar:'rhsai,rhsaic',vender:'venda,fim,concluir,cli,tira,linha,pg,addp,sq',espera:'esp,imp',fiado:'cred',parcelar:'rep',receber:'receber,tudo,conta,ab,est',gaveta:'avu,favu',fecharcaixa:'fecx,notas',encerrardia:'dia,diap',entregadepois:'efpv,fefpv,mproc',abrircaixa:'abcx',novaconta:'novac,fnovac,finnova',pagar:'pag1,pagv,pg1,estp,pv,finpg,finpgv,finest,finver',chegou:'axxml,axnota,lancar,dnt,vn,sgp,mant,ligar,estn,simu',perda:'acer,facer,acerk',contar:'esq:c,cgc,cgv,cgf,contn,contn2',movimentos:'esq:m,emv,estm',etiqueta:'esq:e,eqt,eql,eqm,ketq',corrigir:'corr,vver,vhj,clonv',cancelar:'cvd',devolver:'dev,dvn,dve,fdev,dvtd,festd',liberar:'lib,neglib,pedir',liberarcliente:'crlib,crenc',limitestodos:'axlimites',senha:'axsenha',novousuario:'axusuarios,axacesso,axequipe',trocar:'sai',aparencia:'tema,dens,mov,apa,av,avp,avpr,avfab,avdes,avex,avcop,avcol,avarq,avab',celular:'instalar',acharfuncao:'pal,mapa,menu,modo',usarajuda:'oque,aut',relatorio:'rcsv,rfil,rlimpa,rfav,rord,rg,impr',verpreco:'prod',engano:'canc,desf',novocliente:'novacli'}).flatMap(([g,l])=>l.split(',').map(a=>[a,g])));
const GD={fim:'vender',cli:'vender',imp:'espera',cred:'fiado',prod:'verpreco',avu:'gaveta',notas:'fecharcaixa',corr:'corrigir',vhj:'corrigir',verv:'corrigir',cvd:'cancelar',dev:'devolver',dvv:'devolver',dve:'devolver',rep:'parcelar',acer:'perda',novac:'novaconta',pag:'pagar',pg1:'pagar',est:'receber',estp:'pagar',estn:'chegou',inst:'celular'};
// a chave da tela aberta: um cadastro, um relatório ou uma tela comum
const aqui=()=>S.tela=='mod'?'m:'+S.mo.k:S.tela=='rel'&&S.rq.k?'r:'+S.rq.k:'t:'+telaK();
const telaK=()=>S.tela=='cad'?'cad.'+S.kd.k:S.tela=='estoque'?'estoque.'+(S.ea||'p'):S.tela=='fin'?'fin.'+(AX.finAba?.()||'resumo'):S.tela=='rh'?((S.qa||'').startsWith('p:')?'rh.ficha':'rh.'+(AX.rhAba?.()||'hoje')):S.tela;
const guiaTela=()=>{const d=D();if(d&&GD[d.t])return GD[d.t];if(S.tela=='mod')return 'm:'+S.mo.k;if(S.tela=='rel'&&S.rq.k)return 'r:'+S.rq.k;return (TE.get(telaK())||TE.get(S.tela)||{}).g||'usarajuda'};

/* ---------- acha a explicação ----------
   chave: t:tela  m:cadastro  r:relatório  p:título  c:campo  o:coluna  n:número  b:ação|valor|nome */
const semNum=z=>z.replace(/r\$/g,' ').replace(/\b\d+\b/g,' ').replace(/ +/g,' ').trim();
const contem=(m,z)=>{let r=null,n=0;for(const[k,v]of m)if(k.length>n&&k.length>4&&(' '+z+' ').includes(' '+k+' ')){r=v;n=k.length}return r};
function acha(k){const i=k.indexOf(':'),tp=k.slice(0,i),v=k.slice(i+1),r=achou(tp,v)||{t:v,tp:'',x:'',fb:1};r.t=r.t.replace(/^./,c=>c.toUpperCase());return r}
function achou(tp,v){
 if(tp=='t'){const t=TE.get(v)||TE.get(v.split('.')[0]);return t&&{...t,tp:'Tela'}}
 if(tp=='m'){const m=MO.get(v),d=MD[v];if(!d&&!m)return;return{t:d?.n||v,tp:d?.doc?'Documento':'Cadastro',x:m?.x||'Guarda as informações de '+d.n+'.',e:m?.e,g:d?'m:'+v:null,fb:!m}}
 if(tp=='r'){const m=RE.get(v),r=RL[v];if(!r)return;return{t:r.n,tp:'Relatório',x:m?.x||String(r.o||'Lista pronta sobre a loja.'),e:m?.e,g:'r:'+v,fb:!m}}
 if(tp=='b'){const[a,w,...n]=v.split('|'),nome=n.join('|');
  if(a=='ir')return achou('t',w);if(a=='kd')return achou('t','cad.'+w)||achou('m',w);if(a=='mod'&&MD[w])return achou('m',w);if(a=='rel')return w&&RL[w]?achou('r',w):achou('t','rel');if(/^(vhj|prod|ia|aut|mapa|menu)$/.test(a)&&(a!='menu'))return{...achou('t',a),g:GB[a]};
  const z=nz(nome),aba=/^(kab|avab|ab|pv|fa|mab|fis|rg|iaaba|pag)$/.test(a),l=()=>PT.get(z)||TM.get(z),b=BT.get(a+':'+w)||BT.get(a)||(a?null:/^(Fechar|Cancelar)$/.test(nome)?BT.get('fecha'):{x:'Confirma e grava o que você preencheu nesta janela.'}),g=GB[a+':'+w]||GB[a]||(/^k/.test(a)?(S.kd.k=='p'?'novoproduto':'novocliente'):null),q=aba?l()||b:/^(pg|fp|mtv|mot)$/.test(a)?l()||b:b||l();
  if(a=='menu')return{t:nome.replace(/^Ver mais de /,'')||'Mais funções',tp:'Menu',x:TE.get('menu').x,g:'acharfuncao'};
  if(q)return{t:nome||'Botão',tp:aba?'Aba':'Botão',x:q.x,e:q.e,g:g||GT.get(z)};
  return{t:nome||'Botão',tp:aba?'Aba':'Botão',x:aba?`Abre a parte “${nome}” desta tela. Nada muda só de olhar.`:`Toque para escolher “${nome}”. Se aparecer uma pergunta, leia com calma antes de confirmar.`,g,fb:1}}
 const z=nz(v),s=semNum(z.replace(/([a-z])\d+$/,'$1'));
 if(tp=='p'){const q=PT.get(z)||PT.get(s)||contem(PT,s)||TM.get(z)||TM.get(s);return q&&{t:v,tp:'Parte da tela',x:q.x,e:q.e,g:GT.get(z)}}
 const y=s.replace(/^[#%] ?/,'').trim(),q=TM.get(z)||TM.get(s)||TM.get(y)||DC.get(z)||PT.get(z)||PT.get(s)||(/^(escolher|incluir) /.test(z)?TM.get(z.split(' ')[0]):z.length>12?contem(TM,z):null),n={c:'Campo',o:'Coluna',n:'Número'}[tp];
 if(q)return{t:v,tp:n,x:q.x,e:q.e,g:GT.get(z)||GT.get(s)};
 return{t:v,tp:n,x:tp=='c'?`Escreva ou escolha aqui: ${v}. Se não souber, pode deixar como está e perguntar para o gerente.`:`Mostra “${v}” de cada linha desta lista.`,fb:1}}

// ---------- descobre do que é o lugar tocado ----------
const texto=e=>{const c=e.cloneNode(true);c.querySelectorAll('kbd,svg,.aj,.gsel,select,option,input,textarea,.ml b,[hidden]').forEach(n=>n.remove());return c.textContent.replace(/\s+/g,' ').trim()};
const rotuloL=l=>{const n=[...l.childNodes].find(c=>c.nodeType==3&&c.data.trim());return n?n.data.trim():texto(l)};
const chaveB=b=>{const n=b.closest('#menu,#pe')||b.matches('.bt,.xis')?(b.getAttribute('aria-label')||texto(b)).replace(/, \d+$/,''):texto(b)||b.getAttribute('aria-label')||b.value||'';return'b:'+[b.dataset.a||'',b.dataset.v||'',n.slice(0,70)].join('|')};
function chaveDe(e){if(!e?.closest)return null;
 const i=e.closest('[data-inf],[data-exp]');if(i)return i.dataset.inf||i.dataset.exp;
 const ml=e.closest('.ml'),b=ml?ml.querySelector('button'):e.closest('button,[data-a]:not(tr)');
 if(b&&!b.matches('.gsel'))return b.closest('th')?'o:'+texto(b):chaveB(b);
 const cp=e.closest('input,select,textarea,.gsel'),l=e.closest('label')||cp?.labels?.[0];if(l&&rotuloL(l)){const r=rotuloL(l);if(!l.querySelector('[type=radio]')||!achou('c',r).fb)return'c:'+r;const g=l.closest('fieldset')?.querySelector('legend');if(g)return'c:'+texto(g)}
 const c=e.closest('td,th');if(c){const h=c.closest('table').tHead?.rows,t=h?.length&&h[h.length-1].cells[c.cellIndex];if(t&&texto(t))return'o:'+texto(t)}
 if(cp){const n=cp.getAttribute('aria-label')||cp.placeholder;if(n)return'c:'+n}
 for(let p=e;p&&p.id!='main'&&p.id!='dc';p=p.parentElement){const s=p.querySelector?.(':scope>small');if(s&&p.querySelector(':scope>b,:scope>strong,:scope>.cbv')&&texto(s))return'n:'+texto(s);const h=p.matches('h1,h2,h3')?p:p.matches('section,.qd,form,[role=dialog]')?p.querySelector('h1,h2,h3'):null;if(h)return chaveT(h)}
 const h=e.closest('#dc')?.querySelector('h1,h2');return h?chaveT(h):aqui()}
// título grande: é a própria tela, o cadastro ou o relatório aberto
function chaveT(h){const t=texto(h);if(h.nodeName=='H1'&&!h.closest('dialog')){if(S.tela=='mod'||S.tela=='rel'&&S.rq.k)return aqui();if(!PT.get(semNum(nz(t)))&&!contem(PT,semNum(nz(t))))return't:'+telaK()}const p=achou('p',t);return p?'p:'+t:aqui()}

// ---------- o (i) ----------
const NAO='.aut,.avv,#chat,#ia,.imp,.saj';
const iBot=(k,n,c='')=>cria('button',{type:'button',class:'aj'+c,'data-inf':k,'aria-label':'O que é: '+n},ic('info')), iMini=(k,c='')=>cria('i',{class:'aj'+c,'data-inf':k,'aria-hidden':'true'},ic('info'));
AJ.poe=r=>{
 for(const h of r.querySelectorAll('h1,h2')){if(h.closest(NAO)||h.querySelector('.aj'))continue;const t=texto(h);if(t)h.append(iBot(chaveT(h),t,' h'))}
 for(const l of r.querySelectorAll('label')){if(l.closest(NAO)||l.querySelector('.aj'))continue;const n=[...l.childNodes].find(c=>c.nodeType==3&&c.data.trim());if(!n){const s=l.querySelector(':scope>span,:scope>small');if(s&&texto(s))s.append(iMini('c:'+texto(s)));continue}
  const t=n.data.trim(),s=cria('span',{class:'rt'});n.replaceWith(s);s.append(t,iMini('c:'+t))}
 for(const h of r.querySelectorAll('thead th')){if(h.closest(NAO)||h.querySelector('.aj'))continue;const t=texto(h);if(t)h.append(iMini('o:'+t,' th'))}
 for(const s of r.querySelectorAll('div>small:first-child')){if(s.closest(NAO)||s.closest('button,label,.din,.aj')||s.querySelector('.aj')||s.parentNode.children.length<2)continue;const t=texto(s);if(t&&/[a-z]{2}/i.test(t))s.append(iMini('n:'+t,' nu'))}
};

// ---------- a janela da explicação ----------
const casa=()=>[...document.querySelectorAll('dialog[open]')].pop()||document.body;
const inf=cria('dialog',{id:'inf','aria-labelledby':'inft'});document.body.append(inf);
const ICO={Tela:'tela',Cadastro:'livro',Documento:'fiscal',Relatório:'barras',Botão:'mao',Aba:'lista',Campo:'lapis',Coluna:'lista',Número:'barras','Parte da tela':'painel',Menu:'painel'}, icon=n=>ic(x.IC[n]?n:'info');
let kI=null;
function explica(k,el){const r=acha(k),off=el?.closest?.('button')?.disabled;kI=r.g||GT.get(nz(r.t))||guiaTela();if(!guia(kI))kI='usarajuda';if(tip.matches(':popover-open'))tip.hidePopover();x.semDica?.();
 inf.innerHTML=`<div class="infc"><div class="infh"><span class="infi">${icon(ICO[r.tp]||'info')}</span><div><small>${r.tp||'Explicação'}</small><h2 id="inft">${esc(r.t)}</h2></div><button type="button" class="xis" data-f aria-label="Fechar">${ic('x')}</button></div><p class="infx">${esc(r.x)}</p>${r.e?`<div class="infe">${ic('lampada')}<p>${esc(r.e)}</p></div>`:''}${off?`<div class="infe wa">${ic('info')}<p>Agora ele está apagado porque ainda falta alguma coisa na tela.</p></div>`:''}${r.ant?`<p class="infa">No sistema antigo, o nome era <b>${esc(r.ant)}</b>.</p>`:''}<div class="infb"><button type="button" class="b go" data-f autofocus>Entendi</button><button type="button" class="b" data-g>${ic('livro')}Ver passo a passo</button></div><button type="button" class="lk" data-o>Quero saber de outra coisa</button></div>`;
 if(!inf.open)inf.showModal();inf.scrollTop=0}
inf.addEventListener('click',e=>{e.stopPropagation();if(e.target==inf||e.target.closest('[data-f]'))return inf.close();if(e.target.closest('[data-g]')){inf.close();return vaiGuia(kI)}if(e.target.closest('[data-o]')){inf.close();liga()}});
inf.addEventListener('keydown',e=>{e.stopPropagation();if(/^F\d+$/.test(e.key))e.preventDefault()});
AJ.explica=explica;AJ.chaveDe=chaveDe;AJ.acha=acha;

// ---------- botão direito, ou dedo parado: opção "Informações" ----------
const mi=cria('div',{id:'mi',popover:'manual',role:'menu'});document.body.append(mi);let miE=null;
const ALVO='#menu .ml,#menu .mh,#pe .ml,button,th,h1,h2,label,.abas,[data-a]:not(tr)';
const fechaMi=()=>{if(mi.matches(':popover-open'))mi.hidePopover()};
function abreMi(e,px,py){miE=e;mi.innerHTML=`<button type="button" role="menuitem">${ic('info')}<span>Informações</span></button>`;casa().append(mi);mi.showPopover();const w=mi.offsetWidth,h=mi.offsetHeight;mi.style.left=Math.max(8,Math.min(px,innerWidth-w-8))+'px';mi.style.top=Math.max(8,Math.min(py,innerHeight-h-8))+'px';mi.firstChild.focus({preventScroll:true})}
mi.addEventListener('click',e=>{e.stopPropagation();const el=miE;fechaMi();explica(chaveDe(el),el)});
mi.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Escape'||e.key=='Tab'){e.preventDefault();fechaMi();miE?.focus?.()}});
const podeMi=e=>{const t=e.target;if(!t.closest||t.closest('#mi,#inf,#junto,#faixa,#portao,#ia')||t.closest('input:not([type=checkbox]),textarea,select')||t.closest('tr[data-a]')&&!t.closest('button'))return null;if(String(getSelection())&&!t.closest('button'))return null;return t.closest(ALVO)};
addEventListener('contextmenu',e=>{if(document.documentElement.dataset.ok!='1')return;const a=podeMi(e);if(!a)return;e.preventDefault();if(e.pointerType=='touch'||seg.on)return;const r=a.getBoundingClientRect(),tec=!e.clientX&&!e.clientY||e.button==-1;abreMi(a,tec?r.left+12:e.clientX,tec?r.bottom-6:e.clientY)},true);
const seg={t:0,on:false,x:0,y:0};
addEventListener('pointerdown',e=>{if(!e.target.closest?.('#mi'))fechaMi();seg.on=false;clearTimeout(seg.t);if(e.pointerType!='touch'||modo||document.documentElement.dataset.ok!='1')return;const a=podeMi(e);if(!a)return;seg.x=e.clientX;seg.y=e.clientY;seg.t=setTimeout(()=>{seg.on=true;navigator.vibrate?.(12);abreMi(a,seg.x-20,seg.y-64)},520)},true);
addEventListener('pointermove',e=>{if(seg.t&&!seg.on&&Math.hypot(e.clientX-seg.x,e.clientY-seg.y)>10){clearTimeout(seg.t);seg.t=0}},{capture:true,passive:true});
for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{clearTimeout(seg.t);seg.t=0},true);
document.addEventListener('scroll',e=>{if(e.target!=mi)fechaMi()},{capture:true,passive:true});addEventListener('resize',fechaMi);

// ---------- "O que é isto?": toque em qualquer coisa ----------
const tip=cria('div',{id:'faixa',popover:'manual',role:'status'},`${ic('mao')}<span>Toque em qualquer coisa para eu explicar</span><button type="button">Parar</button>`);document.body.append(tip);
let modo=false,mira=null;const semMira=()=>{mira?.classList.remove('aj-mira');mira=null};
function liga(){fpop();modo=true;document.documentElement.classList.add('explica');casa().append(tip);tip.showPopover()}
function desliga(){modo=false;semMira();document.documentElement.classList.remove('explica');if(tip.matches(':popover-open'))tip.hidePopover()}
const daMira=t=>t.closest?.('.ml,button,label,input,select,textarea,th,td,h1,h2,h3,small')||t.closest?.('section,.qd,[role=dialog]')||t;
const fora=t=>t.closest?.('#faixa,#mi,#inf');
addEventListener('pointermove',e=>{if(!modo||e.pointerType=='touch')return;const m=fora(e.target)?null:daMira(e.target);if(m!==mira){semMira();if(m?.classList){mira=m;m.classList.add('aj-mira')}}},{capture:true,passive:true});
const mostraDe=t=>{desliga();explica(chaveDe(t),t)};
addEventListener('click',e=>{const t=e.target;
 if(seg.on){seg.on=false;if(!t.closest?.('#mi')){e.preventDefault();e.stopImmediatePropagation()}return}
 if(modo){e.preventDefault();e.stopImmediatePropagation();if(t.closest?.('#faixa')){if(t.closest('button'))desliga();return}mostraDe(t);return}
 const i=t.closest?.('[data-inf]');if(i){e.preventDefault();e.stopImmediatePropagation();explica(i.dataset.inf,i.parentNode)}},true);
for(const n of['mousedown','pointerdown'])addEventListener(n,e=>{const t=e.target;if(modo&&!fora(t)){if(n=='mousedown'||t.closest?.('select'))e.preventDefault();e.stopImmediatePropagation()}else if(n=='mousedown'&&t.closest?.('[data-inf]'))e.preventDefault()},true);
// botão apagado não avisa que foi clicado: pega pelo ponteiro
addEventListener('pointerup',e=>{if(modo&&e.target.closest?.(':disabled')&&!fora(e.target)){const t=e.target;setTimeout(()=>{if(modo)mostraDe(t)},30)}},true);
addEventListener('keydown',e=>{if(document.documentElement.dataset.ok!='1')return;
 if(modo&&e.key=='Escape'){e.preventDefault();e.stopImmediatePropagation();return desliga()}
 if(e.key=='F1'){e.preventDefault();if(inf.open)return;const f=document.activeElement;explica(f&&f!=document.body&&!f.matches('dialog,main')?chaveDe(f):aqui(),f)}},true);

// ---------- Área de Autosuporte ----------
// cadastros e relatórios também têm passo a passo, montado com o que cada um tem de verdade
const TROCA={prd:'perda',inv:'contar',ace:'contar',ndg:'chegou',oen:'perda',osa:'perda',dar:'receber',dap:'novaconta',orc:'espera',pve:'espera',cxg:'gaveta',bol:'receber',dup:'receber'};
function guia(k){if(!k)return null;if(GU.has(k))return GU.get(k);const c=k.slice(2);
 if(k[0]=='r'&&RL[c]){const m=acha(k),r=GU.get('relatorio');return{k,as:'relatorios',t:RL[c].n,s:m.x,m:m.e||'',a:'rel',v:c,ges:true,p:[{x:`No menu, toque em Relatórios e procure por “${RL[c].n}”.`,s:'[data-a=ir][data-v=rel]'},...r.p.slice(2)],d:[{q:'A lista está vazia',r:'Pode não ter acontecido nada nesse período. Toque em Filtros e ordem e escolha datas maiores.'}]}}
 if(k[0]=='m'&&MD[c]){const d=MD[c],m=acha(k),n=d.n,ab={x:`No menu, toque em Todas as funções e procure por “${n}”.`,s:'[data-a=mapa]'},u=d.u||'cadastro';let p;
  if(d.uni)p=[ab,{x:'Escolha a aba do assunto que você quer mudar.'},{x:'Não sabe o que é um campo? Toque no (i) do lado dele.'},{x:'Mude só o que você entende e toque em Salvar.',s:'#main [data-a=msalva]'}];
  else if(d.nn)p=[ab,{x:'Use a busca para achar o que você quer.'},{x:'Toque em uma linha para abrir e ver os detalhes.'},{x:'Toque no nome de uma coluna para pôr a lista em ordem.'}];
  else p=[ab,{x:`Para criar ${/[ao]$/.test(u)&&/(ção|a|ade|gem)$/.test(u)?'uma':'um'} ${u}, toque em Novo.`,s:'#main [data-a=mnovo]'},{x:'Preencha os campos. Não sabe o que é um deles? Toque no (i) do lado.'},...(d.doc?[{x:'Coloque os produtos, um de cada vez.'}]:[]),{x:'Toque em Salvar.',s:'#main [data-a=msalva]'},{x:'Para mudar depois, toque na linha dele na lista, mude e salve de novo.'}];
  const q=[];if(d.doc)q.push({q:'Salvei, mas nada mudou no estoque',r:'Nesta versão, este documento fica só guardado: a parte que termina e lança no estoque ainda não foi ligada.'+(TROCA[c]?` Para fazer valer agora, use “${GU.get(TROCA[c]).t}”.`:'')});else if(!d.uni&&!d.nn)q.push({q:'Não uso mais',r:'Abra e desmarque “Ativo”. Ele some das listas, mas o que já foi feito continua guardado.'});
  return{k,as:null,t:n,s:m.x,m:m.e||'',a:'mod',v:c,ges:true,p,d:q}}
 return null}
// a pessoa só vê o assunto que o acesso dela alcança
const pode=g=>(!g.ges||S.m=='g'||AX.modos().includes('g'))&&(!g.pm||AX.pode(g.pm))&&(!g.a||AX.podeIr(g.a,g.v))&&(g.as!='financeiro'||!!AX.temFin?.())&&(g.as!='rh'||!!AX.temRh?.());
const VAZ=/^(como|eu|faco|fazer|faz|fazo|o|a|os|as|um|uma|de|do|da|dos|das|para|pra|por|quero|queria|preciso|que|se|no|na|em|com|e|meu|minha|ao|isso|esse|essa|foi|tem|ter|quer|nao|mais|um|saiu|esta|ta|deu|algo|coisa|onde)$/;
function procura(q){const w=nz(q).split(' ').filter(p=>p.length>1&&!VAZ.test(p)).map(p=>p.length>7?p.slice(0,-2):p.length>5?p.slice(0,-1):p);if(!w.length)return{g:[],o:[]};
 // palavra rara vale mais que palavra comum: "devolver" diz mais que "cliente". Palavra curta vale inteira: "cor" não é "corrigir"
 const tem=(s,p)=>s.includes(' '+p+(p.length<4?' ':''));
 const l=[...GU.values()].filter(pode).map(g=>[g,' '+nz(g.t)+' '+(FALAS[g.k]||'')+' ',' '+nz(g.s+' '+g.p.map(p=>p.x).join(' ')+' '+g.d.map(d=>d.q).join(' '))+' ']),raro=w.map(p=>1/(1+l.filter(y=>tem(y[1],p)).length));
 const g=l.map(([g,a,b])=>[w.reduce((t,p,i)=>t+(tem(a,p)?3+9*raro[i]:tem(b,p)?1:0),0),g]).filter(y=>y[0]>=(w.length>1?2:1)).sort((a,b)=>b[0]-a[0]).filter((y,i,z)=>y[0]>=z[0][0]*.34).slice(0,6).map(y=>y[1]);
 const tds=n=>{const z=' '+nz(n);return w.every(p=>z.includes(' '+p))};
 const o=[...(S.m=='g'||AX.modos().includes('g')?[...MO.keys()].filter(k=>MD[k]&&AX.podeIr('mod',k)&&tds(MD[k].n)).map(k=>['m:'+k,MD[k].n,'Cadastro']).concat([...RE.keys()].filter(k=>RL[k]&&AX.podeIr('rel',k)&&tds(RL[k].n)).map(k=>['r:'+k,RL[k].n,'Relatório'])):[]),...[...nomes()].filter(([z,n])=>tds(n)).map(([z,n])=>['c:'+n,n,'Palavra'])].slice(0,9);
 return{g,o}}
let NM;const nomes=()=>{if(NM)return NM;NM=new Map();const p=n=>{const z=nz(n);if(z&&!NM.has(z)&&TM.has(z))NM.set(z,String(n).trim())};for(const d of Object.values(MD)){for(const f of d.fs||[])p(f?.n||'')}for(const n of x.rotulos?.()||[])p(n);return NM};
AJ.procura=t=>procura(t).g;
AJ.guias=()=>[...GU.values()];AJ.pode=g=>pode(g);
AJ.nome=()=>{const g=guia(S.ag);return g?g.t:(ASS.find(a=>a[0]==S.at)||[])[1]};
let V=null;
const foto=()=>({s:Object.fromEntries(['m','tela','cc','ea','ep','fa','ab','rs','val','disp','mot'].map(k=>[k,S[k]])),kd:{...S.kd},mo:{...S.mo},rq:{...S.rq},D:D(),sc:$('#main').scrollTop,ax:document.querySelector('#axdlg[open]')});
function vaiGuia(k){if(S.tela!='aut')V=foto();V?.ax?.remove();fechaTudo();S.tela='aut';S.ag=k;S.at='';S.aq='';$('#main').scrollTop=0;tudo()}
const fechaTudo=()=>{if($('#pal').open)$('#pal').close();fechar();fpop();desliga()};
const linG=g=>`<button type="button" class="gl" data-a="aut" data-v="${g.k}">${icon((ASS.find(a=>a[0]==g.as)||[,,'livro'])[2])}<span><b>${esc(g.t)}</b><small>${esc(g.s)}</small></span>${ic('dir')}</button>`;
const USO={vendedor:['vender','teclado','fiado','verpreco','devolver'],caixa:['receber','abrircaixa','gaveta','fecharcaixa'],estoque:['chegou','contar','perda','oquecomprar'],dono:['inicio','vender','chegou','novousuario'],gerente:['inicio','liberar','chegou','acessos'],financeiro:['previsao','novaconta','pagar','cobrar','relatorio'],rh:['escala','ausencia','fichafunc','folhames','pediracesso']};
const volta=()=>V?`<button type="button" class="b" data-a="autv">${ic('volta')}Voltar para onde eu estava</button>`:'';
AJ.tela=()=>{const g=guia(S.ag);return `<div class="aut">${g?umG(g):S.at&&!S.aq?umA(S.at):inicio()}</div>`};
function inicio(){const q=S.aq||'',r=q.trim()?procura(q):null,us=(USO[x.papel()]||USO.vendedor).map(k=>GU.get(k)).filter(pode);
 return `<header class="autt"><div class="lin"><h1>Ajuda</h1>${V?`<span class="fim">${volta()}</span>`:''}</div><p>Área de Autosuporte. Aqui você aprende sozinho, no seu tempo. Escreva do seu jeito ou escolha um assunto.</p><div class="autb">${ic('busca')}<input id="autq" type="search" data-i="autq" autocomplete="off" value="${esc(q)}" placeholder="Ex.: cliente quer devolver" aria-label="O que você quer fazer?"></div></header>`+
 (r?`<section class="autl" aria-live="polite">${r.g.length?r.g.map(linG).join(''):''}${r.o.length?`<h2>Significado das palavras</h2><div class="autp">${r.o.map(([k,n,t])=>`<button type="button" class="chp" data-a="autx" data-v="${esc(k)}">${esc(n)}<small>${t}</small></button>`).join('')}</div>`:''}${!r.g.length&&!r.o.length?`<div class="autn">${ic('lampada')}<p><b>Não achei com essas palavras.</b><br>Tente uma palavra só, como “fiado”, “troca” ou “caixa”.</p></div>`:''}</section>`
 :`<h2>Comece por aqui</h2><section class="autl d2">${us.map(linG).join('')}</section><h2>Escolha um assunto</h2><section class="auta">${ASS.filter(a=>[...GU.values()].some(g=>g.as==a[0]&&pode(g))).map(([k,n,i])=>`<button type="button" class="as${k=='problemas'?' wa':''}" data-a="autas" data-v="${k}"><i>${icon(i)}</i><b>${n}</b></button>`).join('')}</section><div class="infe autd">${ic('mao')}<p><b>Dica:</b> clique com o botão direito do mouse em qualquer item do menu e escolha “Informações”. No celular, segure o dedo em cima dele.</p></div>`)}
const topoG=`<button type="button" class="lk autz" data-a="autz">${ic('volta')}Todos os assuntos</button>`;
function umA(k){const a=ASS.find(y=>y[0]==k);return topoG+`<h1>${a[1]}</h1><section class="autl">${[...GU.values()].filter(g=>g.as==k&&pode(g)).map(linG).join('')}</section>${V?`<div class="lin">${volta()}</div>`:''}`}
function umG(g){const ok=(S.ak||={})[g.k]||=[],n=g.p.length,f=ok.length>=n,abre=g.a&&g.a!='aut',ver=[...GU.values()].filter(y=>y.as==g.as&&y.k!=g.k&&pode(y)).slice(0,4);
 return `<div class="lin">${topoG}${V?`<span class="fim">${volta()}</span>`:''}</div><h1>${esc(g.t)}</h1><p class="autr">${esc(g.s)}</p>${g.m?`<div class="infe">${ic('lampada')}<p>${esc(g.m)}</p></div>`:''}
 ${abre?`<div class="lin autac"><button type="button" class="b go" data-a="autj">${ic('mao')}Fazer junto comigo</button><button type="button" class="b" data-a="autgo">Abrir esta tela</button></div>`:''}
 <h2>Passo a passo</h2><p class="mut">Toque em cada passo quando terminar, para não se perder.</p>
 <ol class="passos">${g.p.map((p,i)=>`<li><button type="button" data-a="autok" data-v="${i}" aria-pressed="${ok.includes(i)}"><i>${ok.includes(i)?ic('check'):i+1}</i><span>${esc(p.x)}</span></button></li>`).join('')}</ol>
 ${f?`<div class="infe okk">${ic('check')}<p><b>Muito bem!</b> Você chegou ao fim.</p></div>`:''}
 ${g.d.length?`<h2>E se der algo diferente?</h2>${g.d.map((d,i)=>`<details class="duv"><summary>${esc(d.q)}</summary><p>${esc(d.r)}</p></details>`).join('')}`:''}
 ${ver.length?`<h2>Veja também</h2><section class="autl d2">${ver.map(linG).join('')}</section>`:''}`}
function abreTela(g){if(g.ges&&S.m=='b'){if(!AX.modos().includes('g')){avisa('O seu acesso não abre esta parte. Peça ajuda para um admin da loja.');return false}A.modo('g')}const r=A[g.a]?.(g.v,$('#quem'));if(!r)tudo();return true}
Object.assign(A,{
 aut(v){if(S.tela!='aut'){V=null;fechaTudo()}S.tela='aut';S.ag=v||'';if(!v){S.at='';S.aq=''}$('#main').scrollTop=0},
 autas(v){S.ag='';S.at=v;S.aq='';$('#main').scrollTop=0}, autz(){S.ag='';S.at='';S.aq='';$('#main').scrollTop=0},
 autx(v,e){explica(v);return 1}, autok(v){const l=(S.ak||={})[S.ag]||=[],i=l.indexOf(+v);i<0?l.push(+v):l.splice(i,1)},
 autgo(){const g=guia(S.ag);V=null;abreTela(g);return 1},
 autj(){const g=guia(S.ag);V=null;if(abreTela(g))comecaJ(g);return 1},
 autv(){const v=V;V=null;if(!v)return A.volta();const s=x.S();Object.assign(s,v.s);Object.assign(s.kd,v.kd);Object.assign(s.mo,v.mo);Object.assign(s.rq,v.rq);x.voltou();tudo();$('#main').scrollTop=v.sc;if(v.D)abrir(v.D);if(v.ax){v.ax.removeAttribute('open');document.body.append(v.ax);v.ax.showModal()}return 1},
 oque(){modo?desliga():liga();return 1}
});
I.autq=t=>{S.aq=t.value;S.ag='';S.at=''};

// ---------- "Fazer junto comigo": um cartão mostra o passo e acende o lugar certo ----------
const jt=cria('div',{id:'junto',popover:'manual',role:'status'}), luz=cria('div',{id:'luz',popover:'manual','aria-hidden':'true'});document.body.append(luz,jt);
let J=null,rel;
const vis=e=>e.getClientRects().length&&getComputedStyle(e).visibility!='hidden', alvoJ=()=>{const s=J?.g.p[J.i]?.s;if(!s)return null;const e=[...document.querySelectorAll(s)].find(vis);if(e)return e;/* o item está dentro de uma área fechada do menu do alto: aponta a área */const m=s.match(/^\[data-a=(\w+)\](?:\[data-v=(\w+)\])?$/),l=s=='#oque'?['#quem']:m?[`.nvm [data-ac~="${m[1]}|${m[2]||''}"]`,'.nvm [data-pn=tudo]']:[];return l.map(x=>document.querySelector(x)).find(x=>x&&vis(x))||null};
function comecaJ(g){J={g,i:Math.max(0,g.p.findIndex(p=>!p.ok)),r:0};clearInterval(rel);rel=setInterval(tica,260);pintaJ()}
function paraJ(){J=null;clearInterval(rel);for(const e of[jt,luz])if(e.matches(':popover-open'))e.hidePopover()}
function anda(n){if(!J)return;J.i+=n;J.r=0;if(J.i>=J.g.p.length){const t=J.g.t;paraJ();return avisa(`Pronto! Você terminou: ${t}.`)}J.i=Math.max(0,J.i);pintaJ()}
function pintaJ(){const n=J.g.p.length,u=J.i==n-1;jt.innerHTML=`<div class="jh"><small>Passo ${J.i+1} de ${n}</small><button type="button" class="xis" data-j="x" aria-label="Parar a ajuda">${ic('x')}</button></div><u><s style="width:${(J.i+1)/n*100}%"></s></u><p>${esc(J.g.p[J.i].x)}</p><div class="jb">${J.i?'<button type="button" class="b" data-j="-1">Voltar</button>':''}<button type="button" class="b go" data-j="1">${u?'Terminei':'Próximo'}</button></div>`;tica()}
function tica(){if(!J)return;if(document.documentElement.dataset.ok!='1'||document.querySelector('#portao:not([hidden])')?.getClientRects().length)return paraJ();
 const c=inf.open?null:casa();if(c)for(const e of[luz,jt]){if(e.parentNode!==c)c.append(e);if(!e.matches(':popover-open'))e.showPopover()}
 const a=alvoJ();if(!a||inf.open){luz.style.opacity=0;return}if(!J.r){J.r=1;a.scrollIntoView({block:'nearest'})}
 const r=a.getBoundingClientRect();luz.style.cssText=`opacity:1;left:${r.left-5}px;top:${r.top-5}px;width:${r.width+10}px;height:${r.height+10}px`;
 // o cartão sai da frente do lugar aceso
 const j=jt.getBoundingClientRect(),bate=r.right>j.left-8&&r.bottom>j.top-8&&r.left<j.right+8&&r.top<j.bottom+8;if(bate)jt.classList.toggle('sobe')}
jt.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-j]');if(b)b.dataset.j=='x'?paraJ():anda(+b.dataset.j)});
jt.addEventListener('keydown',e=>e.stopPropagation());
document.addEventListener('click',e=>{if(!J||modo)return;const s=J.g.p[J.i]?.s;if(s&&e.target.closest?.(s)&&!e.target.closest('input,select,textarea')){const j=J,i=J.i;setTimeout(()=>{if(J===j&&J.i==i)anda(1)},420)}},true);
AJ.teste={TM,PT,BT,MO,RE,TE,GU,guia,procura,achou,nz};
};
