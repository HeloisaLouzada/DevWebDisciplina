<script setup lang="ts">
import { onMounted, ref } from 'vue';

import { useClienteStore } from '@/controller/store/ClienteStore';
import { useCidadeStore } from '@/controller/store/CidadeStore';
import { usePedidoStore } from '@/controller/store/PedidoStore';

import { Cliente } from '@/model/Cliente';
import { Cidade } from '@/model/Cidade';
import type { Pedido } from '@/model/Pedido';

onMounted(async() => {
    await getPosts();
    await getCidades();
    await getPedidos();

});

const clientes = ref();
async function getPosts() {
    await useClienteStore.fetch('');
    clientes.value = useClienteStore.items;
}

const cidades = ref<Cidade[]>([]);
async function getCidades() {
    await useCidadeStore.fetch('');
    cidades.value = useCidadeStore.items;
    console.log("Cidades carregadas:", cidades.value);
}

//const cidadesLocalizacao = ref();


const pedidos = ref();
async function getPedidos() {
    await usePedidoStore.fetch('');
    pedidos.value = usePedidoStore.items;
    console.log("Pedidos carregados:", pedidos.value);
}

const header = ref([
    { title: 'NOME', key: 'Nome' },
    { title: 'TELEFONE', key: 'Telefone' },
    { title: 'IDENTIDADE', key: 'Identification' },
    { title: 'CIDADE', key: 'ClienteCidadeId' },
    { title: 'AÇÕES', key: 'actions' }
]);

const headerPedidos = ref([
    { title: 'DATA', key: 'Data' },
    { title: 'VALOR', key: 'Valor' },
]);

const showModal = ref(false);
const showPedidosModal = ref(false);
const isEditing = ref(false);

const newCliente = ref<Cliente>({
    Id: '',
    Nome: '',
    Telefone: '',
    Identification: '',
    ClienteCidadeId: '',
    CidadeId: '',
});

const pedidosCliente = ref<Pedido[]>([]);
//const cidadesLocalizacao = ref();

async function createCliente() {
    try {
        // Copia o Id da cidade selecionada para ClienteCidadeId
        newCliente.value.ClienteCidadeId = newCliente.value.CidadeId;

        console.log("Criando novo cliente:", newCliente.value);
        await useClienteStore.save(newCliente.value);
        showModal.value = false;
        getPosts();
    } catch (error) {
        console.error(error);
    }
}

async function salvarCliente() {
    if (isEditing.value) await submitEditCliente();
    else await createCliente();
}

function editCliente(item: Cliente) {
    const cliente = item;
    newCliente.value = { ...cliente };
    isEditing.value = true;
    showModal.value = true;
}

async function submitEditCliente() {
    try {
        await useClienteStore.updateItem(newCliente.value.Id, newCliente.value)
        showModal.value = false;
        getPosts();
    } catch (error) {
        console.error(error);
    }
}

async function deleteCliente(item: unknown) {
    try {
        await useClienteStore.deleteItem(item.Id);
        getPosts();
    } catch (error) {
        console.error(error);
    }
}

async function pedidoClientes(item: Cliente) {
    console.log("Buscando pedidos do cliente:", item.Id);

    // Buscar todos os pedidos do backend
    await usePedidoStore.fetch();

    // Filtrar pedidos pelo ID do cliente
    pedidos.value = usePedidoStore.items.filter(pedido => pedido.PedidoClienteId === item.Id);

    console.log(`Pedidos do cliente ${item.Id}:`, pedidos.value);

    pedidosCliente.value = pedidos.value;

    showPedidosModal.value = true;
}

/*async function getCidadeLocalizacao(item: Cliente) {
    await useCidadeStore.fetch('');
    cidadesLocalizacao.value = useCidadeStore.items;

    cidadesLocalizacao.value = useCidadeStore.items.filter(cidadesLocalizacao => cidadesLocalizacao.Id === item.ClienteCidadeId);

    console.log("Cidades carregados:", cidadesLocalizacao.value);
    const nomeCidade = cidadesLocalizacao.value[0].Nome;

    return nomeCidade;
}*/

</script>

<template>
        <v-row>
            <v-col cols="2" class="d-flex justify-start">
                <v-btn @click="() => { showModal = true; isEditing = false; newCliente = { Id: '', Nome: '', Telefone: '', Identification: '', ClienteCidadeId: '', CidadeId: ''} }"
                    class="custom-width-2"
                    color="primary"
                    variant="flat"
                >
                    Cadastrar Cliente
                </v-btn>
            </v-col>
        </v-row>
        <v-data-table :headers="header" :items="clientes">
          <!-- <template #item.cidadesLocalizacao="{ item }">
            {{ getCidadeLocalizacao(item) }}
        </template> -->
            <template #item.actions="{ item }">
                    <v-btn @click="editCliente(item)" color="primary" icon>
                      <mdicon name="pencil"></mdicon>
                    </v-btn>
                    <v-btn @click="deleteCliente(item)" color="red" icon>
                      <mdicon name="delete"></mdicon>
                    </v-btn>
                    <v-btn @click="pedidoClientes(item)" color="yellow" icon>
                      <mdicon name="arrow-top-right-bold-box-outline"></mdicon>
                    </v-btn>
                </template>
            <template v-slot:no-data>
                <v-label>Sem dados!</v-label>
            </template>
        </v-data-table>

    <!-- Modal de Cadastro/Edição -->
    <v-dialog v-model="showModal" max-width="500">
        <v-card>
            <v-card-title>
                {{ isEditing ? 'Editar Resolução' : 'Cadastrar Resolução' }}
            </v-card-title>
            <v-card-text>
                <v-form>
                    <v-text-field
                        label="Nome"
                        v-model="newCliente.Nome"
                        required
                    ></v-text-field>
                    <v-text-field
                        label="Telefone"
                        v-model="newCliente.Telefone"
                        required
                    ></v-text-field>
                    <v-text-field
                        label="Identidade"
                        v-model="newCliente.Identification"
                        required
                    ></v-text-field>
                    <v-select
                        label="Cidade"
                        :items="cidades"
                        item-value="Id"
                        item-title="Nome"
                        v-model="newCliente.CidadeId"
                    >
                    </v-select>
                </v-form>
            </v-card-text>
            <v-card-actions>
                <v-btn @click="showModal = false" >Cancelar</v-btn>
                <v-btn @click="salvarCliente" color="primary" >Salvar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

    <!-- Modal de Pedidos do Cliente -->
    <v-dialog v-model="showPedidosModal" max-width="600">
        <v-card>
            <v-card-title>
                Pedidos do Cliente
            </v-card-title>
            <v-card-text>
                <v-data-table :headers="headerPedidos" :items="pedidosCliente">
                    <template v-slot:no-data>
                        <v-label>Sem pedidos!</v-label>
                    </template>
                </v-data-table>
            </v-card-text>
            <v-card-actions>
                <v-btn @click="showPedidosModal = false" >Fechar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>
