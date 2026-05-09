import { realizarLogin, usuarios } from '../src/login.js';
import assert from 'node:assert';

describe('Testes do Módulo de Login', () => {
  describe('Testes da Função realizarLogin', () => {
    it('Deve realizar login com sucesso ao utilizar credenciais validas', () => {
      const mensagem = realizarLogin(usuarios[1].login, usuarios[1].senha);
      const mensagemEsperada = "Logado com sucesso.";

      assert.equal(mensagem, mensagemEsperada);
    });

    it('Sistema não deve permitir login com credenciais inválidas', () => {
      const mensagem = realizarLogin("usuario.invalido", "senhaInvalida");
      const mensagemEsperada = "Usuário não encontrado.";

      assert.equal(mensagem, mensagemEsperada);
    });
  });
});