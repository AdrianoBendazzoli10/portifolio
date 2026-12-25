# Portfólio — Adriano Bendazzoli

Portfólio pessoal criado em React, TypeScript e Vite, a partir do design do Adriano no Figma. Temas claro/escuro, navegação responsiva, carrossel de projetos e trajetória interativa.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite (normalmente http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

Para publicar na Vercel, importe este repositório, selecione o preset Vite, use o comando `npm run build` e a pasta de saída `dist`.

## Personalização

- `src/data.ts`: projetos, tecnologias, trajetória, foto e redes sociais.
- `src/main.tsx`: componentes e interações.
- `src/styles.css`: temas, layout e responsividade.

A foto utiliza o avatar público do GitHub. Substitua por uma foto própria em `public/` e altere a constante `avatar` se preferir. Os marcos de trajetória são uma sugestão inicial para revisão; as artes dos cards são ilustrativas, exceto a imagem da barbearia usada do próprio repositório.

Os ícones de tecnologia são arquivos locais baseados em Simple Icons (CC0). O card da barbearia referencia a imagem pública do próprio repositório e possui fundo de segurança quando ela não carregar.

## Vídeos e detalhes dos projetos

Os cards abrem uma janela de detalhes dentro da própria página. Para adicionar os vídeos, grave a demonstração de cada sistema e salve o MP4 na pasta `src/videos/`:

| Projeto | Nome do arquivo |
| --- | --- |
| Vapt Sofá Clean | `vapt-sofa-clean.mp4` |
| Barbearia Alto Padrão | `barbearia_alto_padrao.mp4` |
| API de Livros | `api-livros.mp4` |
| VALID | `valid-front.mp4` |

Arquivos WebM com o mesmo nome também são aceitos. O player usa a gravação automaticamente após o próximo build; sem arquivo, mostra uma mensagem de demonstração em breve. Para vídeos grandes, use um URL direto para MP4/WebM hospedado em CDN e configure `videoUrl` em `src/projectDetails.ts`. Não use URLs de páginas do YouTube como se fossem arquivos MP4.

As descrições, funcionalidades e tecnologias de cada projeto também são editáveis em `src/projectDetails.ts`.
