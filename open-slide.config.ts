import type { OpenSlideConfig } from '@open-slide/core';

const openSlideConfig: OpenSlideConfig = {
  // Public static build: keep present/view mode, hide authoring chrome.
  build: {
    showSlideBrowser: false,
    showSlideUi: false,
    allowHtmlDownload: true,
  },
};

export default openSlideConfig;
