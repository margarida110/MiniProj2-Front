<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Sponsor" />

      <b-row class="justify-content-center">
        <b-col cols="12" md="8">
          <form @submit.prevent="update">
            <div class="text-center mb-4">
              <img 
                src="../../assets/default_logo.png" 
                alt="Logo do Sponsor" 
                class="d-block mx-auto mb-3 img-fluid"
                style="max-width: 200px; width: 50%;"
              >
              <button type="button" class="btn btn-outline-success btn-lg">
                <i class="fas fa-upload mr-2"></i>
                UPLOAD LOGO
              </button>
            </div>

            <div class="mt-4">
              <div class="form-group">
                <input 
                  v-model="sponsor.name"
                  type="text" 
                  placeholder="Nome" 
                  required 
                  class="form-control form-control-lg"
                />
              </div>

              <div class="form-row">
                <div class="col-md-6 form-group">
                  <input 
                    v-model="sponsor.telefone"
                    type="text" 
                    class="form-control form-control-lg" 
                    placeholder="Telefone"
                  />
                </div>
                <div class="col-md-6 form-group">
                  <input 
                    v-model="sponsor.nif"
                    type="text" 
                    class="form-control form-control-lg" 
                    placeholder="NIF"
                  />
                </div>
              </div>

              <div class="form-group mt-3">
                <input 
                  v-model="sponsor.morada"
                  type="text" 
                  placeholder="Morada" 
                  required
                  class="form-control form-control-lg"
                />
              </div>

              <div class="form-row">
                <div class="col-md-6 form-group">
                  <input 
                    v-model="sponsor.CodPostal"
                    type="text" 
                    class="form-control form-control-lg" 
                    placeholder="Código Postal"
                  />
                </div>
                <div class="col-md-6 form-group">
                  <input 
                    v-model="sponsor.cidade"
                    type="text" 
                    class="form-control form-control-lg" 
                    placeholder="Cidade"
                  />
                </div>
              </div>

              <div class="form-group mt-3 text-center">
                <input
                  v-model.number="sponsor.valor"
                  type="number"
                  placeholder="Fundos(€)" 
                  required 
                  class="form-control form-control-lg"
                >
              </div>

              <div class="form-group">
                <select 
                  v-model="sponsor.animal"
                  class="form-control form-control-lg"
                  required
                >
                  <option value="0" disabled>SELECIONAR ANIMAL</option>
                  <option v-for="animal in animals" :key="animal" :value="animal">
                    {{ animal }}
                  </option>
                </select>
              </div>
            </div>

            <div class="text-center mt-4">
              <button type="submit" class="btn btn-outline-success btn-lg mr-2">
                <i class="fas fa-plus-square"></i> ATUALIZAR
              </button>
              <router-link
                :to="{ name: 'sponsors' }"
                tag="button"
                class="btn btn-outline-danger"
              >
                <i class="fas fa-window-close"></i> CANCELAR
              </router-link>
            </div>
          </form>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { EDIT_SPONSOR } from "@/store/sponsors/sponsor.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditSponsor",
  components: {
    HeaderPage
  },
  data: () => ({
    sponsor: {},
    animals: [
      "Borboleta", "Canário", "Esquilo", "Faisão", 
      "Cão", "Gato", "Lagartixa", "Macaco", 
      "Orangotango", "Papagaio", "Vaca"
    ]
  }),
  computed: {
    ...mapGetters("sponsor", ["getSponsorById", "getMessage"])
  },
  methods: {
    async update() {
      try {
        await this.$store.dispatch(`sponsor/${EDIT_SPONSOR}`, this.sponsor);
        this.$alert(this.getMessage, "Sponsor atualizado!", "success");
        router.push({ name: "sponsors" });
      } catch (err) {
        this.$alert(`${err.message}`, "Erro", "error");
      }
    }
  },
  created() {
    this.sponsor = { ...this.getSponsorById(this.$route.params.sponsorId) };
  }
};
</script>