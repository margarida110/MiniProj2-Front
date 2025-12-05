<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Expert" />

      <b-row class="justify-content-center">
        <b-col cols="12" md="8">
          <b-form @submit.prevent="update">
            
            <div class="text-center mb-4">
              <img 
                src="../../assets/default_logo.png" 
                alt="Logo" 
                class="d-block mx-auto w-50 mb-3" 
                style="max-width: 200px;"
              >
              <b-button variant="outline-success" size="lg" class="mr-2">
                <i class="fas fa-upload"></i> UPLOAD LOGO
              </b-button>
            </div>

            <div class="mt-4">
              <b-form-group>
                <b-form-input 
                  v-model="expert.name"
                  id="txtName"
                  placeholder="Nome"
                  required
                  size="lg"
                ></b-form-input>
              </b-form-group>

              <b-row>
                <b-col md="6">
                  <b-form-group>
                    <b-form-input 
                      v-model="expert.telefone"
                      id="txtTelefone"
                      placeholder="Telefone"
                      size="lg"
                    ></b-form-input>
                  </b-form-group>
                </b-col>
                <b-col md="6">
                  <b-form-group>
                    <b-form-input 
                      v-model="expert.NIF"
                      id="txtNIF"
                      placeholder="NIF"
                      size="lg"
                    ></b-form-input>
                  </b-form-group>
                </b-col>
              </b-row>
            </div>

            <div class="mt-4">
              <b-form-group>
                <b-form-input 
                  v-model="expert.morada"
                  id="txtMorada"
                  placeholder="Morada"
                  required
                  size="lg"
                ></b-form-input>
              </b-form-group>

              <b-row>
                <b-col md="6">
                  <b-form-group>
                    <b-form-input 
                      v-model="expert.CodPostal"
                      id="txtCodPostal"
                      placeholder="Código Postal"
                      size="lg"
                    ></b-form-input>
                  </b-form-group>
                </b-col>
                <b-col md="6">
                  <b-form-group>
                    <b-form-input 
                      v-model="expert.cidade"
                      id="txtCidade"
                      placeholder="Cidade"
                      size="lg"
                    ></b-form-input>
                  </b-form-group>
                </b-col>
              </b-row>
            </div>

            <div class="mt-4 text-center">
              <b-form-group>
                <b-form-input
                  v-model="expert.valor"
                  type="number"
                  id="txtValor"
                  placeholder="Fundos(€)"
                  required
                  size="lg"
                ></b-form-input>
              </b-form-group>

              <b-form-group>
                <b-form-select 
                  v-model="expert.especiliazacao"
                  id="sltEspecializacao"
                  :options="specializationOptions"
                  required
                  size="lg"
                ></b-form-select>
              </b-form-group>
            </div>

            <div class="text-center mt-4">
              <b-button type="submit" variant="outline-success" size="lg" class="mr-2">
                <i class="fas fa-plus-square"></i> ATUALIZAR
              </b-button>
              
              <b-button 
                variant="outline-danger" 
                size="lg" 
                :to="{ name: 'experts' }"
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
import { EDIT_EXPERT } from "@/store/experts/expert.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditExpert",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      expert: {},
      specializationOptions: [
        { value: '0', text: 'SELECIONAR ESPECIALIZACAO' },
        { value: 'Mamíferos', text: 'Mamíferos' },
        { value: 'Répteis', text: 'Répteis' },
        { value: 'Aves', text: 'Aves' },
        { value: 'Peixes', text: 'Peixes' },
        { value: 'Anfíbios', text: 'Anfíbios' },
        { value: 'Insetos', text: 'Insetos' },
        { value: 'Aracnídeos', text: 'Aracnídeos' }
      ]
    };
  },
  computed: {
    ...mapGetters("expert", ["getExpertById", "getMessage"])
  },
  methods: {
    update() {
      this.$store.dispatch(`expert/${EDIT_EXPERT}`, this.expert).then(
        () => {
          this.$alert(this.getMessage, "Expert atualizado!", "success");
          router.push({ name: "experts" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  },
  created() {
    this.expert = { ...this.getExpertById(this.$route.params.expertId) };
  }
};
</script>