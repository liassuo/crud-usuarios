import { EnderecoService } from '../service/EnderecoService.mjs';
const svc = new EnderecoService();
let usuarioAtivo = null;
export function verEnderecos(usuarioId) {
    usuarioAtivo = usuarioId;
    document.getElementById('secao-enderecos').classList.remove('d-none');
    document.getElementById('form-endereco').dataset.usuarioId = usuarioId;
    renderEnderecos();
}
export function renderEnderecos() {
    const lista = svc.listarPorUsuario(usuarioAtivo);
    const tbody = document.getElementById('tbl-enderecos');
    tbody.innerHTML = lista.length === 0
        ? `<tr><td colspan="6" class="text-center text-muted">Nenhum endereço.
</td></tr>`
        : lista.map(e => `
<tr>
<td>${e.cep}</td>
<td>${e.logradouro}, ${e.numero}</td>
<td>${e.bairro}</td>
<td>${e.cidade}</td>
<td>${e.uf}</td>
<td>
<button class="btn btn-sm btn-outline-danger"
onclick="excluirEndereco('${e.id}')">Excluir</button>
</td>
</tr>`
        ).join('');
}
export function salvarEndereco(form) {
    const dados = Object.fromEntries(new FormData(form));
    try {
        svc.salvar(usuarioAtivo, dados);
        form.reset();
        renderEnderecos();
    } catch (e) {
        alert(e.message);
    }
}
export function excluirEndereco(enderecoId) {
    if (!confirm('Confirma a exclusão?')) return;
    svc.excluir(usuarioAtivo, enderecoId);
    renderEnderecos();
}