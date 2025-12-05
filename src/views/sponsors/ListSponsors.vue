<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Listar Sponsors" />

      <b-row class="mb-4 justify-content-center">
        <b-col cols="10">
          <b-button
            :to="{ name: 'addSponsor' }"
            variant="outline-success"
            class="mr-2 mt-2"
          >
            <i class="fas fa-plus-square"></i> ADICIONAR SPONSOR
          </b-button>
          <b-button
            :to="{ name: 'admin' }"
            variant="outline-info"
            class="mr-2 mt-2"
          >
            <i class="fas fa-bars"></i> MENU PRINCIPAL
          </b-button>
        </b-col>
      </b-row>

      <b-row class="justify-content-center">
        <b-col cols="10">
          <table class="table table-striped">
            <thead class="thead-dark">
              <tr>
                <th scope="col" @click="toggleSort" style="cursor: pointer">
                  NOME
                  <i
                    :class="['fas', sortType === 1 ? 'fa-arrow-up' : 'fa-arrow-down']"
                  ></i>
                </th>
                <th scope="col">ANIMAL</th>
                <th scope="col">VALOR</th>
                <th scope="col">DATA DE CRIAÇÃO</th>
                <th scope="col">AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="sponsor of sponsors" :key="sponsor._id">
                <td class="pt-4">{{ sponsor.name }}</td>
                <td class="pt-4">{{ sponsor.animal }}</td>
                <td class="pt-4">{{ sponsor.valor }}€</td>
                <td class="pt-4">{{ formatDate(sponsor.creation_date) }}</td>
                <td>
                  <b-button
                    :to="{ name: 'editSponsor', params: { sponsorId: sponsor._id } }"
                    variant="outline-success"
                    class="mr-2"
                  >
                    <i class="fas fa-edit"></i> EDITAR
                  </b-button>
                  <b-button
                    variant="outline-success"
                    class="mr-2"
                    type="button"
                  >
                    <i class="fas fa-search"></i> VER
                  </b-button>
                  <b-button
                    @click="removeSponsor(sponsor._id)"
                    variant="outline-danger"
                    class="mr-2"
                    type="button"
                  >
                    <i class="fas fa-trash-alt"></i> REMOVER
                  </b-button>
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
import { FETCH_SPONSORS, REMOVE_SPONSOR } from "@/store/sponsors/sponsor.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

export default {
  name: "ManageSponsors",
  components: {
    HeaderPage
  },
  data() {
    return {
      sponsors: [],
      sortType: 1
    };
  },
  computed: {
    ...mapGetters(["getUserLevelByPoints"]),
    ...mapGetters("sponsor", ["getSponsors", "getMessage"])
  },
  methods: {
    async fetchSponsors() {
      try {
        await this.$store.dispatch(`sponsor/${FETCH_SPONSORS}`);
        this.sponsors = this.getSponsors;
      } catch (err) {
        this.$alert(`${err.message}`, "Erro", "error");
      }
    },
    toggleSort() {
      this.sortType *= -1;
      this.sponsors.sort((a, b) => 
        a.name.localeCompare(b.name) * this.sortType
      );
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleString('pt-PT', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric'
      }).replace(',', '');
    },
    async removeSponsor(id) {
      try {
        await this.$confirm(
          "Se sim, clique em OK",
          "Deseja mesmo remover o sponsor?",
          "warning",
          { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
        );
        
        await this.$store.dispatch(`sponsor/${REMOVE_SPONSOR}`, id);
        this.$alert(this.getMessage, "Sponsor removido!", "success");
        this.fetchSponsors();
      } catch (error) {
        if (error !== 'cancel') {
           this.$alert("Remoção cancelada!", "Informação", "info");
        }
      }
    }
  },
  created() {
    this.fetchSponsors();
  }
};
</script>