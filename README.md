# Central de Projetos para Android

Este repositório guarda apenas os arquivos de instalação (APK) do aplicativo Central de Projetos para Android. O código fica em outro repositório.

O aplicativo acompanha a Central de Projetos do Windows. Com o computador desligado, você conclui tarefas, guarda notas e prepara perguntas. A versão 6.2 do aplicativo Android tem tela nova e também recebe as perguntas que os projetos deixaram para você decidir. A troca com o computador é por um arquivo que você envia e confere dos dois lados.

Ele funciona sem internet e sem conta, no Android 8 ou superior. Não pede permissão de rede, de contatos ou de arquivos do aparelho.

## Instalar e atualizar pelo Obtainium

1. Instale o [Obtainium](https://github.com/ImranR98/Obtainium/releases/latest).
2. No Obtainium, toque em **Adicionar aplicativo** e cole o endereço deste repositório: `https://github.com/Lukyammm/central-de-projetos-android`
3. Toque em **Adicionar** e depois em **Instalar**.

Quando uma versão nova for publicada em [Releases](https://github.com/Lukyammm/central-de-projetos-android/releases), o Obtainium avisa. A instalação pede uma confirmação no aparelho. Os dados do aplicativo continuam depois de atualizar. Desinstalar apaga os dados.

Sem o Obtainium, baixe `Central-de-Projetos.apk` na [versão mais recente](https://github.com/Lukyammm/central-de-projetos-android/releases/latest) e abra o arquivo no celular. O Android pede para autorizar a instalação por esse caminho.

## Conferir a origem do APK

Todos os APKs publicados aqui têm a mesma assinatura. A impressão digital SHA-256 do certificado é:

```text
c98a3ad65f9b57199627d61e6eb4b5fd6c34d1e152f0d16310a40cb5c38467f3
```

Para conferir, use o `apksigner`, do Android SDK:

```bash
apksigner verify --print-certs Central-de-Projetos.apk
```

No resultado, procure a linha `certificate SHA-256 digest`. O código dela tem de ser igual ao de cima, do começo ao fim. Se for diferente, não instale: o arquivo não saiu daqui.

O Android também recusa uma atualização com assinatura diferente da que já está instalada.
