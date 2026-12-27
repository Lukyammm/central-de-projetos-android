# Central de Projetos para Android

A Central de Projetos no celular, para instalar pelo Chrome. O código fica em outro repositório.

Ela acompanha a Central de Projetos do Windows. Com o computador desligado, você conclui tarefas, responde às decisões, guarda notas e prepara perguntas. A troca com o computador é por um arquivo que você salva e confere dos dois lados.

Não tem conta e não envia seus dados para a internet: eles ficam só no aparelho.

## Instalar

1. No Chrome do celular, abra [lukyammm.github.io/central-de-projetos-android](https://lukyammm.github.io/central-de-projetos-android/).
2. Toque em **Instalar**. Se a pergunta não aparecer, abra o menu de três pontos e use **Adicionar à tela inicial**.

Depois da primeira abertura, funciona sem internet. A versão nova chega sozinha e entra na abertura seguinte.

Os dados ficam dentro do Chrome, e limpar os dados dele apaga a Central. Em **Trocar com o PC**, use **Salvar cópia do celular** de tempos em tempos.

## Aplicativo antigo, em APK

As [versões antigas](https://github.com/Lukyammm/central-de-projetos-android/releases) continuam aqui, até a 6.1.4, e não recebem mais atualização. Para passar os dados, abra na Central nova, em **Trocar com o PC**, o arquivo que o aplicativo antigo leva ao PC. Só desinstale o antigo depois de conferir, porque isso apaga os dados dele.

## Conferir a origem do APK

Todos os APKs publicados aqui, até a 6.1.4, têm a mesma assinatura. A impressão digital SHA-256 do certificado é:

```text
c98a3ad65f9b57199627d61e6eb4b5fd6c34d1e152f0d16310a40cb5c38467f3
```

Para conferir, use o `apksigner`, do Android SDK:

```bash
apksigner verify --print-certs Central-de-Projetos.apk
```

No resultado, procure a linha `certificate SHA-256 digest`. O código dela tem de ser igual ao de cima, do começo ao fim. Se for diferente, não instale: o arquivo não saiu daqui.

O Android também recusa uma atualização com assinatura diferente da que já está instalada.
