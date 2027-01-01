# Mural dos erros da casa

Mural da família para registrar erros domésticos com fotos, comentários e indicação de quem errou (ou "não sei quem foi").

Página estática, sem etapa de build. Usa o mesmo Firebase Realtime Database da lista de compras, no caminho `mural-dos-erros`.

## Publicar na Vercel

1. Em vercel.com, **Add New > Project** e importe este repositório.
2. Framework: **Other**. Não há comando de build nem variáveis de ambiente.
3. Abra o endereço gerado e crie a senha da casa **antes** de enviar o link a alguém: o primeiro acesso define a senha.

## Senha da casa

- Registros, nomes, comentários e fotos são cifrados no aparelho (AES-256) antes de ir ao banco. Sem a senha, não dá para ler.
- A senha não fica no código nem no banco, e **não pode ser recuperada**. Anote.
- Ela não impede que alguém com conhecimento técnico apague dados, se as regras do Firebase permitirem gravação sem login.
- Para recomeçar do zero, apague `mural-dos-erros` no console do Firebase.

## Regras do Firebase

Se aparecer "Banco bloqueado", inclua este trecho nas regras do Realtime Database, dentro de `"rules"`, sem remover o que já existe:

```json
"mural-dos-erros": { ".read": true, ".write": true }
```
