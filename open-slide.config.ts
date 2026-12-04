import type { OpenSlideConfig } from '@open-slide/core';

const openSlideConfig: OpenSlideConfig = {
  // Public static build: keep home deck list; hide authoring chrome on slides.
  build: {
    showSlideBrowser: true,
    showSlideUi: false,
    allowHtmlDownload: true,
  },
};

export default openSlideConfig;
