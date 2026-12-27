# Basis Pulse — painel demonstrativo SAP Basis

Painel web estático e interativo para portfólio, com inventário fictício, indicadores, tendência de disponibilidade, alertas demonstrativos e filtros. Foi desenvolvido com assistência de IA.

> **Aviso:** todos os nomes, números, versões, eventos e tendências do painel são dados simulados. Este projeto não se conecta ao SAP, não consulta sistemas reais e não coleta telemetria. Não é uma ferramenta de operação, monitoramento ou diagnóstico. O desenvolvimento deste exemplo não comprova experiência prática profissional com Python nem com os dados aqui mostrados.

## Executar localmente

Requer Node.js 18+ para testes. Para visualizar, use qualquer servidor HTTP estático a partir da pasta do projeto, por exemplo:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000`. Abrir o `index.html` diretamente via `file://` pode ser bloqueado pelo navegador porque os módulos JavaScript usam imports ES.

## Usar e testar

- Filtre os sistemas por ambiente ou texto; limpe os filtros pelo botão.
- Alterne a série ilustrativa entre 24 horas e 7 dias; clique nos sistemas ou alertas para detalhes fictícios.
- Alterne tema claro/escuro. O tema fica salvo no armazenamento local deste navegador.
- Execute testes sem dependências externas: `npm test` (ou `node --test`). Os testes cobrem dados, filtros, métricas, séries e consistência dos alertas.

## Limitações e segurança

- Os dados fixos em `src/data.js` são fixtures de demonstração e incluem timestamps/eventos exemplificativos; não são indicadores atuais nem metas recomendadas.
- Não há autenticação, backend, persistência de servidor, integração SAP, validação operacional nem atualização automática. Não use para tomar decisões operacionais.
- O app não requer credenciais nem envia dados para serviços SAP. A folha de estilos pode carregar fontes do Google Fonts quando há internet; caso contrário, usa fonte de sistema.
- Mantenha dados fictícios ao modificar ou publicar este exemplo; nunca inclua credenciais, dados pessoais ou informações de ambientes reais.

## Tecnologias

HTML, CSS e JavaScript ES Modules sem dependências de runtime. Node.js built-in test runner nos testes.
