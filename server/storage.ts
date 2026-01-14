import { 
  type User, 
  type InsertUser, 
  type ContactMessage, 
  type InsertContact,
  type Article,
  type InsertArticle 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContactMessage(message: InsertContact): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  
  getArticles(): Promise<Article[]>;
  getArticleBySlug(slug: string): Promise<Article | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactMessages: Map<string, ContactMessage>;
  private articles: Map<string, Article>;

  constructor() {
    this.users = new Map();
    this.contactMessages = new Map();
    this.articles = new Map();
    
    this.initializeArticles();
  }

  private initializeArticles() {
    const defaultArticles: Article[] = [
      {
        id: randomUUID(),
        title: "À propos de la DGM",
        slug: "a-propos",
        excerpt: "Découvrez la Direction Générale de Migration et ses missions au service de la République Démocratique du Congo.",
        content: "La Direction Générale de Migration (DGM) est un service public chargé de la gestion et du contrôle des mouvements migratoires sur le territoire de la République Démocratique du Congo.",
        category: "Institutionnel",
        imageUrl: null,
        publishedAt: new Date("2025-09-01"),
        isPublished: true,
      },
      {
        id: randomUUID(),
        title: "Présentation de la DGM",
        slug: "presentation",
        excerpt: "Structure organisationnelle et services de la Direction Générale de Migration.",
        content: "La DGM comprend une administration centrale, des directions provinciales et des services spécialisés.",
        category: "Institutionnel",
        imageUrl: null,
        publishedAt: new Date("2022-03-30"),
        isPublished: true,
      },
      {
        id: randomUUID(),
        title: "Devise de la DGM",
        slug: "devise",
        excerpt: "Courtoisie, Fermeté, Honnêteté - Les valeurs fondamentales qui guident notre action.",
        content: "La devise de la DGM reflète les valeurs essentielles qui guident l'action de tous ses agents.",
        category: "Institutionnel",
        imageUrl: null,
        publishedAt: new Date("2022-03-30"),
        isPublished: true,
      },
      {
        id: randomUUID(),
        title: "Nouveaux services en ligne",
        slug: "services-en-ligne",
        excerpt: "La DGM modernise ses services avec le lancement de nouvelles fonctionnalités en ligne.",
        content: "Pour faciliter vos démarches administratives, la DGM lance de nouveaux services numériques.",
        category: "Services",
        imageUrl: null,
        publishedAt: new Date("2025-01-15"),
        isPublished: true,
      },
      {
        id: randomUUID(),
        title: "Campagne de sensibilisation",
        slug: "campagne-sensibilisation",
        excerpt: "La DGM lance une campagne de sensibilisation sur les procédures de régularisation.",
        content: "Une campagne nationale de sensibilisation est lancée pour informer sur les procédures de régularisation du séjour.",
        category: "Annonces",
        imageUrl: null,
        publishedAt: new Date("2025-01-10"),
        isPublished: true,
      },
    ];

    defaultArticles.forEach(article => {
      this.articles.set(article.id, article);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactMessage(message: InsertContact): Promise<ContactMessage> {
    const id = randomUUID();
    const contactMessage: ContactMessage = {
      id,
      fullName: message.fullName,
      email: message.email,
      phone: message.phone || null,
      nationality: message.nationality || null,
      province: message.province || null,
      subject: message.subject,
      message: message.message,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, contactMessage);
    return contactMessage;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async getArticles(): Promise<Article[]> {
    return Array.from(this.articles.values())
      .filter(article => article.isPublished)
      .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
  }

  async getArticleBySlug(slug: string): Promise<Article | undefined> {
    return Array.from(this.articles.values()).find(
      article => article.slug === slug && article.isPublished
    );
  }
}

export const storage = new MemStorage();
