
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  github: string;
  demo: string;
  tags: string[];
}

export interface Skill {
  name: string;
  category: 'languages' | 'frameworks' | 'tools';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
