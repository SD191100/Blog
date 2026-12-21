export interface Post {
  title: string;
  date: string;
  slug: string;
  tags: string[];
  author: string;
  content: string;
}

export interface PostMetadata {
  title: string;
  date: string;
  slug: string;
  tags: string[];
  author: string;
  //content: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}
