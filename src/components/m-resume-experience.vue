<template>
  <div v-if="projects.length" class="resume-item">
    <h3>{{ title }}</h3>
    <div v-for="(project, index) in projects" :key="`resume-experience-${index}`"
      class="resume-experience"
      :class="{ 'hide-in-print': project.hideInPrint, 'allow-print-break': project.allowPrintBreak }"
    >
      <div class="resume-experience-timeline">
        <div class="timeline-line-before"></div>
        <div class="timeline-circle"></div>
        <div class="timeline-line"></div>
      </div>
      <div class="resume-experience-content">
        <div class="content-title">
          <div class="company project">
            <span class="company-name project-name">
              <span v-if="project.iconName" :class="`company-logo-${project.iconName}`">
                <i class="icon-company"></i>
              </span>
              <span v-if="project.iconLink" class="project-logo">
                <i class="icon" :style="{ backgroundImage: `url(${project.iconLink})` }"></i>
              </span>
              <a v-if="project.repository" :href="`https://github.com/${project.repository}`" target="_blank" rel="noopener">{{ project.name }}</a>
              <span v-else>{{ project.name }}</span>
              <span v-if="project.tags?.length" class="project-badges">
                <span v-for="(tag, index) in project.tags"
                  :key="`project-badges-${index}`"
                  class="badge badge-secondary badge-pill project-badge"
                  :class="tag.bgc"
                >
                  {{ tag.name }}
                </span>
              </span>
            </span>
            <span>
              <span>{{ formatMonth(project.startDate, $t) }}</span>
              &nbsp;
              <span v-if="project.startDate && (project.endDate || project.endDate === null)">-</span>
              &nbsp;
              <span>{{ formatMonth(project.endDate, $t) }}</span>
            </span>
          </div>
          <div v-if="!project.repository" class="department">
            <span>{{ project.department }}</span>
            <span>{{ project.position }}</span>
          </div>
        </div>
        <div class="content-description">
          <div v-if="project.descriptionHtml != null" v-html="project.descriptionHtml"></div>
          <template v-else>{{ project.description }}</template>
          <ul v-if="project.contributions?.length" class="list-group list-group-flush resume-list-circle">
            <li v-for="item in project.contributions" :key="item.id" class="list-group-item">
              <span>{{ item.description }}<a
                  class="resume-inline-link"
                  :href="`https://github.com/${project.repository}/${item.type === 'pr' ? 'pull' : 'issues'}/${item.number}`"
                  target="_blank" rel="noopener"
                >{{ item.type === "pr" ? "PR" : "Issue" }}&nbsp;#{{ item.number }}</a>
              </span>
            </li>
          </ul>
          <ul v-if="project.highlights?.length" class="project-highlights list-group list-group-flush resume-list-circle">
            <li v-for="highlight in project.highlights" :key="highlight.id" class="list-group-item">{{ highlight.text }}</li>
          </ul>
        </div>
        <div class="project-detail" v-for="(detail, index) in project.details" :key="`project-detail-${index}`">
          <div class="detail-name">{{ detail.name }}{{ $t("punctuation.colon") }}</div>
          <div v-if="detail.valueHtml != null" class="detail-content" v-html="detail.valueHtml"></div>
          <div v-else class="detail-content">{{ detail.value }}</div>
        </div>
        <div v-if="project.products?.length" class="products-badges">
          <component v-for="(product, index) in project.products"
            :key="`product-badge-${index}`"
            :is="product.link ? 'a' : 'span'"
            class="badge badge-secondary badge-pill product-badge"
            :class="product.bgc"
            :style="{
              backgroundColor: product.bgcColor,
            }"
            :href="product.link || undefined"
            :target="product.link ? '_blank' : undefined"
            :rel="product.link ? 'noopener' : undefined"
          >
            <span v-if="product.iconName" class="product-icon" :class="`icon-${product.iconName}`"></span>
            <span v-if="product.iconLink" class="product-icon" :style="{ backgroundImage: `url(${product.iconLink})` }"></span>
            <span class="product-name">{{ product.name }}</span>
          </component>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatMonth } from "../i18n/index.js";

export default {
  name: "m-resume-experience",
  methods: { formatMonth },
  props: {
    projects: {
      type: Array,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
  },
};
</script>
