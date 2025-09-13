import { User } from "./user";

export interface Conversation {
  id: number;
  client_id: number;
  sujet: string;
  statut: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: number;
  conversation_id: number;
  user_id: number;
  user:User;
  contenu: string;
  lu: boolean;
  created_at: string;
}
