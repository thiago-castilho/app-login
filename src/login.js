/**
 * 
 * Preciso de uma função capaz de receber duas entradas: Login e Senha. 
 * Ela deverá navegar em um lista pre-existente, com 3 usuários e então 
 * retornar o texto “Logado com sucesso.”, caso exista um usuário com 
 * login e senha iguais aos informados. Caso não exista um usuário com 
 * login e senha informados, uma mensagem dizendo “Usuário não encontrado.” 
 * deverá ser exibida.
 */
export const usuarios = [
  {
    login: 'thiago.castilho',
    senha: '1234'
  },
  {
    login: 'carolina.sass',
    senha: '4321'
  },
  {
    login: 'julio.lima',
    senha: '1423'
  }
];

export function realizaLogin(login, senha) {
  let usuarioEncontrado = false;

  usuarios.forEach((usuario, index) => {
    if (usuario.login == login && usuario.senha == senha) {
      usuarioEncontrado = true;
    }
  });

  if (usuarioEncontrado) {
    return "Logado com sucesso.";
  }
  return "Usuário não encontrado."
}

console.log(realizaLogin('thiago.castilho', '1234'));