import { realizaLogin, usuarios } from '../src/login.js';
import assert from 'node:assert';

describe('', () => {
  it('Deve realizar login com sucesso ao utilizar credenciais validas', () => {
    const mensagem = realizaLogin(usuarios[1].login, usuarios[1].senha);
    const mensagemEsperada = "Logado com sucesso.";

    assert.equal(mensagem, mensagemEsperada);
  });

  it('Sistema não deve permitir login com credenciais inválidas', () => {
    const mensagem = realizaLogin("usuario.invalido", "senhaInvalida");
    const mensagemEsperada = "Usuário não encontrado.";

    assert.equal(mensagem, mensagemEsperada);
  });
});