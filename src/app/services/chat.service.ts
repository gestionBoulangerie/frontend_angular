import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Conversation,Message } from '../model/conversation';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = 'http://127.0.0.1:8000/api/chat';

  constructor(private http: HttpClient,private auth:AuthService) {}

  getConversations(): Observable<Conversation[]> {
    return this.http.get<Conversation[]>(`${this.apiUrl}/conversations`, {
      headers: this.auth.getHeaders()
    });
  }

  createConversation(sujet: string): Observable<Conversation> {
    return this.http.post<Conversation>(`${this.apiUrl}/conversations`, { sujet }, {
      headers: this.auth.getHeaders()
    });
  }

// 📌 Récupérer les messages d’une conversation
getMessages(conversationId: number): Observable<{ conversation: any; messages: Message[] }> {
  return this.http.get<{ conversation: any; messages: Message[] }>(
    `${this.apiUrl}/conversations/${conversationId}/messages`, {
      headers: this.auth.getHeaders()
    });
  }

  sendMessage(conversationId: number, contenu: string): Observable<Message> {
    return this.http.post<Message>(`${this.apiUrl}/conversations/${conversationId}/messages`, { contenu }, {
      headers: this.auth.getHeaders()
    });
  }

  markAsRead(messageId: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/messages/${messageId}/read`, {}, {
      headers: this.auth.getHeaders()
    });
  }
}
