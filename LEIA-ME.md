# Site arnohoberg.com.br

## O que publicar

Envie para a hospedagem tudo desta pasta, **exceto** `FOTOS SITE/` (originais) e este `LEIA-ME.md`:

```
index.html          página única
privacidade.html    Política de Privacidade (LGPD)
css/style.css
js/main.js
fotos/              imagens compactadas
favicon.svg
robots.txt
sitemap.xml
.htaccess           arquivo oculto: ative "mostrar arquivos ocultos" para vê-lo
```

## Colocar no ar (hospedagem simples + DNS)

1. **Contrate uma hospedagem de site** com Apache e SSL grátis (por exemplo Hostinger, HostGator ou Locaweb; o plano mais simples basta).
2. No painel da hospedagem, **adicione o domínio** `arnohoberg.com.br`. O painel mostra os **nameservers** (ex.: `ns1.dns-parking.com`) ou um **IP**.
3. No **Registro.br** (onde o domínio está registrado), entre em *Domínios > arnohoberg.com.br > DNS*:
   - opção simples: **Alterar servidores DNS** e colar os nameservers da hospedagem; ou
   - mantendo o DNS do Registro.br: crie um registro **A** em `arnohoberg.com.br` com o IP da hospedagem e um **CNAME** `www` apontando para `arnohoberg.com.br`.
4. Aguarde a propagação (de minutos a algumas horas).
5. No painel, abra o **Gerenciador de Arquivos** (ou use FTP) e envie os arquivos para `public_html/`.
6. Ative o **SSL (Let's Encrypt)** no painel. O `.htaccess` já redireciona `http://` e `www.` para `https://arnohoberg.com.br`.
7. Abra o site, teste os botões de WhatsApp e o formulário pelo celular.
8. No **Google Search Console**, adicione o domínio e envie `sitemap.xml`.
9. Rode o **PageSpeed Insights** (pagespeed.web.dev) e confira a nota.

A landing page do Tukã Home Club pode ficar na mesma hospedagem, na pasta `public_html/tukahomeclub/`. O `robots.txt` daqui já aponta os dois sitemaps.

## Fotos dos empreendimentos

As 6 fotos já estão no site (`fotos/`, em 800 x 600, JPG e WebP). Os originais ficam em `FOTOS EMPREENDIMENTOS/`.
Para trocar uma foto, salve a nova versão em `fotos/` com o mesmo nome (formato 4:3, cerca de 800 px de largura) nos dois formatos, `.jpg` e `.webp`. Para compactar: squoosh.app (gratuito, no navegador), qualidade 75 a 80.

## O que você precisa preencher ou conferir

- [x] **Instagram**: https://www.instagram.com/arnohoberg/ (rodapé e dados estruturados).
- [ ] **Foto do corretor**: já está em uso (`fotos/arno-hoberg-consultor-imobiliario.jpg`, recortada da "FOTO SITE"). As outras duas fotos também foram compactadas (`arno-hoberg-retrato-pb` e `arno-hoberg-retrato-escuro`) caso você prefira trocar.
- [ ] **Status de cada empreendimento**: todos estão como "Em antecipação". Ajuste o texto de cada `card-status` se algum estiver em outra fase (ex.: "Lançamento", "Em obras").
- [ ] **Linhas de destaque dos cards**: Signature, Vista Campeche e Collection já têm os seus textos. Flow, Lagoon Smart Club e Smartlofts João Paulo ainda usam textos sobre a localização; troque por diferenciais reais quando tiver.
- [ ] **Ordem dos empreendimentos no carrossel**: segue a ordem dos itens `<li>` dentro de `<ul class="trilho">`. Para mudar, recorte e cole o bloco `<li> ... </li>` inteiro.
- [ ] **Uso do nome AMS**: confirme com a AMS que pode citar a parceria e os números (25+ anos, 34 empreendimentos).

## Depois de alterar CSS ou JS

Troque `?v=1` por `?v=2` nas linhas que carregam `css/style.css` e `js/main.js` (em `index.html` e `privacidade.html`), para os navegadores baixarem a versão nova.
