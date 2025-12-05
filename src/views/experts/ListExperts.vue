<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Listar Experts" />

      <b-row class="mb-4" align-h="center">
        <b-col cols="10">
          <router-link
            :to="{ name: 'addExpert' }"
            tag="button"
            class="btn btn-outline-success mr-2 mt-2"
          >
            <i class="fas fa-plus-square"></i> ADICIONAR EXPERT
          </router-link>
          <router-link
            :to="{ name: 'admin' }"
            tag="button"
            class="btn btn-outline-info mr-2 mt-2"
          >
            <i class="fas fa-bars"></i> MENU PRINCIPAL
          </router-link>
        </b-col>
      </b-row>

      <b-row align-h="center">
        <b-col cols="10">
          <table class="table table-striped">
            <thead class="thead-dark">
              <tr>
                <th scope="col" @click="toggleSort" style="cursor: pointer">
                  NOME
                  <i :class="sortIcon"></i>
                </th>
                <th scope="col">ESPECIALIZAÇÃO</th>
                <th scope="col">MORADA</th>
                <th scope="col">DATA DE CRIAÇÃO</th>
                <th scope="col">AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="expert of experts" :key="expert._id">
                <td class="pt-4">{{ expert.name }}</td>
                <td class="pt-4">{{ expert.especializacao }}</td>
                <td class="pt-4">{{ expert.morada }}</td>
                <td class="pt-4">{{ formatDate(expert.creation_date) }}</td>
                <td>
                  <router-link
                    :to="{ name: 'editExpert', params: { expertId: expert._id } }"
                    tag="button"
                    class="btn btn-outline-success mr-2"
                  >
                    <i class="fas fa-edit"></i> EDITAR
                  </router-link>
                  <button type="button" class="btn btn-outline-success mr-2">
                    <i class="fas fa-search"></i> VER
                  </button>
                  <button
                    @click="removeExpert(expert._id)"
                    type="button"
                    class="btn btn-outline-danger mr-2"
                  >
                    <i class="fas fa-trash-alt"></i> REMOVER
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { FETCH_EXPERTS, REMOVE_EXPERT } from "@/store/experts/expert.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

export default {
  name: "ManageExperts",
  components: {
    HeaderPage
  },
  data() {
    return {
      experts: [],
      sortType: 1
    };
  },
  computed: {
    ...mapGetters("expert", ["getExperts", "getMessage"]),
    sortIcon() {
      return this.sortType === 1 ? "fas fa-arrow-up" : "fas fa-arrow-down";
    }
  },
  methods: {
    async fetchExperts() {
      try {
        await this.$store.dispatch(`expert/${FETCH_EXPERTS}`);
        this.experts = [...this.getExperts];
      } catch (err) {
        this.$alert(`${err.message}`, "Erro", "error");
      }
    },
    toggleSort() {
      this.sortType *= -1;
      this.experts.sort((a, b) => {
        if (a.name > b.name) return 1 * this.sortType;
        if (a.name < b.name) return -1 * this.sortType;
        return 0;
      });
    },
    formatDate(dateString) {
      const d = new Date(dateString);
      if (isNaN(d)) return "";
      
      const pad = (n) => (n < 10 ? "0" + n : n);
      return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()} ${d.getHours()}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    },
    async removeExpert(id) {
      try {
        await this.$confirm(
          "Se sim, clique em OK",
          "Deseja mesmo remover o expert?",
          "warning",
          { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
        );
        
        await this.$store.dispatch(`expert/${REMOVE_EXPERT}`, id);
        this.$alert(this.getMessage, "Expert removido!", "success");
        this.fetchExperts();
      } catch (error) {
        if (error !== "cancel") { 
          this.$alert("Remoção cancelada!", "Informação", "info");
        }
      }
    }
  },
  created() {
    this.fetchExperts();
  }
};
</script>