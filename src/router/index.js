import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const loadView = (path) => () => import(`@/views/${path}`);

const routes = [
  {
    path: "/",
    name: "home",
    component: loadView("Home.vue")
  },
  {
    path: "sponsors",
    name: "sponsors",
    component: loadView("sponsors/ListSponsors.vue")
  },
  {
    path: "sponsors/add",
    name: "addSponsor",
    component: loadView("sponsors/AddSponsor.vue")
  },
  {
    path: "sponsors/:sponsorId",
    name: "editSponsor",
    component: loadView("sponsors/EditSponsor.vue")
  },
  {
    path: "experts",
    name: "experts",
    component: loadView("experts/ListExperts.vue")
  },
  {
    path: "experts/add",
    name: "addExpert",
    component: loadView("experts/AddExpert.vue")
  },
  {
    path: "experts/:expertId",
    name: "editExpert",
    component: loadView("experts/EditExpert.vue")
  },
  {
    path: "/login",
    name: "login",
    component: loadView("Login.vue")
  },
  {
    path: "/register",
    name: "register",
    component: loadView("Register.vue")
  },
  {
    path: "/admin",
    name: "admin",
    component: loadView("Admin.vue")
  },
  {
    path: "/admin/quizzes",
    name: "listQuizzes",
    component: loadView("quizzes/ListQuizzes.vue")
  },
  {
    path: "/admin/quizzes/add",
    name: "addQuiz",
    component: loadView("quizzes/AddQuiz.vue")
  },
  {
    path: "/admin/quizzes/:quizId",
    name: "editQuiz",
    component: loadView("quizzes/EditQuiz.vue")
  },
  {
    path: "/admin/questions",
    name: "listQuestions",
    component: loadView("questions/ListQuestions.vue")
  },
  {
    path: "/admin/questions/add",
    name: "addQuestion",
    component: loadView("questions/AddQuestion.vue")
  },
  {
    path: "/admin/questions/:questionId",
    name: "editQuestion",
    component: loadView("questions/EditQuestion.vue")
  },
  {
    path: "/admin/users",
    name: "listUsers",
    component: loadView("users/ListUsers.vue")
  },
  {
    path: "/admin/users/add",
    name: "addUser",
    component: loadView("users/AddUser.vue")
  },
  {
    path: "/admin/users/:userId",
    name: "editUser",
    component: loadView("users/EditUser.vue")
  },
  {
    path: "/admin/animals",
    name: "listAnimals",
    component: loadView("animals/ListAnimals.vue")
  },
  {
    path: "/admin/animals/add",
    name: "addAnimal",
    component: loadView("animals/AddAnimal.vue")
  },
  {
    path: "/admin/animals/:animalId",
    name: "editAnimal",
    component: loadView("animals/EditAnimal.vue")
  },
  {
    path: "/profile",
    name: "profile",
    component: loadView("Profile.vue"),
    meta: { rule: "user" }
  },
  {
    path: "/profile/edit",
    name: "editProfile",
    component: loadView("EditProfile.vue"),
    meta: { rule: "user" }
  },
  {
    path: "/ranking",
    name: "ranking",
    component: loadView("Ranking.vue"),
    meta: { rule: "user" }
  },
  {
    path: "/quizzes",
    name: "quizzes",
    component: loadView("Quizzes.vue"),
    meta: { rule: "user" }
  },
  {
    path: "/quizzes/:quizId",
    name: "quiz",
    component: loadView("Quiz.vue"),
    meta: { rule: "user" }
  },
  {
    path: "/animals",
    name: "animals",
    component: loadView("Animals.vue"),
    meta: { rule: "user" }
  },
  {
    path: "/animals/:animalId",
    name: "animal",
    component: loadView("Animal.vue"),
    meta: { rule: "user" }
  },
  {
    path: "*",
    component: loadView("Error404.vue")
  }
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes
});

export default router;