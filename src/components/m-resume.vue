<template>
  <div class="m-resume-box">
    <div class="m-resume">
      <div class="resume-title">
        <h1>{{ resume.title }}</h1>
      </div>
      <!-- 基本信息 -->
      <div class="resume-item">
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
      <!-- 个人项目 -->
      <m-resume-experience :projects="resume.individualProjects" :title="$t('sections.personalProjects')"></m-resume-experience>
      <!-- 技能 -->
      <div class="resume-item" :class="{ 'hide': resume.skills.length === 0 }">
        <h3>{{ $t("sections.skills") }}</h3>
        <div class="skill-show">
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
      </div>
      <!-- 其他 -->
      <div class="resume-item" :class="{ 'hide': resume.others.length === 0 }">
        <h3>{{ $t("sections.others") }}</h3>
        <div class="patent">
          <div class="patent-item" v-for="( patent, index ) in resume.others" :key="`patent-item-${index}`">
            <span v-if="patent.iconName" :class="`icon-${patent.iconName}`" alt="Patent ICON"></span>
            <span v-if="patent.iconLink" class="icon-link" :style="{ backgroundImage: `url(${patent.iconLink})` }"></span>
            <span>
              {{ patent.name }}
              <span v-if="patent.linkContent">
                [<a :href="patent.link" target="_blank" rel="noopener">{{ patent.linkContent }}</a>]
              </span>
            </span>
            <span v-if="patent.descriptionHtml != null" v-html="patent.descriptionHtml"></span>
            <span v-else-if="patent.description">{{ patent.description }}</span>
          </div>
        </div>
      </div>
      <!-- 底部 -->
      <div class="resume-footer">
        <div class="footer-line"></div>
        <div class="footer-content">
          <span>{{ $t("footer.credit") }} <a class="author" href="https://github.com/chengchuu" target="_blank" rel="noopener">Cheng</a>{{ $t("footer.end") }}</span>
        </div>
        <div class="footer-line"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatMonth } from "../i18n/index.js";
import source from "@resume";
import { localizeResume } from "../i18n/localize-resume.js";
import MResumeExperience from "./m-resume-experience.vue";

export default {
  name: "m-resume",
  components: {
    MResumeExperience,
  },
  data () {
    return {
      resume: localizeResume(source, this.$i18n.locale),
    };
  },
  methods: {
    dateNote ({ startDate, endDate }) {
      const range = [startDate, endDate].map(date => formatMonth(date, this.$t)).filter(Boolean).join(" - ");
      return this.$t("dates.note", { range });
    },
  },
  created () {
    document.documentElement.lang = this.$i18n.locale;
    document.title = this.resume.pageAndFileName;
  },
};
</script>
