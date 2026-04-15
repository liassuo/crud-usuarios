import { Endereco } from '../model/Endereco.mjs';
const KEY = 'usuarios';
export class EnderecoService {
    #getUsuarios() {
        return JSON.parse(localStorage.getItem(KEY) ?? '[]');
    }
    listarPorUsuario(usuarioId) {
        const usuario = this.#getUsuarios().find(u => u.id === usuarioId);
        return usuario?.enderecos ?? [];
    }
    salvar(usuarioId, dados) {
        const erros = Endereco.validar(dados);
        if (erros.length) throw new Error(erros.join(' | '));
        const lista = this.#getUsuarios();
        const idx = lista.findIndex(u => u.id === usuarioId);
        if (idx === -1) throw new Error('Usuário não encontrado');
        const endereco = new Endereco({ ...dados, usuarioId });
        lista[idx].enderecos = [... (lista[idx].enderecos ?? []), endereco];
        localStorage.setItem(KEY, JSON.stringify(lista));
        return endereco;
    }
    excluir(usuarioId, enderecoId) {
        const lista = this.#getUsuarios();
        const idx = lista.findIndex(u => u.id === usuarioId);
        if (idx === -1) return;
        lista[idx].enderecos = lista[idx].enderecos.filter(e => e.id !==
            enderecoId);
        localStorage.setItem(KEY, JSON.stringify(lista));
    }
}
