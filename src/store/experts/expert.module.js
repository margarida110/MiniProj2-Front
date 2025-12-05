import expertService from "@/api/expert.service";
import {
  SET_EXPERTS,
  SET_MESSAGE,
  FETCH_EXPERTS,
  ADD_EXPERT,
  EDIT_EXPERT,
  REMOVE_EXPERT
} from "./expert.constants";

const state = {
  experts: [],
  message: ""
};

const getters = {
  getExperts: state => state.experts,
  getExpertById: state => id => state.experts.find(expert => expert._id === id),
  getNameById: state => id => state.experts.find(expert => expert._id === id)?.name,
  getMessage: state => state.message
};

const actions = {
  async [FETCH_EXPERTS]({ commit, rootState }) {
    try {
      const res = await expertService.getExperts(rootState.auth.token);
      commit(SET_EXPERTS, res.body);
      return res;
    } catch (err) {
      throw err;
    }
  },
  async [ADD_EXPERT]({ commit, rootState }, payload) {
    try {
      const res = await expertService.addExpert(rootState.auth.token, payload);
      commit(SET_MESSAGE, `O expert ${res.body.name} foi adicionado com sucesso!`);
      return res;
    } catch (err) {
      throw err;
    }
  },
  async [EDIT_EXPERT]({ commit, rootState }, payload) {
    try {
      const res = await expertService.editExpert(rootState.auth.token, payload);
      commit(SET_MESSAGE, `O expert ${res.body.name} foi atualizado com sucesso!`);
      return res;
    } catch (err) {
      throw err;
    }
  },
  async [REMOVE_EXPERT]({ commit, rootState }, id) {
    try {
      const res = await expertService.removeExpert(rootState.auth.token, id);
      commit(SET_MESSAGE, `O utilizador foi removido com sucesso!`);
      return res;
    } catch (err) {
      throw err;
    }
  }
};

const mutations = {
  [SET_EXPERTS](state, experts) {
    state.experts = experts;
  },
  [SET_MESSAGE](state, message) {
    state.message = message;
  }
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
};