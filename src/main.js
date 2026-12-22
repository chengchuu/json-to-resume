import { createApp } from "vue";
import resume from "@resume";
import { createResumeI18n } from "./i18n/index.js";
import Layout from "./components/m-layout.vue";
import "./style/bootstrap.scss";

createApp(Layout).use(createResumeI18n(resume.locale)).mount("#mazey");
