# Links | Grupo Mota

Link na bio do Grupo Mota, em Next.js, pensado primeiro para o celular e publicado na Vercel.
Mesma estrutura da bio do Prof. Everton Mota (bio-everton).

## Editar o conteúdo

Tudo fica em [`src/data/links.ts`](src/data/links.ts):

- `jobs`: a capa "Trabalhe conosco".
- `banners`: os cards (Colégio CPPEM, CPPEM Concursos, Unicive Caruaru, LinkedIn). A ordem da lista é a ordem na página.
- `companies`: a faixa "Empresas Grupo Mota".
- `footerSocials`: os ícones de Instagram e LinkedIn do grupo no rodapé.
- `campaignParams`: as UTMs dos links para os sites do grupo.

A capa do Trabalhe conosco fica em `public/capas/`. Os cards e a faixa de empresas usam as marcas de `public/empresas/`.
A logo completa (`public/grupo-mota-logo.svg`) é vetorial: não perde qualidade em nenhum tamanho.

A página tem uma única versão de cores (sem modo claro/escuro).

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Publicar

Importe o repositório na Vercel; ela reconhece o Next.js sozinha, sem configuração.
Para ver visitas e cliques (`link_click`), ative o **Analytics** no painel do projeto na Vercel.
