<script setup lang="ts">
import { onMounted, ref } from 'vue';

import { useCidadeStore } from '@/controller/store/CidadeStore';
import { Cidade } from '@/model/Cidade';

onMounted(async() => {
    await getPosts();

});

const cidades = ref();
async function getPosts() {
    await useCidadeStore.fetch('');
    cidades.value = useCidadeStore.items;
}

const header = ref([
    { title: 'NOME', key: 'Nome' },
    { title: 'AÇÕES', key: 'actions' }
]);

const showModal = ref(false);
const isEditing = ref(false);

const newCidade = ref<Cidade>({
    Id: '',
    Nome: ''
});

async function createCidade() {
    try {
        await useCidadeStore.save(newCidade.value);
        showModal.value = false;
        getPosts();
    } catch (error) {
        console.error(error);
    }
}

async function salvarCidade() {
    if (isEditing.value) await submitEditCidade();
    else await createCidade();
}

function editCidade(item: Cidade) {
    const cidade = item;
    newCidade.value = { ...cidade };
    isEditing.value = true;
    showModal.value = true;
}

async function submitEditCidade() {
    try {
        await useCidadeStore.updateItem(newCidade.value.Id, newCidade.value)
        showModal.value = false;
        getPosts();
    } catch (error) {
        console.error(error);
    }
}

async function deleteCidade(item: unknown) {
    try {
        await useCidadeStore.deleteItem(item.Id);
        getPosts();
    } catch (error) {
        console.error(error);
    }
}
</script>

<template>
        <v-row>
            <v-col cols="2" class="d-flex justify-start">
                <v-btn @click="() => { showModal = true; isEditing = false; newCidade = { Id: '', Nome: '' } }"
                    class="custom-width-2"
                    color="primary"
                    variant="flat"
                >
                    Cadastrar Cidade
                </v-btn>
            </v-col>
        </v-row>
        <v-data-table :headers="header" :items="cidades">
          <template #item.actions="{ item }">
                    <v-btn @click="editCidade(item)" color="primary" icon>
                      <mdicon name="pencil"></mdicon>
                    </v-btn>
                    <v-btn @click="deleteCidade(item)" color="red" icon>
                      <mdicon name="delete"></mdicon>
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
                        v-model="newCidade.Nome"
                        required
                    ></v-text-field>
                </v-form>
            </v-card-text>
            <v-card-actions>
                <v-btn @click="showModal = false" >Cancelar</v-btn>
                <v-btn @click="salvarCidade" color="primary" >Salvar</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>
