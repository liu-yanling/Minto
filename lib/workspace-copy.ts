// Display copy only. Routes, platform IDs and generation workflows stay stable.
export const workspaceCopy = {
  detail: {
    label: "商品素材生成",
    description: "上传商品原图，核对资料与逐页提示词，生成主图和详情图，支持编辑与导出。",
  },
  translation: {
    label: "素材图文翻译",
    description: "上传商品图或详情图，将图中文字翻译为所选语言。支持单张、多张与文件夹批量处理，结果可预览和下载。",
  },
  social: {
    label: "通用平台图文",
    description: "描述主题与风格，生成配图、标题、正文和标签，整理为可用于内容平台的图文草稿。发布前请按目标平台调整内容与尺寸。",
  },
  history: {
    label: "历史记录",
    description: "查看商品素材、图文创作与翻译记录，打开已有作品继续编辑、处理未完成任务或下载结果。",
  },
} as const;
