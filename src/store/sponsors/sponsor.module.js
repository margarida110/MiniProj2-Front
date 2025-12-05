import sponsorService from "@/api/sponsor.service";
import {
  SET_SPONSORS,
  SET_MESSAGE,
  FETCH_SPONSORS,
  ADD_SPONSOR,
  EDIT_SPONSOR,
  REMOVE_SPONSOR
} from "./sponsor.constants";

const state = {
  sponsors: [],
  message: ""
};

const getters = {
  getSponsors: state => state.sponsors,
  getSponsorById: state => id =>
    state.sponsors.find(sponsor => sponsor._id === id),
  getNameById: state => id => {
    const sponsor = state.sponsors.find(sponsor => sponsor._id === id);
    return sponsor.name;
  },
  getMessage: state => state.message
};

const actions = {
  [FETCH_SPONSORS]({ commit, rootState }) {
    return sponsorService.getSponsors(rootState.auth.token).then(res => {
      commit(SET_SPONSORS, res.body);
      return res;
    });
  },
  [ADD_SPONSOR]({ commit, rootState }, payload) {
    return sponsorService.addSponsor(rootState.auth.token, payload).then(
      res => {
        commit(
          SET_MESSAGE,
          `O sponsor ${res.body.name} foi adicionado com sucesso!`
        );
        return res;
      }
    );
  },
  [EDIT_SPONSOR]({ commit, rootState }, payload) {
    return sponsorService.editSponsor(rootState.auth.token, payload).then(
      res => {
        commit(
          SET_MESSAGE,
          `O sponsor ${res.body.name} foi atualizado com sucesso!`
        );
        return res;
      }
    );
  },
  [REMOVE_SPONSOR]({ commit, rootState }, id) {
    return sponsorService.removeSponsor(rootState.auth.token, id).then(
      res => {
        commit(SET_MESSAGE, "O utilizador foi removido com sucesso!");
        return res;
      }
    );
  }
};

export const mutations = {
  [SET_SPONSORS](state, sponsors) {
    state.sponsors = sponsors;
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
