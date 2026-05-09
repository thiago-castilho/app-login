# Exercício

Preciso de uma função capaz de receber duas entradas: Login e Senha. Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.”, caso exista um usuário com login e senha iguais aos informados. Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.

### Anotações

- O `return` dentro do `forEach` não retorna da função principal. Ele retorna apenas da callback do próprio `forEach`.
- Por isso, mesmo encontrando o usuário correto, a função continuava executando até chegar no `return "Usuário não encontrado"`.
- O `forEach` também não permite usar `break` ou parar a execução antes do final.
- Quando precisar parar o loop, retornar valores ou ter mais controle do fluxo, faz mais sentido usar `for`, `for...of`, `find` ou `some`.
- O `forEach` funciona melhor quando a intenção é apenas percorrer todos os itens e executar alguma ação.
