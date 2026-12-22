<template>
  <div class="m-resume-box">
    <div class="m-resume">
      <div class="resume-title" :class="{ 'has-language-switch': languages.length > 1 }">
        <h1>{{ resume.title }}</h1>
        <div v-if="languages.length > 1" ref="switcher" class="language-switch">
          <template v-for="({ code, name }, index) in languages" :key="code">
            <span v-if="index" class="language-separator" aria-hidden="true">|</span>
            <span v-if="code === $i18n.locale" :lang="code" aria-current="true">{{ name }}</span>
            <button v-else type="button" :lang="code" @click="switchLanguage(code, $event)">{{ name }}</button>
          </template>
        </div>
      </div>
      <!-- 基本信息 -->
      <div v-if="resume.personInfo" class="resume-item">
        <h3>{{ $t("sections.basicInfo") }}</h3>
        <div class="resume-item-content resume-item-between">
          <ul v-for="side in ['left', 'right']" :key="side">
            <li v-for="(info, index) in resume.personInfo[side]" :key="index">
              <span class="resume-info-name">{{ info.labelKey ? $t(`fields.${info.labelKey}`) : info.label }}{{ $t("punctuation.colon") }}</span>
              <span v-if="info.valueHtml != null" v-html="info.valueHtml"></span><span v-else>{{ info.value }}</span><span v-if="info.startDate" class="resume-small">{{ dateNote(info) }}</span>
            </li>
          </ul>
        </div>
      </div>
      <!-- 工作经历 -->
      <m-resume-experience :projects="resume.companies" :title="$t('sections.workExperience')"></m-resume-experience>
      <!-- 项目经验 -->
      <m-resume-experience :projects="resume.projects" :title="$t('sections.projectExperience')"></m-resume-experience>
      <!-- 开源贡献 -->
      <m-resume-experience :projects="resume.openSourceContributions" :title="$t('sections.openSourceContributions')"></m-resume-experience>
      <template v-for="key in ['individualProjects', 'writingAndSpeaking', 'skills', 'others']" :key="key">
        <div v-if="resume[key].length" class="resume-item">
          <h3>{{ key === "others" && profile.others.title ? profile.others.title : $t(`sections.${key}`) }}</h3>
          <div v-if="key === 'skills'" class="skill-show">
            <div class="skill-item" v-for="(skill, index) in resume.skills" :key="`skill-item-${index}`">
              <span class="skill-name">{{ skill.name }}</span>
              <div class="progress skill-progress" style="height: 12px">
                <div class="progress-bar" role="progressbar"
                  :aria-label="skill.name"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  :aria-valuenow="skill.level"
                  :style="{ width: skill.level + '%' }"></div>
              </div>
            </div>
          </div>
          <div v-else class="patent">
            <div class="patent-item" v-for="entry in resume[key]" :key="entry.id"
              :class="key === 'individualProjects' && { 'hide-in-print': entry.hideInPrint, 'keep-together': !entry.allowPrintBreak }"
            >
              <template v-if="key !== 'individualProjects'">
                <span v-if="entry.iconName" :class="`icon-${entry.iconName}`" aria-hidden="true"></span>
                <span v-if="entry.iconLink" class="icon-link" :style="{ backgroundImage: `url(${entry.iconLink})` }"></span>
              </template>
              <span>{{ entry.name }}<template v-if="key !== 'individualProjects' && (entry.descriptionHtml ?? entry.description)">
                  {{ $t("punctuation.colon") }}<span v-if="entry.descriptionHtml != null" v-html="entry.descriptionHtml"></span><template v-else>{{ entry.description }}</template>
                </template><a
                  v-if="entry.link && entry.linkContent !== ''"
                  class="resume-inline-link"
                  :href="entry.link" target="_blank" rel="noopener"
                >{{ entry.linkContent ?? entry.link }}</a>
              </span>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import { formatMonth, localeNames } from "../i18n/index.js";
import source from "@resume";
import { availableLocales } from "../i18n/localize-resume.js";
import { resolveResume } from "../utils/resolve-resume.js";
import MResumeExperience from "./m-resume-experience.vue";

export default {
  name: "m-resume",
  components: {
    MResumeExperience,
  },
  props: {
    profile: { type: Object, default: () => source },
  },
  computed: {
    languages () {
      return availableLocales(this.profile).map(code => ({ code, name: localeNames[code] }));
    },
    resume () {
      return resolveResume(this.profile, this.$i18n.locale);
    },
  },
  methods: {
    async switchLanguage (code, event) {
      this.$i18n.locale = code;
      // The activated button becomes a noninteractive label.
      if (event.detail === 0) {
        await this.$nextTick();
        this.$refs.switcher?.querySelector("button")?.focus();
      }
    },
    dateNote ({ startDate, endDate }) {
      const range = [startDate, endDate].map(date => formatMonth(date, this.$t)).filter(Boolean).join(" - ");
      return this.$t("dates.note", { range });
    },
  },
  watch: {
    languages: {
      immediate: true,
      handler (languages) {
        if (languages.length === 1 && this.$i18n.locale !== languages[0].code) {
          if (import.meta.env.DEV) console.warn(`No usable ${this.$i18n.locale} translation. Using original language.`);
          this.$i18n.locale = languages[0].code;
        }
      },
    },
    resume: {
      immediate: true,
      handler (resume) {
        document.documentElement.lang = this.$i18n.locale;
        document.title = resume.pageAndFileName;
      },
    },
  },
};
</script>
