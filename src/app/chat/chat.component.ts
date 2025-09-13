import { Component, OnInit } from '@angular/core';
import { ChatService } from '../services/chat.service';
import { Conversation, Message } from '../model/conversation';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {
  conversations: Conversation[] = [];
  selectedConversation?: Conversation;
  messages: Message[] = [];
  newMessage: string = '';
  newSujet: string = ''; // 🔹 pour créer une nouvelle conversation

  constructor(private chatService: ChatService,public auth:AuthService) {}

  ngOnInit(): void {
    this.loadConversations();
  }

  getuser() {
    return this.auth.getUser();
  }
  // 📌 Charger toutes les conversations
  loadConversations(): void {
    this.chatService.getConversations().subscribe({
      next: (data) => (this.conversations = data),
      error: (err) => console.error(err)
    });
  }

  // 📌 Sélectionner une conversation
  selectConversation(conversation: Conversation): void {
    this.selectedConversation = conversation;
    this.chatService.getMessages(conversation.id).subscribe({
          next: (data) => {
      this.messages = data.messages; // ✅ au lieu de data directement
    },
      error: (err) => console.error(err)
    });
  }

  // 📌 Créer une nouvelle conversation (client uniquement)
  createConversation(): void {
    if (!this.newSujet.trim()) return;

    this.chatService.createConversation(this.newSujet).subscribe({
      next: (conv) => {
        this.conversations.unshift(conv); // 🔹 ajoute en haut de la liste
        this.selectConversation(conv); // 🔹 ouvre directement la nouvelle conversation
        this.newSujet = '';
      },
      error: (err) => console.error(err)
    });
  }

  // 📌 Envoyer un message
  sendMessage(): void {
    if (!this.selectedConversation || !this.newMessage.trim()) return;

    this.chatService.sendMessage(this.selectedConversation.id, this.newMessage).subscribe({
      next: (msg) => {
        this.messages.push(msg);
        this.newMessage = '';
      },
      error: (err) => console.error(err)
    });
  }
}
