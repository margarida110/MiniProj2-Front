<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Registar Sponsor" />

      <b-row class="justify-content-center">
        <b-col cols="12" md="8">
          <form @submit.prevent="submitForm">
            
            <div class="text-center mb-4">
              <img 
                src="@/assets/default_logo.png" 
                alt="Logo do Sponsor" 
                class="d-block mx-auto w-50" 
                style="max-width: 200px;"
              >
              <button type="button" class="btn btn-outline-success btn-lg mt-3">
                <i class="fas fa-upload mr-2"></i> UPLOAD LOGO
              </button>
            </div>

            <div class="pt-4">
              <div class="form-group">
                <input 
                  v-model="form.name"
                  type="text" 
                  placeholder="Nome" 
                  required 
                  class="form-control form-control-lg"
                />
              </div>

              <div class="form-row">
                <div class="col-md-6 form-group">
                  <input 
                    v-model="form.telefone"
                    type="text" 
                    class="form-control form-control-lg" 
                    placeholder="Telefone"
                  />
                </div>
                <div class="col-md-6 form-group">
                  <input 
                    v-model="form.NIF"
                    type="text" 
                    class="form-control form-control-lg" 
                    placeholder="NIF"
                  />
                </div>
              </div>
            </div>
            
            <div class="pt-4">
              <div class="form-group">
                <input 
                  v-model="form.morada"
                  type="text" 
                  placeholder="Morada" 
                  required
                  class="form-control form-control-lg"
                />
              </div>
              
              <div class="form-row">
                <div class="col-md-6 form-group">
                  <input 
                    v-model="form.CodPostal"
                    type="text" 
                    class="form-control form-control-lg" 
                    placeholder="Código Postal"
                  />
                </div>
                <div class="col-md-6 form-group">
                  <input 
                    v-model="form.cidade"
                    type="text" 
                    class="form-control form-control-lg" 
                    placeholder="Cidade"
                  />
                </div>
              </div>
            </div>
            
            <div class="pt-4 text-center">
              <div class="form-group">
                <input
                  v-model.number="form.valor"
                  type="number"
                  placeholder="Fundos(€)" 
                  required 
                  class="form-control form-control-lg"
                >
              </div>
              <div class="form-group">
                <select 
                  v-model="form.animal"
                  class="form-control form-control-lg"
                  required
                >
                  <option value="" disabled>SELECIONAR ANIMAL</option>
                  <option v-for="animal in animalsList" :key="animal" :value="animal">
                    {{ animal }}
                  </option>
                </select>
              </div>
            </div>

            <div class="text-center mt-4">
              <button type="submit" class="btn btn-outline-success btn-lg mr-2">
                <i class="fas fa-plus-square mr-1"></i> ATUALIZAR
              </button>
              <router-link
                :to="{ name: 'sponsors' }"
                tag="button"
                class="btn btn-outline-danger btn-lg"
              >
                <i class="fas fa-window-close mr-1"></i> CANCELAR
              </router-link>            
            </div>

          </form>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { ADD_SPONSOR } from "@/store/sponsors/sponsor.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "AddSponsor",
  components: {
    HeaderPage
  },
  data() {
    return {
      form: {
        name: "",
        telefone: "",
        NIF: "",
        morada: "",
        CodPostal: "",
        cidade: "",
        animal: "",
        valor: null,
        creation_date: ""
      },
      animalsList: [
        "Borboleta", "Canário", "Esquilo", "Faisão", 
        "Cão", "Gato", "Lagartixa", "Macaco", 
        "Orangotango", "Papagaio", "Vaca"
      ]
    };
  },
  computed: {
    ...mapGetters("sponsor", ["getMessage"])
  },
  methods: {
    getCurrentDateTime() {
      const now = new Date();
      const pad = (n) => n.toString().padStart(2, '0');
      
      const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      
      return `${date} ${time}`;
    },

    submitForm() {
      this.form.creation_date = this.getCurrentDateTime();

      this.$store.dispatch(`sponsor/${ADD_SPONSOR}`, this.form).then(
        () => {
          this.$alert(this.getMessage, "Sponsor adicionado!", "success");
          router.push({ name: "sponsors" });
        },
        (err) => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  }
};
</script>