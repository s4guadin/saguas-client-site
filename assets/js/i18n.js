/* SAGUAS Client — PT/EN interface switch. No dependencies. */
(() => {
  'use strict';

  const STRINGS = [
  [
    "Versão 1.5.0 · 31 de dezembro de 2026",
    "Version 1.5.0 · December 31, 2026"
  ],
  [
    "Alt+Tab mais rápido em tela cheia",
    "A faster Alt+Tab in fullscreen"
  ],
  [
    "Uma opção nova em Saguas › Aparência › Tela usa a resolução do monitor, o que deixa a ida e a volta do jogo mais rápidas. Vem desligada.",
    "A new option under Saguas › Appearance › Screen uses the resolution of the monitor, which makes leaving and coming back to the game faster. Off by default."
  ],
  [
    "O jogo se identifica como SAGUAS Client",
    "The game identifies itself as SAGUAS Client"
  ],
  [
    "Nas propriedades do arquivo, o Windows agora mostra SAGUAS Client no lugar de DDNet.",
    "In the file properties, Windows now shows SAGUAS Client instead of DDNet."
  ],
  [
    "Base DDNet 20.3 · 1º de janeiro de 2027",
    "Based on DDNet 20.3 · January 1, 2027"
  ],
  [
    "Versão 1.4.1 · 31 de dezembro de 2026",
    "Version 1.4.1 · December 31, 2026"
  ],
  [
    "Versão 1.4.0 · 31 de dezembro de 2026",
    "Version 1.4.0 · December 31, 2026"
  ],
  [
    "Versão 1.3.0 · 30 de dezembro de 2026",
    "Version 1.3.0 · December 30, 2026"
  ],
  [
    "Versão 1.2.0 · 29 de dezembro de 2026",
    "Version 1.2.0 · December 29, 2026"
  ],
  [
    "Removido",
    "Removed"
  ],
  [
    "Base DDNet 20.3",
    "Based on DDNet 20.3"
  ],
  [
    "O cliente passou a usar o DDNet 20.3, com tudo o que veio nessa versão do jogo.",
    "The client moved to DDNet 20.3, with everything that came in that version of the game."
  ],
  [
    "Avisos de menção em inglês",
    "Mention notices in English"
  ],
  [
    "Os avisos de que alguém marcou você com o jogo minimizado apareciam em inglês.",
    "The notices that somebody tagged you while the game was minimized showed up in English."
  ],
  [
    "Atualização automática",
    "Automatic updates"
  ],
  [
    "Com o jogo no menu, o cliente procura versões novas e se atualiza sozinho. Dá para desligar em Saguas › Perfil › Créditos.",
    "With the game on the menu, the client looks for new versions and updates itself. It can be turned off in Saguas › Profile › Credits."
  ],
  [
    "Divulgação da live",
    "Live announcement"
  ],
  [
    "Avisa no chat geral do servidor quando você está ao vivo na Twitch. Vem desligada.",
    "It tells the server chat when you are live on Twitch. Off by default."
  ],
  [
    "Martelo do Gores",
    "Gores hammer"
  ],
  [
    "Com a pistola na mão, o clique bate com o martelo e o gancho volta para a pistola.",
    "With the gun in hand, the click hits with the hammer and the hook brings the gun back."
  ],
  [
    "Cores novas",
    "New colours"
  ],
  [
    "O visual do cliente passou para o verde petróleo escuro.",
    "The look of the client moved to dark petrol green."
  ],
  [
    "Queda ao baixar skin dentro de um servidor",
    "Crash when downloading a skin inside a server"
  ],
  [
    "O jogo fechava ao baixar uma skin pela Loja enquanto você estava em um servidor.",
    "The game closed when downloading a skin from the Shop while you were on a server."
  ],
  [
    "Praticar",
    "Practice"
  ],
  [
    "O treino numa cópia local do mapa saiu do cliente.",
    "Practice on a local copy of the map left the client."
  ],
  [
    "Mensagens da equipe SAGUAS",
    "Messages from the SAGUAS team"
  ],
  [
    "Recados da equipe do cliente aparecem no chat do jogo.",
    "Notes from the client team appear in the game chat."
  ],
  [
    "Mouse parado depois de Alt+Tab",
    "Mouse stuck after Alt+Tab"
  ],
  [
    "Ao voltar para o jogo com o chat aberto, o mouse ficava sem responder.",
    "Coming back to the game with the chat open left the mouse unresponsive."
  ],
  [
    "Em partida",
    "In a match"
  ],
  [
    "Compartilhar a sua música vem desligado e precisa ser ligado de novo a cada vez que você abre o cliente. Só o som do seu app de música é gravado, nunca o microfone nem o resto do computador, e só enquanto alguém está ouvindo. O áudio passa por um servidor público, sem criptografia.",
    "Sharing your music is off by default and has to be turned on again every time you open the client. Only the sound of your music app is recorded, never the microphone or the rest of the computer, and only while somebody is listening. The audio goes through a public server, without encryption."
  ],
  [
    "Base DDNet 20.3 · 29 de dezembro de 2026",
    "Based on DDNet 20.3 · December 29, 2026"
  ],
  [
    "Versão 1.1.2 · 28 de dezembro de 2026",
    "Version 1.1.2 · December 28, 2026"
  ],
  [
    "Previsão de input refeita",
    "Input prediction rebuilt"
  ],
  [
    "Os modos antigos saíram e entraram Input Saguas, SG1, SG2 e SG3, com ajuste separado para o seu tee e para os outros. O gancho não aparece mais duplicado.",
    "The old modes are gone and Input Saguas, SG1, SG2 and SG3 took their place, adjusted separately for your tee and for the others. The hook no longer shows up twice."
  ],
  [
    "AntiPing sem os pulos dos outros",
    "AntiPing without the jumps of other tees"
  ],
  [
    "Quando o AntiPing erra o palpite, o outro tee volta ao lugar aos poucos em vez de pular. Dá para ver sua posição real enquanto está congelado.",
    "When antiping guesses wrong, the other tee slides back into place instead of jumping. You can see your real position while frozen."
  ],
  [
    "Modo gores",
    "Gores mode"
  ],
  [
    "Depois da martelada, o cliente devolve sozinho a arma que você estava usando. A troca espera o servidor confirmar o golpe.",
    "After a hammer hit, the client brings back the weapon you were using on its own. The switch waits for the server to confirm the swing."
  ],
  [
    "Voto não automático em troca de mapa",
    "Automatic no vote on map changes"
  ],
  [
    "Votação de mapa no meio de um run longo leva não, por tempo ou por porcentagem do mapa. Votações sobre jogadores ficam com você.",
    "A map vote in the middle of a long run gets a no, by time or by percentage of the map. Votes about players stay with you."
  ],
  [
    "Outro nome perto da chegada",
    "A different name near the finish"
  ],
  [
    "Escolha o nome e a distância. O cliente troca ao chegar perto e devolve o antigo quando você se afasta.",
    "Pick the name and the distance. The client switches when you get close and puts the old one back once you are away."
  ],
  [
    "Treino rápido",
    "Fast practice"
  ],
  [
    "O comando sg_practice cria uma cópia local do mapa onde só você se move. /freeze, /hammer e /tp funcionam ali e não chegam ao servidor.",
    "The sg_practice command builds a local copy of the map where only you move. /freeze, /hammer and /tp work in there and never reach the server."
  ],
  [
    "Progresso do mapa",
    "Map progress"
  ],
  [
    "Uma porcentagem em cima da contagem de espectadores mostra o quanto do mapa você já andou.",
    "A percentage above the spectator count shows how far along the map you are."
  ],
  [
    "Configurações em quatro categorias",
    "Settings in four categories"
  ],
  [
    "As abas viraram um menu lateral com Jogo, Aparência, Comunidade e Perfil, e os cartões de cada página ganharam visual novo.",
    "The tabs became a side menu with Game, Appearance, Community and Profile, and the cards on each page got a new look."
  ],
  [
    "Modo desempenho e proporção 5:4",
    "Performance mode and a 5:4 ratio"
  ],
  [
    "O modo desempenho desliga partículas e efeitos para ganhar quadros, com opção de manter as explosões. A lista de proporções ganhou o 5:4.",
    "Performance mode turns off particles and effects to gain frames, with the option to keep explosions. The ratio list gained 5:4."
  ],
  [
    "Versão 1.1.1 · 21 de dezembro de 2026",
    "Version 1.1.1 · December 21, 2026"
  ],
  [
    "59,1 MB",
    "59.1 MB"
  ],
  [
    "Música compartilhada",
    "Shared music"
  ],
  [
    "Embaixo do player aparece quem está usando o cliente. Compartilhe o som do seu app de música ou ouça a música de uma pessoa.",
    "The people using the client appear below the player. Share the sound of your music app or listen to one person’s music."
  ],
  [
    "Cortes na fala do chat de voz",
    "Voice chat cutting out"
  ],
  [
    "A voz agora prefere o HiveMQ. O servidor anterior descartava tudo acima de dez mensagens por segundo.",
    "Voice now prefers HiveMQ. The previous server dropped everything above ten messages per second."
  ],
  [
    "A tradução do chat vem ligada. Para traduzir, o cliente envia ao Google Tradutor as mensagens que você recebe, inclusive as de equipe e os sussurros. Se o Google bloquear sua conexão, elas passam pelo servidor SAGUAS. Você pode desligar em Configurações, Saguas, Tradução.",
    "Chat translation is on by default. To translate, the client sends the messages you receive to Google Translate, including team messages and whispers. If Google blocks your connection, they go through the SAGUAS server. You can turn it off in Settings, Saguas, Translation."
  ],
  [
    "O login com Discord é opcional. Ao vincular seu nick do KoG, ele e seus pontos vão para o servidor de conquistas do SAGUAS.",
    "Logging in with Discord is optional. When you link your KoG name, it and your points go to the SAGUAS achievements server."
  ],
  [
    "Base DDNet 20.3 · 21 de dezembro de 2026",
    "Based on DDNet 20.3 · December 21, 2026"
  ],
  [
    "Corrigido",
    "Fixed"
  ],
  [
    "Versão 1.1.0 · 19 de dezembro de 2026",
    "Version 1.1.0 · December 19, 2026"
  ],
  [
    "Tradução do chat",
    "Chat translation"
  ],
  [
    "A tradução aparece embaixo da mensagem original. Suas mensagens também podem sair em outro idioma. São 32 idiomas.",
    "The translation appears below the original message. Your messages can also go out in another language. 32 languages."
  ],
  [
    "Conquistas do KoG",
    "KoG achievements"
  ],
  [
    "Entre com o Discord, vincule seu nick do KoG e receba cargos no servidor ao cumprir objetivos.",
    "Log in with Discord, link your KoG name and receive server roles as you complete goals."
  ],
  [
    "Quem está te observando",
    "Who is watching you"
  ],
  [
    "Os nomes aparecem embaixo da contagem de espectadores. Um ? marca quem talvez esteja observando.",
    "Names appear below the spectator count. A ? marks players who may be watching."
  ],
  [
    "Player de música",
    "Music player"
  ],
  [
    "Com o chat fechado, fica só o símbolo do SAGUAS com ondas de som. Ao abrir o chat, ele cresce até virar o player.",
    "With the chat closed, only the SAGUAS symbol stays, with sound waves. Open the chat and it grows into the player."
  ],
  [
    "Aviso na tela com o tee de cada pessoa e medidor de microfone nas configurações.",
    "On-screen list with each person’s tee and a microphone meter in the settings."
  ],
  [
    "Jogadores na mesma sala que não se ouviam",
    "Players in the same room who could not hear each other"
  ],
  [
    "Ao trocar de sala, duas pessoas podiam ficar em servidores de voz diferentes.",
    "After changing rooms, two people could end up on different voice servers."
  ],
  [
    "Entrar no servidor",
    "Join the server"
  ],
  [
    "Abrir o Discord",
    "Open Discord"
  ],
  [
    "Conte o que aconteceu no Discord do SAGUAS Client. Se puder, mande uma captura de tela e diga em qual mapa ou servidor você estava. Para problemas da base DDNet, use os canais oficiais do DDNet.",
    "Tell us what happened on the SAGUAS Client Discord. If you can, send a screenshot and say which map or server you were on. For issues with the DDNet base, use the official DDNet channels."
  ],
  [
    "O que o cliente envia pela internet?",
    "What does the client send over the internet?"
  ],
  [
    "A contagem de jogadores SAGUAS envia seu nick e o servidor em que você está a um serviço público. Ela vem ligada e pode ser desativada nas configurações do SAGUAS. O chat de voz vem desligado; quando você liga, o áudio passa por servidores públicos sem criptografia, e quem souber o nome da sala pode ouvir. Não use para assuntos privados.",
    "The SAGUAS player count sends your nickname and current server to a public service. It is on by default and can be turned off in the SAGUAS settings. Voice chat is off by default; when you turn it on, audio goes through public servers without encryption, and anyone who knows the room name can listen. Do not use it for private matters."
  ],
  [
    "Base DDNet 20.3 · 19 de dezembro de 2026",
    "Based on DDNet 20.3 · December 19, 2026"
  ],
  [
    "Novo",
    "New"
  ],
  [
    "Melhorado",
    "Improved"
  ],
  [
    "Chat de voz",
    "Voice chat"
  ],
  [
    "Salas por nome, com tecla para falar ou microfone aberto, mudo, volume e aviso de quem está falando.",
    "Named rooms, with push-to-talk or open microphone, mute, volume and a list of who is talking."
  ],
  [
    "Uma tecla esconde o que você escolher: HUD, chat, avisos, nomes, efeitos ou placar.",
    "One key hides whatever you choose: HUD, chat, notices, names, effects or scoreboard."
  ],
  [
    "Jogadores SAGUAS por servidor",
    "SAGUAS players per server"
  ],
  [
    "A lista de servidores mostra quantas pessoas estão usando o cliente em cada um.",
    "The server browser shows how many people are using the client on each server."
  ],
  [
    "Configurações do SAGUAS",
    "SAGUAS settings"
  ],
  [
    "Menu lateral por assunto, páginas no mesmo estilo e uma página de créditos.",
    "A sidebar grouped by subject, pages in one style and a credits page."
  ],
  [
    "Selo e perfil KoG",
    "Badge and KoG profile"
  ],
  [
    "Selo com tamanho e posição ajustáveis, também no nome do jogador. Perfil KoG reorganizado.",
    "Badge with adjustable size and position, also on name plates. Reorganized KoG profile."
  ],
  [
    "Deixe com a sua cor.",
    "Make it your color."
  ],
  [
    "Escolha uma cor e o S muda na hora. Depois ele acompanha o seu mouse pela página.",
    "Pick a color and the S changes right away. Then it follows your mouse down the page."
  ],
  [
    "Cor do S",
    "Color of the S"
  ],
  [
    "Ouro",
    "Gold"
  ],
  [
    "Verde",
    "Green"
  ],
  [
    "Azul",
    "Blue"
  ],
  [
    "Rosa",
    "Pink"
  ],
  [
    "Vermelho",
    "Red"
  ],
  [
    "Prata",
    "Silver"
  ],
  [
    "Símbolo do SAGUAS Client: um S com coroa",
    "SAGUAS Client symbol: an S with a crown"
  ],
  [
    "Pular para o conteúdo",
    "Skip to content"
  ],
  [
    "Início",
    "Home"
  ],
  [
    "Recursos",
    "Features"
  ],
  [
    "Galeria",
    "Gallery"
  ],
  [
    "Dúvidas",
    "FAQ"
  ],
  [
    "Comunidade",
    "Community"
  ],
  [
    "Baixar",
    "Download"
  ],
  [
    "Baixar agora",
    "Download now"
  ],
  [
    "Ver recursos",
    "Explore features"
  ],
  [
    "DDNet 20.3 · Cliente customizado",
    "DDNet 20.3 · Custom client"
  ],
  [
    "Leve sua",
    "Take your"
  ],
  [
    "experiência DDNet",
    "DDNet experience"
  ],
  [
    "mais longe.",
    "further."
  ],
  [
    "Chat traduzido, chat de voz, modo foco e estatísticas de mapa em um cliente DDNet 20.3 — sem alterar o jogo, as regras ou o servidor.",
    "Translated chat, voice chat, focus mode and map statistics in a DDNet 20.3 client — without changing the game, the rules or the server."
  ],
  [
    "Versão",
    "Version"
  ],
  [
    "Gratuito",
    "Free"
  ],
  [
    "— Menu principal",
    "— Main menu"
  ],
  [
    "Saguas · Entrada",
    "Saguas · Input"
  ],
  [
    "10 modos",
    "10 modes"
  ],
  [
    "em jogo",
    "in game"
  ],
  [
    "Plataforma",
    "Platform"
  ],
  [
    "Escopo",
    "Scope"
  ],
  [
    "Somente cliente",
    "Client only"
  ],
  [
    "Licença base",
    "Base license"
  ],
  [
    "Tudo que o cliente adiciona.",
    "Everything the client adds."
  ],
  [
    "Nada que muda o jogo.",
    "Nothing that changes the game."
  ],
  [
    "Recursos reais da versão 1.5.1, organizados por área. Tudo opcional, pensado para melhorar a experiência sem mudar as regras do DDNet.",
    "Real features from version 1.5.1, organized by area. All optional, built to improve the experience without changing DDNet's rules."
  ],
  [
    "Todos",
    "All"
  ],
  [
    "Jogabilidade",
    "Gameplay"
  ],
  [
    "Interface e HUD",
    "Interface & HUD"
  ],
  [
    "Customização",
    "Customization"
  ],
  [
    "Desempenho",
    "Performance"
  ],
  [
    "Ferramentas",
    "Tools"
  ],
  [
    "Modo foco",
    "Focus mode"
  ],
  [
    "Oculte chat, nomes, placar e HUD para focar na corrida, escolhendo o que fica visível. Você continua podendo digitar e receber mensagens normalmente.",
    "Hide chat, names, scoreboard and HUD to focus on the run, choosing what stays visible. You can still type and receive messages normally."
  ],
  [
    "Predefinição de antiping",
    "Antiping preset"
  ],
  [
    "Aplique uma predefinição competitiva de antiping com um clique e restaure os valores anteriores quando quiser.",
    "Apply a competitive antiping preset in one click and restore your previous values whenever you want."
  ],
  [
    "Editor de HUD",
    "HUD editor"
  ],
  [
    "Arraste os módulos, redimensione pelo canto, encaixe nas bordas ou no centro e redefina a disposição. Sua organização fica salva automaticamente.",
    "Drag the modules, resize from the corner, snap to edges or center and reset the layout. Your arrangement is saved automatically."
  ],
  [
    "7 elementos de HUD",
    "7 HUD elements"
  ],
  [
    "Marca d'água, relógio, velocidade, aviso de predição, cronômetro de corrida, combo de gancho e previsão de chegada — todos posicionáveis no editor e ativados de forma independente.",
    "Watermark, clock, speed, prediction warning, run timer, hook combo and finish ETA — all positionable in the editor and toggled independently."
  ],
  [
    "Indicador fora da tela",
    "Off-screen indicator"
  ],
  [
    "Uma seta aponta para a sua tee quando ela sai da câmera, com escala ajustável, distância opcional em tiles e opção de aparecer só em modos de corrida.",
    "An arrow points to your tee when it leaves the camera, with adjustable scale, optional distance in tiles and an option to appear in race modes only."
  ],
  [
    "Tee congelada e rastros",
    "Frozen tee and trails"
  ],
  [
    "Marca tees congeladas com um losango de gelo e desenha um rastro que desvanece atrás da sua própria tee, com duração configurável.",
    "Marks frozen tees with an ice diamond and draws a fading trail behind your own tee, with a configurable duration."
  ],
  [
    "Fontes do HUD",
    "HUD fonts"
  ],
  [
    "Escolha entre as fontes disponíveis no DDNet — DejaVu Sans, Glow Sans J Compressed Book e Source Han Sans — para deixar o HUD com o seu estilo.",
    "Choose from the fonts available in DDNet — DejaVu Sans, Glow Sans J Compressed Book and Source Han Sans — to give the HUD your own style."
  ],
  [
    "Estúdio de temas",
    "Theme Studio"
  ],
  [
    "Personalize as cores principais da interface ao vivo, ajuste os tons que preferir e salve sua paleta. Volte ao tema padrão quando quiser.",
    "Customize the main interface colors live, tweak the shades you prefer and save your palette. Return to the default theme whenever you want."
  ],
  [
    "Perfis e sincronização",
    "Profiles and sync"
  ],
  [
    "Salve perfis nomeados com suas configurações, compare diferenças e combine apenas os ajustes que quiser de cada perfil.",
    "Save named profiles with your settings, compare differences and merge only the adjustments you want from each profile."
  ],
  [
    "Lista de guerra e notas",
    "War list and notes"
  ],
  [
    "Cadastre nomes ou clãs com motivo, receba aviso no chat ao entrar e destaque o nome em vermelho. Notas locais por jogador ou servidor avisam quando alguém entra.",
    "Register names or clans with a reason, get a chat notice when they join and highlight the name in red. Local per-player or per-server notes warn you when someone joins."
  ],
  [
    "Roda de atalhos",
    "Bind wheel"
  ],
  [
    "Roda radial com até 12 atalhos: segure a tecla, escolha o segmento com o mouse e solte para executar. Esc cancela sem executar.",
    "A radial wheel with up to 12 shortcuts: hold the key, pick a segment with the mouse and release to run it. Esc cancels without running."
  ],
  [
    "Entrada rápida",
    "Fast input"
  ],
  [
    "Reduz o atraso visual dos seus comandos no cliente, sem alterar o que é enviado ao servidor.",
    "Reduces the visual delay of your commands on the client, without changing what is sent to the server."
  ],
  [
    "Previsão de chegada",
    "Finish prediction"
  ],
  [
    "Estima o progresso e o tempo restante até a linha de chegada, exibindo a previsão direto no HUD.",
    "Estimates progress and time left to the finish line, showing the prediction right on the HUD."
  ],
  [
    "Previsão mais rápida",
    "Faster prediction"
  ],
  [
    "O cálculo da previsão é reaproveitado ao voltar para um mapa já visitado, deixando a estimativa pronta mais rápido.",
    "The prediction calculation is reused when you return to a map you already visited, so the estimate is ready sooner."
  ],
  [
    "Laboratório Sg",
    "Sg Lab"
  ],
  [
    "Cronômetro por mapa com tempos parciais manuais, recorde pessoal salvo e comparação de tempos no HUD durante a corrida.",
    "Per-map timer with manual splits, a saved personal record and time comparison on the HUD during the run."
  ],
  [
    "Mapa e estatísticas Sg",
    "Sg map and stats"
  ],
  [
    "Consultas rápidas do mapa carregado e da sessão, com as teclas mais usadas e o desempenho do jogo.",
    "Quick lookups of the loaded map and the session, with your most used keys and game performance."
  ],
  [
    "Diagnóstico de atalhos Sg",
    "Sg bind doctor"
  ],
  [
    "Verifica seus atalhos e aponta teclas duplicadas ou comandos inválidos, ajudando a limpar predefinições antigas.",
    "Checks your binds and points out duplicate keys or invalid commands, helping clean up old presets."
  ],
  [
    "Kit de demos Sg",
    "Sg demo kit"
  ],
  [
    "Atalhos para marcar a linha do tempo, cortar início e fim, pausar, ajustar a velocidade e salvar reproduções das demos do DDNet.",
    "Shortcuts to mark the timeline, trim start and end, pause, adjust speed and save DDNet demo replays."
  ],
  [
    "Veja o cliente",
    "See the client"
  ],
  [
    "em ação.",
    "in action."
  ],
  [
    "Capturas reais do SAGUAS Client, feitas na versão 1.2.0. Clique em qualquer imagem para ampliar e navegar pela galeria.",
    "Real screenshots of SAGUAS Client, taken on version 1.2.0. Click any image to enlarge and browse the gallery."
  ],
  [
    "Todas",
    "All"
  ],
  [
    "Configurações",
    "Settings"
  ],
  [
    "Novo visual",
    "New look"
  ],
  [
    "Menu principal",
    "Main menu"
  ],
  [
    "Aparência",
    "Appearance"
  ],
  [
    "Gráficos",
    "Graphics"
  ],
  [
    "Recursos do jogo",
    "Game assets"
  ],
  [
    "Entrada",
    "Input"
  ],
  [
    "Selo",
    "Badge"
  ],
  [
    "Tela",
    "Screen"
  ],
  [
    "Vídeos",
    "Videos"
  ],
  [
    "Espaço para clipes de jogabilidade",
    "Room for gameplay clips"
  ],
  [
    "Área pronta para receber vídeos oficiais do SAGUAS Client diretamente na página. A galeria acima reúne capturas reais do SAGUAS Client.",
    "A space ready for official SAGUAS Client videos right on the page. The gallery above collects real screenshots of SAGUAS Client."
  ],
  [
    "Em breve",
    "Coming soon"
  ],
  [
    "Sem vídeos publicados",
    "No videos published yet"
  ],
  [
    "Quando um clipe oficial for divulgado, ele aparece aqui.",
    "When an official clip is released, it will appear here."
  ],
  [
    "Pronto para entrar",
    "Ready to jump"
  ],
  [
    "no jogo?",
    "into the game?"
  ],
  [
    "Baixe o pacote portátil do SAGUAS Client 1.5.1, extraia e execute DDNet.exe. Sem instalador — suas configurações e dados ficam guardados na sua pasta de usuário.",
    "Download the portable SAGUAS Client 1.5.1 package, extract it and run DDNet.exe. No installer — your settings and data stay in your user folder."
  ],
  [
    "Ver histórico",
    "View changelog"
  ],
  [
    "· Pacote ZIP portátil",
    "· Portable ZIP package"
  ],
  [
    "Extraia",
    "Extract"
  ],
  [
    "Descompacte o ZIP em uma pasta.",
    "Unzip the ZIP into a folder."
  ],
  [
    "Execute",
    "Run"
  ],
  [
    "Abra DDNet.exe para iniciar o jogo.",
    "Open DDNet.exe to start the game."
  ],
  [
    "Configure",
    "Configure"
  ],
  [
    "Entre no jogo e abra Configurações → SAGUAS.",
    "Launch the game and open Settings → SAGUAS."
  ],
  [
    "Ficha do pacote",
    "Package details"
  ],
  [
    "Disponível",
    "Available"
  ],
  [
    "Pacote",
    "Package"
  ],
  [
    "ZIP portátil ·",
    "Portable ZIP ·"
  ],
  [
    "Conteúdo",
    "Contents"
  ],
  [
    "Jogo completo, mapas e recursos",
    "Full game, maps and assets"
  ],
  [
    "O executável não é assinado digitalmente nesta versão; o Windows SmartScreen pode exibir um aviso. Seus dados de jogo são preservados entre atualizações.",
    "The executable is not digitally signed in this version; Windows SmartScreen may show a warning. Your game data is preserved across updates."
  ],
  [
    "Perguntas",
    "Frequently"
  ],
  [
    "frequentes.",
    "asked questions."
  ],
  [
    "O básico sobre instalação, atualização, gratuidade e escopo do SAGUAS Client 1.5.1. Não achou a resposta? Fale com a gente pelo Discord, na seção",
    "The basics about installing, updating, pricing and scope of SAGUAS Client 1.5.1. Can't find your answer? Talk to us on Discord, in the"
  ],
  [
    ".",
    " section."
  ],
  [
    "Como instalar o cliente?",
    "How do I install the client?"
  ],
  [
    "Baixe o arquivo ZIP, extraia",
    "Download the ZIP file, extract"
  ],
  [
    "todo o conteúdo",
    "all of the contents"
  ],
  [
    "para uma pasta e execute DDNet.exe. Não há instalador. Seus dados de jogo ficam guardados na pasta de usuário do DDNet.",
    "into a folder and run DDNet.exe. There is no installer. Your game data stays in the DDNet user folder."
  ],
  [
    "Como atualizar?",
    "How do I update?"
  ],
  [
    "Da 1.4.0 em diante o cliente se atualiza sozinho: deixe o jogo aberto no menu e ele baixa a versão nova. Dá para desligar em Configurações › Saguas › Perfil › Créditos. Vindo de uma versão mais antiga, baixe o pacote uma vez e substitua os arquivos do jogo. Suas configurações e estatísticas ficam na pasta de usuário do DDNet, fora da pasta do jogo, e não são apagadas.",
    "From 1.4.0 on the client updates itself: leave the game open on the menu and it downloads the new version. It can be turned off in Settings › Saguas › Profile › Credits. Coming from an older version, download the package once and replace the game files. Your settings and statistics stay in the DDNet user folder, outside the game folder, and are not deleted."
  ],
  [
    "O cliente é gratuito?",
    "Is the client free?"
  ],
  [
    "Sim. O SAGUAS Client é gratuito, sem mensalidade ou assinatura. A base DDNet 20.3 e o código do cliente seguem a licença zlib. O executável não tem assinatura digital nesta versão, então o Windows SmartScreen pode exibir um aviso ao abrir.",
    "Yes. SAGUAS Client is free, with no subscription. The DDNet 20.3 base and the client code follow the zlib license. The executable is not digitally signed in this version, so Windows SmartScreen may show a warning when you open it."
  ],
  [
    "Quais funcionalidades estão disponíveis?",
    "Which features are available?"
  ],
  [
    "Tradução do chat, chat de voz, modo foco, estatísticas de mapa, conquistas do KoG com cargos no Discord, nomes de quem está te observando, alertas e resposta automática AFK, previsão de entrada com nove modos, player de música com música compartilhada, loja Teedata, perfil KoG, avisos do chat da Twitch, proporção de tela personalizada, selo do cliente e contagem de jogadores SAGUAS por servidor.",
    "Chat translation, voice chat, focus mode, map statistics, KoG achievements with Discord roles, names of who is watching you, alerts and AFK auto-reply, input prediction with nine modes, music player with shared music, Teedata shop, KoG profile, Twitch chat notifications, custom screen ratio, client badge and SAGUAS player count per server."
  ],
  [
    "O cliente muda o jogo ou o servidor?",
    "Does the client change the game or the server?"
  ],
  [
    "Não. O SAGUAS Client não altera as regras, a física nem a comunicação com os servidores do DDNet. As estatísticas de mapa ficam guardadas no seu computador.",
    "No. SAGUAS Client does not change the rules, the physics or the communication with DDNet servers. Map statistics are stored on your computer."
  ],
  [
    "Como reportar problemas?",
    "How do I report issues?"
  ],
  [
    "Ainda não há canal oficial de suporte do SAGUAS publicado. Quando o Discord ou outro canal for definido, ele aparecerá na seção",
    "There is no official SAGUAS support channel yet. When Discord or another channel is defined, it will appear in the"
  ],
  [
    "e o link de suporte ficará disponível aqui. Para problemas da base DDNet, use os canais oficiais do DDNet.",
    "section and the support link will be available here. For issues with the DDNet base, use the official DDNet channels."
  ],
  [
    "Abrir canal de suporte",
    "Open support channel"
  ],
  [
    "Fora do jogo,",
    "Beyond the game,"
  ],
  [
    "na comunidade.",
    "in the community."
  ],
  [
    "Entre no servidor do SAGUAS Client ou acompanhe os canais oficiais do DDNet.",
    "Join the SAGUAS Client server or follow the official DDNet channels."
  ],
  [
    "Comunidade DDNet",
    "DDNet community"
  ],
  [
    "Site oficial, downloads, notícias e documentação do DDNet.",
    "Official DDNet site, downloads, news and documentation."
  ],
  [
    "Visitar site",
    "Visit site"
  ],
  [
    "Discussões de desenvolvimento e comunidade no servidor oficial do DDNet.",
    "Development and community discussions on the official DDNet server."
  ],
  [
    "Entrar no Discord",
    "Join the Discord"
  ],
  [
    "Código",
    "Code"
  ],
  [
    "Repositório oficial da base DDNet no GitHub.",
    "Official DDNet base repository on GitHub."
  ],
  [
    "Ver repositório",
    "View repository"
  ],
  [
    "Canais SAGUAS",
    "SAGUAS channels"
  ],
  [
    "Discord do SAGUAS Client",
    "SAGUAS Client Discord"
  ],
  [
    "Tire dúvidas, relate problemas, mande ideias e encontre gente para jogar.",
    "Ask questions, report problems, share ideas and find people to play with."
  ],
  [
    "Um cliente DDNet 20.3 feito no Brasil, com chat de voz, modo foco e estatísticas de mapa — sem alterar o jogo.",
    "A DDNet 20.3 client made in Brazil, with voice chat, focus mode and map statistics — without changing the game."
  ],
  [
    "Histórico",
    "Changelog"
  ],
  [
    "© 2026 SAGUAS Client. Base DDNet 20.3 © DDNet Team · licença zlib. Projeto baseado em DDNet, não mantido pela equipe do DDNet. Créditos de referência: TClient e BestClient.",
    "© 2026 SAGUAS Client. DDNet 20.3 base © DDNet Team · zlib license. Project based on DDNet, not maintained by the DDNet team. Reference credits: TClient and BestClient."
  ],
  [
    "Voltar ao topo",
    "Back to top"
  ],
  [
    "Use ← → para navegar · Esc para fechar",
    "Use ← → to navigate · Esc to close"
  ],
  [
    "Anterior",
    "Previous"
  ],
  [
    "Próxima",
    "Next"
  ],
  [
    "Base DDNet 20.3 · Etapas 0 a 7 concluídas",
    "DDNet 20.3 base · Stages 0 to 7 complete"
  ],
  [
    "Estúdio de temas, notas, sincronização e kit de demos",
    "Theme Studio, notes, sync and demo kit"
  ],
  [
    "Edição de paleta ao vivo, notas locais por jogador com aviso na entrada, comparação e combinação de perfis e atalhos para marcar, cortar e salvar reproduções de demo.",
    "Live palette editing, local per-player notes with a join notice, profile comparison and merging, plus shortcuts to mark, trim and save demo replays."
  ],
  [
    "Previsão de conclusão com progresso e tempo estimado no HUD, cálculo aos poucos para não pesar e reaproveitamento de mapas já visitados.",
    "Finish estimate with progress and estimated time on the HUD, computed gradually to stay light and reused for maps already visited."
  ],
  [
    "Ferramentas SAGUAS 1",
    "SAGUAS Tools 1"
  ],
  [
    "Laboratório Sg com cronômetro, recorde e tempos parciais; consultas do mapa e da sessão; verificação de atalhos; câmera de demo com desvio e campo de visão; cronômetro de corrida e combo de gancho no HUD.",
    "Sg Lab with timer, personal record and splits; map and session lookups; shortcut checking; demo camera with drift and field of view; run timer and hook combo on the HUD."
  ],
  [
    "Perfis de configuração nomeados, lista de guerra com aviso e destaque no nome, e roda de atalhos radial de até 12 atalhos.",
    "Named config profiles, war list with a join notice and name highlight, and a radial bind wheel with up to 12 shortcuts."
  ],
  [
    "Melhorias de jogabilidade",
    "Gameplay QoL"
  ],
  [
    "Entrada rápida, modo foco com opções independentes, predefinição de antiping com restauração, aviso de predição no HUD e melhorias no indicador de jogador.",
    "Fast input, focus mode with independent options, antiping preset with restore, prediction warning on the HUD and player indicator improvements."
  ],
  [
    "HUD e visuais base",
    "HUD and base visuals"
  ],
  [
    "Layout de HUD salvo automaticamente, editor com arrastar, redimensionar, encaixar e redefinir, além de marca d'água, relógio, velocidade, tee congelada, rastros e escolha de fonte.",
    "Automatically saved HUD layout, editor with drag, resize, snap and reset, plus watermark, clock, speed, frozen tee, trails and font choice."
  ],
  [
    "Casca SAGUAS",
    "SAGUAS shell"
  ],
  [
    "Estrutura inicial do SAGUAS, temas personalizáveis, página de configurações com 7 categorias e busca rápida pelos recursos.",
    "Initial SAGUAS structure, customizable themes, settings page with 7 categories and quick feature search."
  ],
  [
    "Fundação",
    "Foundation"
  ],
  [
    "Base DDNet 20.3 preparada para receber as modificações do SAGUAS Client.",
    "DDNet 20.3 base prepared to receive the SAGUAS Client changes."
  ],
  [
    "Fora desta versão: chat de voz, mídia no chat, multimapas e minijogos.",
    "Not in this version: voice chat, chat media, multimapping and minigames."
  ],
  [
    "SAGUAS Client — DDNet 20.3 customizado",
    "SAGUAS Client — Custom DDNet 20.3"
  ],
  [
    "SAGUAS Client: cliente DDNet 20.3 com editor de HUD, temas, ferramentas de treino, novidades, galeria e download, customizado no Brasil. Sem alterar o jogo.",
    "SAGUAS Client: a DDNet 20.3 client with HUD editor, themes, training tools, news, gallery and download, customized in Brazil. Without changing the game."
  ],
  [
    "SAGUAS Client — Leve sua experiência DDNet mais longe.",
    "SAGUAS Client — Take your DDNet experience further."
  ],
  [
    "Cliente DDNet 20.3 customizado: editor de HUD, estúdio de temas, Laboratório Sg, previsão de chegada e mais. Grátis para Windows x64.",
    "Custom DDNet 20.3 client: HUD editor, Theme Studio, Sg Lab, finish prediction and more. Free for Windows x64."
  ],
  [
    "SAGUAS Client — início",
    "SAGUAS Client — home"
  ],
  [
    "Navegação principal",
    "Main navigation"
  ],
  [
    "Mudar para inglês",
    "Switch to English"
  ],
  [
    "Abrir menu",
    "Open menu"
  ],
  [
    "Fechar menu",
    "Close menu"
  ],
  [
    "Navegação em dispositivos móveis",
    "Mobile navigation"
  ],
  [
    "Informações rápidas",
    "Quick facts"
  ],
  [
    "Capturas da interface do SAGUAS Client",
    "SAGUAS Client interface screenshots"
  ],
  [
    "Menu principal da nova versão do SAGUAS Client com logo dourado, botões verdes PLAY, DEMOS, EDITOR, SERVIDOR e CONFIGURAÇÕES.",
    "Main menu of the new SAGUAS Client version with a gold logo and green PLAY, DEMOS, EDITOR, SERVER and SETTINGS buttons."
  ],
  [
    "Tela Saguas com opções de previsão de entrada",
    "Saguas screen with input prediction options"
  ],
  [
    "Menu principal da nova versão do SAGUAS Client com logo dourado e botões verdes PLAY, DEMOS, EDITOR, SERVIDOR e CONFIGURAÇÕES",
    "Main menu of the new SAGUAS Client version showing the gold logo and green PLAY, DEMOS, EDITOR, SERVER and SETTINGS buttons"
  ],
  [
    "Tee em partida no mapa Sunny Side Up",
    "Tee in a match on the Sunny Side Up map"
  ],
  [
    "Resumo do cliente",
    "Client overview"
  ],
  [
    "Filtrar recursos por categoria",
    "Filter features by category"
  ],
  [
    "Filtrar capturas",
    "Filter screenshots"
  ],
  [
    "Novo visual do SAGUAS Client: logo e letreiro dourados, botões verdes e céu estrelado sobre as montanhas.",
    "New SAGUAS Client look: gold logo and wordmark, green buttons and a starry sky over the mountains."
  ],
  [
    "Ampliar: Menu principal",
    "Zoom: Main menu"
  ],
  [
    "Partida num servidor de Gores, com o tempo do run e o player de música no canto.",
    "A match on a Gores server, with the run time and the music player in the corner."
  ],
  [
    "Ampliar: Jogabilidade",
    "Zoom: Gameplay"
  ],
  [
    "Tee em partida com o tempo do run e o player de música do cliente",
    "Tee in a match with the run time and the client music player"
  ],
  [
    "Jogabilidade no mapa CTF5 com o HUD e o placar da nova versão.",
    "Gameplay on the CTF5 map with the HUD and scoreboard of the new version."
  ],
  [
    "Ampliar: Jogabilidade em CTF5",
    "Zoom: Gameplay on CTF5"
  ],
  [
    "Partida no mapa CTF5 com HUD de tempo e placar",
    "Match on the CTF5 map with time HUD and scoreboard"
  ],
  [
    "Configurações · Aparência",
    "Settings · Appearance"
  ],
  [
    "Opções de HUD, chat, placa de nome, colisões de gancho, mensagens de informação e laser.",
    "HUD, chat, name plate, hook collisions, info messages and laser options."
  ],
  [
    "Ampliar: Configurações, Aparência",
    "Zoom: Settings, Appearance"
  ],
  [
    "Tela de configurações Aparência com opções de HUD, chat, placa de nome, colisões de gancho, mensagens e laser",
    "Appearance settings screen with HUD, chat, name plate, hook collision, message and laser options"
  ],
  [
    "Configurações · Gráficos",
    "Settings · Graphics"
  ],
  [
    "Resolução, taxa de atualização, renderizador e filtros de imagem.",
    "Resolution, refresh rate, renderer and image filters."
  ],
  [
    "Ampliar: Configurações, Gráficos",
    "Zoom: Settings, Graphics"
  ],
  [
    "Tela de configurações Gráficos com lista de resoluções e renderizador",
    "Graphics settings screen with a resolution list and renderer"
  ],
  [
    "Configurações · Tee",
    "Settings · Tee"
  ],
  [
    "Escolha de skin, cores personalizadas e banco de skins do cliente.",
    "Skin selection, custom colors and the client's skin bank."
  ],
  [
    "Ampliar: Configurações, Tee",
    "Zoom: Settings, Tee"
  ],
  [
    "Tela de configurações Tee com seleção de skins e cores personalizadas",
    "Tee settings screen with skin selection and custom colors"
  ],
  [
    "Configurações · Recursos do jogo",
    "Settings · Game assets"
  ],
  [
    "Gerenciador de assets: entidades, jogo, emoticons, partículas, HUD, extras e loja.",
    "Asset manager: entities, game, emoticons, particles, HUD, extras and shop."
  ],
  [
    "Ampliar: Configurações, Recursos do jogo",
    "Zoom: Settings, Game assets"
  ],
  [
    "Tela de configurações Recursos do jogo com pré-visualização de recursos do cliente",
    "Game assets settings screen with a preview of client resources"
  ],
  [
    "Previsão de input com os modos Desligado, Input Saguas, SG1, SG2 e SG3.",
    "Input prediction with the Off, Input Saguas, SG1, SG2 and SG3 modes."
  ],
  [
    "Ampliar: Saguas, Entrada",
    "Zoom: Saguas, Input"
  ],
  [
    "Aba Entrada do Saguas com modos de previsão de entrada",
    "Saguas Input tab with input prediction modes"
  ],
  [
    "Saguas · Selo",
    "Saguas · Badge"
  ],
  [
    "Selo exibido para jogadores que usam o client, visível no placar.",
    "Badge shown for players using the client, visible on the scoreboard."
  ],
  [
    "Ampliar: Saguas, Selo",
    "Zoom: Saguas, Badge"
  ],
  [
    "Aba Selo do Saguas com a opção Selo do cliente sempre ativo",
    "Saguas Badge tab with the always-on client badge option"
  ],
  [
    "Conexão com canal da Twitch, notificações e volume.",
    "Twitch channel connection, notifications and volume."
  ],
  [
    "Ampliar: Saguas, Twitch",
    "Zoom: Saguas, Twitch"
  ],
  [
    "Aba Twitch do Saguas com conexão ao canal e opções de notificação",
    "Saguas Twitch tab with channel connection and notification options"
  ],
  [
    "Consulta de estatísticas do jogador em kog.tw.",
    "Player stats lookup on kog.tw."
  ],
  [
    "Ampliar: Saguas, KoG",
    "Zoom: Saguas, KoG"
  ],
  [
    "Aba KoG do Saguas com campo de jogador e botão Pesquisar",
    "Saguas KoG tab with a player field and Search button"
  ],
  [
    "Saguas · Tela",
    "Saguas · Screen"
  ],
  [
    "Proporção de tela personalizada com escala horizontal e proporções 5:4, 4:3, 16:10, 16:9 e 21:9.",
    "Custom screen ratio with horizontal scale and the 5:4, 4:3, 16:10, 16:9 and 21:9 ratios."
  ],
  [
    "Ampliar: Saguas, Tela",
    "Zoom: Saguas, Screen"
  ],
  [
    "Aba Tela do Saguas com proporção de tela e escala horizontal",
    "Saguas Screen tab with screen ratio and horizontal scale"
  ],
  [
    "Como instalar",
    "How to install"
  ],
  [
    "Copiar SHA-256",
    "Copy SHA-256"
  ],
  [
    "Navegação do rodapé",
    "Footer navigation"
  ],
  [
    "Recursos em destaque",
    "Featured features"
  ],
  [
    "Visualizador de capturas",
    "Screenshot viewer"
  ],
  [
    "Fechar visualizador",
    "Close viewer"
  ],
  [
    "Fechar histórico",
    "Close changelog"
  ],
  [
    "Suporte",
    "Support"
  ],
  [
    "Canais oficiais do SAGUAS Client. Os links abrem em uma nova aba.",
    "Official SAGUAS Client channels. Links open in a new tab."
  ],
  [
    "Vídeo do SAGUAS Client",
    "SAGUAS Client video"
  ],
  [
    "SHA-256 copiado.",
    "SHA-256 copied."
  ],
  [
    "SHA-256 copiado",
    "SHA-256 copied"
  ],
  [
    "Não foi possível copiar. Selecione o hash manualmente.",
    "Could not copy. Select the hash manually."
  ],
  [
    "Novidades",
    "What's New"
  ],
  [
    "O que chega ao",
    "What's new in"
  ],
  [
    "Atualizações confirmadas e publicadas. Cada novidade passa por revisão antes de aparecer aqui.",
    "Confirmed, published updates. Every item is reviewed before it appears here."
  ],
  [
    "Funcionalidades",
    "Features"
  ],
  [
    "Melhorias",
    "Improvements"
  ],
  [
    "Correções",
    "Fixes"
  ],
  [
    "Filtrar novidades",
    "Filter news"
  ],
  [
    "Carregando novidades…",
    "Loading news…"
  ],
  [
    "Nenhuma novidade publicada ainda.",
    "No news published yet."
  ],
  [
    "Quando uma atualização for aprovada, ela aparece aqui.",
    "When an update is approved, it will appear here."
  ],
  [
    "Tentar novamente",
    "Try again"
  ],
  [
    "Ative o JavaScript para ver as novidades.",
    "Enable JavaScript to see the news."
  ]
];
  const DICT = new Map(STRINGS);
  const STORAGE_KEY = 'saguas-lang';
  const ATTRS = ['alt', 'aria-label', 'title', 'placeholder', 'content', 'data-title', 'data-desc'];
  const SKIP = 'script, style, noscript, [data-i18n-skip]';
  const RULES = [
    [/^(\d+) recursos? exibidos?\.$/, (m) => `${m[1]} ${m[1] === '1' ? 'feature' : 'features'} shown.`],
    [/^(\d+) capturas? exibidas?\.$/, (m) => `${m[1]} ${m[1] === '1' ? 'screenshot' : 'screenshots'} shown.`],
    [/^(\d+) vídeos?$/, (m) => `${m[1]} ${m[1] === '1' ? 'video' : 'videos'}`],
    [/^Etapa (\d+)$/, (m) => `Stage ${m[1]}`]
  ];

  const textOrigin = new WeakMap();
  const attrOrigin = new WeakMap();
  let lang = 'pt';
  let applying = false;
  let observer = null;

  const translate = (raw) => {
    const text = raw.trim();
    if (!text) return raw;
    let out = DICT.get(text);
    if (out === undefined) {
      for (const [pattern, render] of RULES) {
        const match = text.match(pattern);
        if (match) { out = render(match); break; }
      }
    }
    if (out === undefined || out === text) return raw;
    const start = raw.indexOf(text);
    return raw.slice(0, start) + out + raw.slice(start + text.length);
  };

  const acceptText = (node) => {
    if (!node.nodeValue || !node.nodeValue.trim()) return false;
    const parent = node.parentElement;
    return !(parent && parent.closest(SKIP));
  };

  const applyText = (node) => {
    if (!acceptText(node)) return;
    const next = translate(node.nodeValue);
    if (next === node.nodeValue) return;
    if (!textOrigin.has(node)) textOrigin.set(node, node.nodeValue);
    node.nodeValue = next;
  };

  const restoreText = (node) => {
    if (!textOrigin.has(node)) return;
    const original = textOrigin.get(node);
    if (node.nodeValue !== original) node.nodeValue = original;
  };

  const applyAttr = (el, name) => {
    const raw = el.getAttribute(name);
    if (!raw) return;
    const next = translate(raw);
    if (next === raw) return;
    let store = attrOrigin.get(el);
    if (!store) { store = {}; attrOrigin.set(el, store); }
    if (!(name in store)) store[name] = raw;
    el.setAttribute(name, next);
  };

  const restoreAttr = (el, name) => {
    const store = attrOrigin.get(el);
    if (!store || !(name in store)) return;
    if (el.getAttribute(name) !== store[name]) el.setAttribute(name, store[name]);
  };

  const attrSelector = ATTRS.map((name) => `[${name}]`).join(',');

  const walk = (root, textFn, attrFn) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return acceptText(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while (walker.nextNode()) textFn(walker.currentNode);
    root.querySelectorAll(attrSelector).forEach((el) => {
      if (el.closest(SKIP)) return;
      for (const name of ATTRS) attrFn(el, name);
    });
  };

  const applyEn = () => {
    if (applying) return;
    applying = true;
    walk(document.documentElement, applyText, applyAttr);
    applying = false;
  };

  const restorePt = () => {
    if (applying) return;
    applying = true;
    walk(document.documentElement, restoreText, restoreAttr);
    applying = false;
  };

  const updateButton = () => {
    const button = document.getElementById('lang-toggle');
    const label = document.getElementById('lang-toggle-label');
    if (!button || !label) return;
    const toEnglish = lang !== 'en';
    label.textContent = toEnglish ? 'EN' : 'PT';
    const text = toEnglish ? 'Mudar para inglês' : 'Switch to Portuguese';
    button.setAttribute('aria-label', text);
    button.setAttribute('title', text);
  };

  const setLang = (next, persist = true) => {
    lang = next === 'en' ? 'en' : 'pt';
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    if (lang === 'en') applyEn();
    else restorePt();
    updateButton();
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (error) { /* storage blocked */ }
    }
    document.dispatchEvent(new CustomEvent('saguas:langchange', { detail: { lang } }));
  };

  const startObserver = () => {
    if (observer) return;
    observer = new MutationObserver((records) => {
      if (lang !== 'en' || applying) return;
      applying = true;
      for (const record of records) {
        if (record.type === 'characterData') {
          applyText(record.target);
        } else if (record.type === 'attributes' && record.attributeName) {
          applyAttr(record.target, record.attributeName);
        } else if (record.type === 'childList') {
          record.addedNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE) applyText(node);
            else if (node.nodeType === Node.ELEMENT_NODE) walk(node, applyText, applyAttr);
          });
        }
      }
      applying = false;
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  };

  const init = () => {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (error) { /* storage blocked */ }
    if (saved === 'en') setLang('en', false);
    else updateButton();
    startObserver();
    const button = document.getElementById('lang-toggle');
    if (button) {
      button.addEventListener('click', () => setLang(lang === 'en' ? 'pt' : 'en'));
    }
  };

  window.SG_I18N = {
    get lang() { return lang; },
    setLang,
    t: (text) => (lang === 'en' ? translate(text) : text)
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
