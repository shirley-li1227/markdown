// Note 接口定义
export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

// 笔记列表数据类型
export type Notes = Note[];
