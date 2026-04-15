import {
    renderTabela, salvarUsuario,
    editarUsuario, excluirUsuario
} from './controller/UsuarioController.mjs';
import {
    verEnderecos, salvarEndereco, excluirEndereco
} from './controller/EnderecoController.mjs';
// Expõe funções globalmente (necessário pois HTML usa onclick="...")
Object.assign(window, {
    renderTabela,
    salvarUsuario,
    editarUsuario,
    excluirUsuario,
    verEnderecos,
    salvarEndereco,
    excluirEndereco
});
// Inicializa a tabela ao carregar
document.addEventListener('DOMContentLoaded', renderTabela);