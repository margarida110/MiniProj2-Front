<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Registar Expert" />

      <b-row class="justify-content-center">
        <b-col cols="12" md="8">
          <b-form @submit.prevent="add">
            <div class="text-center mb-4">
              <img 
                src="../../assets/default_logo.png" 
                alt="Logo" 
                class="img-fluid d-block mx-auto w-50 mb-3"
                style="max-width: 200px;"
              >
              <b-button variant="outline-success" size="lg" class="mr-2">
                <i class="fas fa-upload"></i> UPLOAD LOGO
              </b-button>
            </div>

            <div class="mt-4">
              <b-form-group>
                <b-form-input
                  v-model="name"
                  type="text"
                  placeholder="Nome"
                  required
                  size="lg"
                />
              </b-form-group>

              <b-row>
                <b-col md="6">
                  <b-form-group>
                    <b-form-input
                      v-model="telefone"
                      type="text"
                      placeholder="Telefone"
                      size="lg"
                    />
                  </b-form-group>
                </b-col>
                <b-col md="6">
                  <b-form-group>
                    <b-form-input
                      v-model="NIF"
                      type="text"
                      placeholder="NIF"
                      size="lg"
                    />
                  </b-form-group>
                </b-col>
              </b-row>

              <b-form-group class="mt-3">
                <b-form-input
                  v-model="morada"
                  type="text"
                  placeholder="Morada"
                  required
                  size="lg"
                />
              </b-form-group>

              <b-row>
                <b-col md="6">
                  <b-form-group>
                    <b-form-input
                      v-model="codPostal"
                      type="text"
                      placeholder="Código Postal"
                      size="lg"
                    />
                  </b-form-group>
                </b-col>
                <b-col md="6">
                  <b-form-group>
                    <b-form-input
                      v-model="cidade"
                      type="text"
                      placeholder="Cidade"
                      size="lg"
                    />
                  </b-form-group>
                </b-col>
              </b-row>
            </div>

            <div class="mt-4 text-center">
              <b-form-group>
                <b-form-input
                  v-model.number="valor"
                  type="number"
                  placeholder="Fundos(€)"
                  required
                  size="lg"
                />
              </b-form-group>

              <b-form-group>
                <b-form-select
                  v-model="especializacao"
                  required
                  size="lg"
                  :options="specializationOptions"
                >
                  <template #first>
                    <b-form-select-option :value="null" disabled>SELECIONAR ESPECIALIZAÇÃO</b-form-select-option>
                  </template>
                </b-form-select>
              </b-form-group>
            </div>

            <div class="text-center mt-4">
              <b-button type="submit" variant="outline-success" size="lg" class="mr-2">
                <i class="fas fa-plus-square"></i> REGISTAR
              </b-button>
              
              <b-button 
                variant="outline-danger" 
                @click="$router.push({ name: 'experts' })"
              >
                <i class="fas fa-window-close"></i> CANCELAR
              </b-button>
            </div>
          </b-form>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { ADD_EXPERT } from "@/store/experts/expert.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

export default {
  name: "AddExpert",
  components: {
    HeaderPage
  },
  data() {
    return {
      name: "",
      telefone: "",
      apresentacao: "",
      codPostal: "",
      creation_date: "",
      morada: "",
      cidade: "",
      NIF: "",
      valor: "",
      especializacao: null,
      specializationOptions: [
        "Mamíferos", "Répteis", "Aves", "Peixes", 
        "Anfíbios", "Insetos", "Aracnídeos"
      ]
    };
  },
  computed: {
    ...mapGetters("expert", ["getMessage"])
  },
  methods: {
    add() {
      const now = new Date();
      const offset = now.getTimezoneOffset() * 60000;
      this.creation_date = new Date(now - offset)
        .toISOString()
        .slice(0, 19)
        .replace('T', ' ');

      this.$store.dispatch(`expert/${ADD_EXPERT}`, this.$data).then(
        () => {
          this.$alert(this.getMessage, "Expert adicionado!", "success");
          this.$router.push({ name: "experts" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  }
};
</script>